/**
 * A dashboard card for a car of the Stellantis Vehicles integration: its trips, kilometres, records and next service, and
 * its remote commands behind the car's picture. Everything is found from the car's device, and read from Home Assistant's
 * own history and long-term statistics.
 */
import { LitElement, html, nothing } from "lit";
import type { CSSResultGroup, PropertyValues, TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import { type CarEntities, type Powertrain, carDevices, carEntities, changedAt, numberOf, powertrainOf, stateOf } from "./car";
import {
    type CommandButton,
    type CommandStatus,
    type SentCommand,
    type StatusTexts,
    commandButtons,
    commandStatus,
    stillSent,
    controlsOf,
    readStatusTexts,
} from "./commands";
import { HEIGHT_PX, LINE_DAYS, MOST_DAYS, NARROW_PX, ROWS } from "./const";
import { type Day, readDays, withToday } from "./days";
import "./editor";
import { ScrollFade } from "./fade";
import { type FourthTile, type UseScale, fourthTile, kwhOf, useScale } from "./figures";
import { Format, dateOf } from "./format";
import type { HomeAssistant } from "./hass";
import { type CarHistory, EMPTY_MS, levelBy, readHistory } from "./history";
import { browserLanguage, translate } from "./localize/localize";
import { markBar, placeDialog, problem, revealIn } from "./look";
import { frameCar } from "./picture";
import { NO_DATE, type Service, serviceOf } from "./service";
import { styles } from "./styles";
import { fitTabs } from "./tabs";
import { Tips } from "./tips";
import { type Trip, cutTrips } from "./trips";
import { CONTROLS, type Control, ICON_MODES, TABS, type Tab, type TripsCardConfig, iconModeOf } from "./types";
import { toKm } from "./units";
import { type CarData, type Period, type View, distanceView, placeName, recordsView, tilesView, tripsView } from "./views";

const MINUTE_MS = 60_000;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;
/** How far back the days are asked for, which is all there is. */
const STATISTICS_YEARS = 15;
/**
 * The history is read again when the car has something new or it couldn't be read, but not more often than this, and once an
 * hour in any case.
 */
const READ_AGAIN_MS = 2 * MINUTE_MS;
/** Home Assistant makes an hour's statistics ten seconds after it has ended, and by this they are there. */
const STATISTICS_READY_MS = MINUTE_MS;
/** How long unlocking waits for its second tap. */
const CONFIRM_MS = 4000;
/** A slider's value goes to the car once it has stood still for this long, as the arrow keys change it step by step. */
const SETTLE_MS = 800;
/** How far a touch goes sideways on the slider before it is a drag, so a page scrolled from on top of it changes nothing. */
const TOUCH_SLACK_PX = 6;
const THUMB_PX = 16;
/** A fold's slide is taken to have ended by now, in case no end is told of. */
const SLID_MS = 1000;
const POPUP_GAP_PX = 6;
const EDGE_PX = 8;

const TAB_ICONS: Record<Tab, string> = { trips: "mdi:map-marker-path", distance: "mdi:chart-bar", records: "mdi:trophy-outline" };
const DOORS = ["door_trunk", "door_driver", "door_passenger", "door_rear_left", "door_rear_right"];
/** What tells that the car has something new in its history. */
const TELLING = ["sensor.mileage", "sensor.last_trip", "sensor.autonomy", "device_tracker.vehicle", "binary_sensor.engine"];
/** The recorder writes the new states every five seconds, and the history doesn't have one before that. */
const WRITTEN_MS = 10_000;

const NOTHING_READ: CarHistory = {
    odometer: [],
    fuel: [],
    battery: [],
    range: [],
    fuelRange: [],
    tank: [],
    temperature: [],
    places: [],
    logged: [],
};

@customElement("stellantis-trips-card")
export class StellantisTripsCard extends LitElement {
    @property({ attribute: false }) public hass?: HomeAssistant;
    @state() private config?: TripsCardConfig;
    @state() private narrow = false;

    @state() private tab?: Tab;
    @state() private period: Period = "month";
    /** The trip whose profile is open, by its start. */
    @state() private openTrip?: number;
    /** The trips whose profile has been drawn, so that one slides shut with its content. */
    private readonly drawn = new Set<number>();

    @state() private data: CarData = { history: NOTHING_READ, trips: [], days: [] };
    @state() private scale?: UseScale;
    /** Whether the trips and the days have been read. One is false when it has failed and never succeeded. */
    @state() private had: { trips?: boolean; days?: boolean } = {};
    /** The integration's texts of how a command went, once they have been read. */
    @state() private statusTexts?: StatusTexts;
    private readAt = 0;
    private readFor = "";
    /** The hour whose statistics the days have. */
    private daysOfHour?: number;
    /** The statistics' own days, without today's trips. */
    private statistics: Day[] = [];
    /** The last electric range that wasn't zero, in kilometres. */
    private knownRange?: number;
    private reading = false;

    /** A trip's profile is sliding open or shut. */
    @state() private sliding = false;

    @state() private controlsOpen = false;
    /** The command being handed to the integration, before it tells of it itself. */
    @state() private sending?: string;
    private sent?: SentCommand;
    /** Why the last command wasn't taken. */
    @state() private refusal?: { name: string; text: string; at: number };
    /** Unlocking waits for its second tap. */
    @state() private confirming = false;
    @state() private limitDraft?: number;
    /** A press on the limit's slider: where it began, and whether it has become a drag. */
    private drag?: { x: number; moving: boolean };
    @state() private timeDraft?: string;
    @state() private pictureFailed?: string;

    private ticker?: ReturnType<typeof setInterval>;
    private confirmTimer?: ReturnType<typeof setTimeout>;
    private limitTimer?: ReturnType<typeof setTimeout>;
    private slideTimer?: ReturnType<typeof setTimeout>;
    private readonly tips = new Tips(this);
    private readonly resizes = new ResizeObserver(() => this.measure());
    private readonly dialogResizes = new ResizeObserver(() => this.placeControls());

    constructor() {
        super();
        new ScrollFade(this, () => this.renderRoot.querySelectorAll<HTMLElement>(".look-scroll"));
    }

    static get styles(): CSSResultGroup {
        return styles;
    }

    public static getConfigElement(): HTMLElement {
        return document.createElement("stellantis-trips-card-editor");
    }

    public static getStubConfig(): Record<string, unknown> {
        return {};
    }

    public setConfig(config: TripsCardConfig): void {
        const fail = (key: string) => {
            throw new Error(translate(browserLanguage(), `common.${key}`));
        };
        if (!config) {
            fail("invalid_configuration");
        }
        for (const key of ["device", "title", "icon", "service_entity"] as const) {
            if (config[key] != null && typeof config[key] !== "string") {
                fail(`invalid_${key}`);
            }
        }
        if (config.service_entity && !config.service_entity.startsWith("input_datetime.")) {
            fail("invalid_service_entity");
        }
        for (const key of ["icon_color", "show_picture"] as const) {
            if (config[key] != null && typeof config[key] !== "boolean") {
                fail(`invalid_${key}`);
            }
        }
        for (const key of ["line_days", "bar_days"] as const) {
            const days = config[key];
            if (days != null && !(Number.isInteger(days) && days >= 1 && days <= MOST_DAYS)) {
                fail(`invalid_${key}`);
            }
        }
        if (config.icon_mode != null && !ICON_MODES.includes(config.icon_mode)) {
            fail("invalid_icon_mode");
        }
        if (config.default_tab != null && !TABS.includes(config.default_tab)) {
            fail("invalid_default_tab");
        }
        const hidden: unknown = config.hide_controls;
        if (hidden != null && !(Array.isArray(hidden) && hidden.every((name) => CONTROLS.includes(name as Control)))) {
            fail("invalid_hide_controls");
        }
        if (config.device !== this.config?.device) {
            this.forget();
        }
        this.config = config;
    }

    /** Another car's data isn't this one's. */
    private forget(): void {
        this.data = { history: NOTHING_READ, trips: [], days: [] };
        this.scale = undefined;
        this.had = {};
        this.readAt = 0;
        this.statistics = [];
        this.daysOfHour = undefined;
        this.knownRange = undefined;
        this.sent = undefined;
        this.openTrip = undefined;
        this.drawn.clear();
    }

    public getCardSize(): number {
        return Math.ceil(HEIGHT_PX / 50);
    }

    /** As high whatever it shows, and a section wide, as narrower its tiles' charts have no room. */
    public getGridOptions(): Record<string, unknown> {
        return { columns: 12, min_columns: 12, max_columns: 12, rows: ROWS, min_rows: ROWS, max_rows: ROWS };
    }

    public connectedCallback(): void {
        super.connectedCallback();
        this.requestUpdate();
        // The day changes and the hour's statistics come without anything of the car changing.
        this.ticker = setInterval(() => {
            this.requestUpdate();
            this.readWhenStale();
        }, MINUTE_MS);
        void document.fonts?.ready.then(() => this.measure());
    }

    public disconnectedCallback(): void {
        super.disconnectedCallback();
        clearInterval(this.ticker);
        clearTimeout(this.confirmTimer);
        clearTimeout(this.limitTimer);
        this.slid();
        this.confirming = false;
        this.resizes.disconnect();
        this.renderRoot.querySelector<HTMLDialogElement>("dialog[open]")?.close();
        this.stopFollowing();
        this.hideService();
    }

    // ---- The car ----

    private get device(): string | undefined {
        return this.config?.device || (this.hass && carDevices(this.hass)[0]);
    }

    private get car(): CarEntities {
        const device = this.device;
        return this.hass && device ? carEntities(this.hass, device) : {};
    }

    /** Home Assistant hands the card every change in the house, and only the car's own matter to it. */
    protected shouldUpdate(changed: PropertyValues): boolean {
        const before = changed.get("hass") as HomeAssistant | undefined;
        if (changed.size > 1 || !before || !this.hass) {
            return true;
        }
        const now = this.hass;
        if (before.entities !== now.entities || before.devices !== now.devices || before.locale !== now.locale) {
            return true;
        }
        const ids = [...Object.values(this.car), this.config?.service_entity];
        return before.themes !== now.themes || ids.some((id) => id && before.states[id] !== now.states[id]);
    }

    private text(key: string, values: Record<string, string | number> = {}): string {
        return Object.entries(values).reduce(
            (text, [name, value]) => text.replace(`{${name}}`, () => String(value)),
            translate(this.language, key),
        );
    }

    private get language(): string {
        return this.hass?.locale?.language ?? this.hass?.language ?? browserLanguage();
    }

    // ---- Reading the history ----

    /** What the history was read for: once any of it changes there is something new to read. */
    private telling(): string {
        const car = this.car;
        return [this.device, ...TELLING.map((key) => stateOf(this.hass!, car, key)?.last_updated)].join(" ");
    }

    /** Whether something changed so lately that the history may lack it. */
    private unwritten(): boolean {
        const car = this.car;
        return TELLING.some((key) => Date.now() - Date.parse(stateOf(this.hass!, car, key)?.last_updated ?? "") < WRITTEN_MS);
    }

    /** Whether the range is a zero that hasn't lasted long enough to count. */
    private doubtfulZero(): boolean {
        const state = stateOf(this.hass!, this.car, "sensor.autonomy");
        return numberOf(state) === 0 && Date.now() - Date.parse(state!.last_changed) < EMPTY_MS;
    }

    private readWhenStale(): void {
        if (!this.hass?.callWS || !this.isConnected || this.reading || !this.device) {
            return;
        }
        const since = Date.now() - this.readAt;
        if (since >= HOUR_MS || (since >= READ_AGAIN_MS && this.telling() !== this.readFor && !this.unwritten())) {
            void this.read();
        }
    }

    private async read(): Promise<void> {
        const hass = this.hass!;
        const car = this.car;
        const device = this.device;
        const now = Date.now();
        this.reading = true;
        this.readAt = now;
        this.readFor = this.unwritten() || this.doubtfulZero() ? "" : this.telling();
        const interval = numberOf(stateOf(hass, car, "number.refresh_interval"));
        const hour = Math.floor((now - STATISTICS_READY_MS) / HOUR_MS);
        // Each stands on its own, as the statistics go on when the history is switched off for an entity.
        const [history, days, texts] = await Promise.allSettled([
            readHistory(hass, car, now - MOST_DAYS * DAY_MS),
            hour === this.daysOfHour ? this.statistics : readDays(hass, car, now - STATISTICS_YEARS * 365 * DAY_MS),
            this.statusTexts ?? (car["sensor.command_status"] ? readStatusTexts(hass) : undefined),
        ]);
        this.reading = false;
        if (texts.status === "fulfilled") {
            this.statusTexts = texts.value;
        }
        if (device !== this.device) {
            this.readWhenStale();
            return;
        }
        if (days.status === "fulfilled") {
            this.statistics = days.value;
            this.daysOfHour = hour;
        }
        if ([history, days].some(({ status }) => status === "rejected")) {
            this.readFor = "";
        }
        // A failed answer leaves what the card has.
        const read = history.status === "fulfilled" ? history.value : this.data.history;
        const trips = history.status === "fulfilled" ? cutTrips(read, interval) : this.data.trips;
        this.data = { history: read, trips, days: withToday(this.statistics, trips, now, hass.config?.time_zone) };
        this.scale = useScale(this.data.days, powertrainOf(hass, car));
        this.had = {
            trips: this.had.trips || history.status === "fulfilled",
            days: this.had.days || days.status === "fulfilled",
        };
    }

    // ---- Drawing ----

    protected willUpdate(changed: PropertyValues): void {
        if (changed.has("config") && this.config) {
            this.tab ??= this.config.default_tab ?? "trips";
        }
        if (!this.hass) {
            return;
        }
        const car = this.car;
        const autonomy = stateOf(this.hass, car, "sensor.autonomy");
        const left = numberOf(autonomy);
        if (left) {
            this.knownRange = toKm(left, autonomy!.attributes.unit_of_measurement);
        }
        if (this.sent) {
            const pending = stateOf(this.hass, car, "binary_sensor.command_pending")?.state === "on";
            this.sent = stillSent(this.sent, pending, Date.now());
        }
    }

    protected updated(): void {
        if (!this.isConnected) {
            return;
        }
        const card = this.renderRoot.querySelector("ha-card");
        if (card) {
            this.resizes.observe(card, { box: "border-box" });
        }
        this.measure();
        this.readWhenStale();
    }

    private measure(): void {
        const card = this.renderRoot.querySelector<HTMLElement>("ha-card");
        if (!card?.offsetWidth) {
            return;
        }
        this.narrow = card.offsetWidth < NARROW_PX;
        markBar(this, card.querySelector<HTMLElement>(".look-scroll"));
        const row = card.querySelector<HTMLElement>(".tab-row");
        if (row) {
            fitTabs(row);
        }
    }

    protected render(): TemplateResult | typeof nothing {
        const { hass, config } = this;
        if (!hass || !config) {
            return nothing;
        }
        const car = this.car;
        const classes = `look-dims ${this.narrow ? "narrow" : ""}`;
        if (!car["sensor.mileage"]) {
            const { icon, title } = this.heading();
            return html`<ha-card class=${classes} style="height:${HEIGHT_PX}px">
                ${icon || title.trim() ? html`<div class="look-header">${this.headingOf(icon, title)}</div>` : nothing}
                ${problem(config.device ? "missing" : "setup", this.text(config.device ? "common.missing" : "common.no_cars"))}
            </ha-card>`;
        }
        const now = Date.now();
        const powertrain = powertrainOf(hass, car);
        const view = this.viewOf(hass, car, powertrain, now);
        const energy = this.data.trips.some((trip) => kwhOf(trip, view.capacity) !== undefined);
        return html`<ha-card
            class=${classes}
            style="height:${HEIGHT_PX}px"
            @pointerover=${this.tips.over}
            @pointerleave=${this.tips.hide}
            @click=${this.tips.over}
            @keydown=${this.tips.key}
            @focusout=${this.tips.hide}
        >
            ${this.header(hass, car, view, powertrain)} ${this.tiles(hass, car, view, fourthTile(car, powertrain, this.scale, energy))}
            ${this.tabRow(hass, car, view, now)}
            <div class="tab-body ${this.sliding ? "look-sliding" : ""}" role="tabpanel" @transitionend=${this.slideEnded}>
                ${this.tabBody(hass, car, view, now)}
            </div>
            <div class="look-tip" hidden></div>
            ${this.controls(hass, car, view)}
        </ha-card>`;
    }

    private viewOf(hass: HomeAssistant, car: CarEntities, powertrain: Powertrain, now: number): View {
        const unit = (key: string) => stateOf(hass, car, key)?.attributes.unit_of_measurement as string | undefined;
        const distance = unit("sensor.mileage") ?? "km";
        const volume = unit("sensor.fuel_consumption_total") ?? "L";
        return {
            text: (key, values) => this.text(key, values),
            format: new Format(hass, this.language, distance, volume),
            powertrain,
            scale: this.scale,
            capacity: numberOf(stateOf(hass, car, "sensor.battery_capacity")),
            temperatureUnit: unit("sensor.temperature") ?? "°C",
            now,
            today: dateOf(now, hass.config?.time_zone),
            lineDays: this.config!.line_days ?? LINE_DAYS,
            barDays: this.config!.bar_days ?? MOST_DAYS,
            waiting: this.had.trips === undefined,
        };
    }

    // ---- The header ----

    private driving(hass: HomeAssistant, car: CarEntities): { trip?: Trip; since?: number } | undefined {
        const tellers = ["binary_sensor.engine", "binary_sensor.moving"];
        const on = tellers.find((key) => stateOf(hass, car, key)?.state === "on");
        const last = this.data.trips.at(-1);
        const interval = numberOf(stateOf(hass, car, "number.refresh_interval")) ?? 60;
        const fresh = last && this.readAt - last.end < Math.max(5, (3 * interval) / 60) * MINUTE_MS;
        if (!on) {
            // Without either sensor only the odometer tells, as long as it was read a moment ago.
            const tells = tellers.some((key) => stateOf(hass, car, key)?.state === "off");
            return !tells && fresh && Date.now() - last.end < 10 * MINUTE_MS ? { trip: last, since: last.start } : undefined;
        }
        return fresh ? { trip: last, since: last.start } : { since: changedAt(hass, car, on) };
    }

    /** The trips that have ended. */
    private ended(hass: HomeAssistant, car: CarEntities): Trip[] {
        const on = this.driving(hass, car)?.trip;
        return on ? this.data.trips.slice(0, -1) : this.data.trips;
    }

    /** The card's icon, by the car's state unless the user has one of their own, and its title. */
    private heading(own = "mdi:car"): { icon?: string; title: string } {
        const config = this.config!;
        const device = this.device ? this.hass?.devices?.[this.device] : undefined;
        return {
            icon: iconModeOf(config) === "auto" ? own : config.icon,
            title: config.title ?? device?.name_by_user ?? device?.name ?? "",
        };
    }

    private headingOf(icon: string | undefined, title: string, active = false): TemplateResult {
        return html`${
                icon
                    ? html`<span class="look-disc" style=${active ? "--look-state:var(--info-color, #039be5)" : ""}
                          ><ha-icon icon=${icon}></ha-icon
                      ></span>`
                    : nothing
            } <span class="look-title" title=${title.trim()}>${title}</span>`;
    }

    private header(hass: HomeAssistant, car: CarEntities, view: View, powertrain: Powertrain): TemplateResult {
        const config = this.config!;
        const driving = this.driving(hass, car);
        const charging = powertrain !== "fuel" && stateOf(hass, car, "binary_sensor.battery_charging")?.state === "on";
        const { icon, title } = this.heading(driving ? "mdi:car-speed-limiter" : charging ? "mdi:ev-station" : undefined);
        const active = (!!driving || charging) && config.icon_color !== false;
        const picture =
            config.show_picture === false
                ? undefined
                : (stateOf(hass, car, "device_tracker.vehicle")?.attributes.entity_picture as string | undefined);
        const shown = picture && picture !== this.pictureFailed ? picture : undefined;
        const remote = controlsOf(car, config.hide_controls).length > 0;
        const image = shown
            ? html`<span class="picture"
                  ><img
                      src=${shown}
                      alt=""
                      @load=${(event: Event) => frameCar(event.currentTarget as HTMLImageElement)}
                      @error=${() => (this.pictureFailed = shown)}
              /></span>`
            : nothing;
        return html`<div class="top ${shown ? "pictured" : remote ? "remoted" : ""}">
            <div class="look-header">${this.headingOf(icon, title, active)}</div>
            <div class="look-sub" title=${this.whereText(hass, car, view)}>${this.where(hass, car, view)}</div>
            ${
                remote
                    ? html`<button
                          class="remote ${shown ? "" : "bare"}"
                          type="button"
                          title=${this.text("control.title")}
                          aria-label=${this.text("control.title")}
                          @click=${this.openControls}
                      >
                          ${image}<span class="mark"><ha-icon icon="mdi:remote"></ha-icon></span>
                      </button>`
                    : image
            }
        </div>`;
    }

    /** What the line under the title says, its parts in the order they matter. */
    private whereParts(
        hass: HomeAssistant,
        car: CarEntities,
        view: View,
    ): { icon?: string; text: string; warns?: boolean; lit?: boolean }[] {
        const { format } = view;
        const driving = this.driving(hass, car);
        const temperature = numberOf(stateOf(hass, car, "sensor.temperature"));
        const degrees = temperature === undefined ? [] : [{ text: `${format.number(temperature)} ${view.temperatureUnit}` }];
        if (driving) {
            const speed = numberOf(stateOf(hass, car, "sensor.speed"));
            const since = driving.since;
            return [
                {
                    text:
                        since === undefined ? this.text("state.driving") : this.text("state.driving_since", { time: format.clock(since) }),
                    lit: true,
                },
                ...(speed
                    ? [{ text: format.speed(toKmh(speed, stateOf(hass, car, "sensor.speed")?.attributes.unit_of_measurement)) }]
                    : degrees),
            ];
        }
        const open = DOORS.find((door) => stateOf(hass, car, `binary_sensor.${door}`)?.state === "on");
        const lock = stateOf(hass, car, "binary_sensor.doors")?.state;
        const doors = open
            ? [{ icon: open === "door_trunk" ? "mdi:car-back" : "mdi:car-door", text: this.text(`state.${open}`), warns: true }]
            : [];
        const locked =
            lock === "off"
                ? [{ icon: "mdi:lock-outline", text: this.text("state.locked") }]
                : lock === "on"
                  ? [{ icon: "mdi:lock-open-variant-outline", text: this.text("state.unlocked"), warns: true }]
                  : [];
        if (stateOf(hass, car, "binary_sensor.battery_charging")?.state === "on") {
            const end = Date.parse(stateOf(hass, car, "sensor.battery_charging_end")?.state ?? "");
            const text = Number.isNaN(end) ? this.text("state.charging") : this.text("state.charging_until", { time: format.clock(end) });
            return [...doors, ...(open ? locked : []), { icon: "mdi:lightning-bolt", text, lit: true }, ...(open ? [] : locked)];
        }
        const tracker = stateOf(hass, car, "device_tracker.vehicle");
        const place = tracker && !["unavailable", "unknown"].includes(tracker.state) ? placeName(view, tracker.state) : undefined;
        const since = this.data.trips.at(-1)?.end ?? changedAt(hass, car, "device_tracker.vehicle");
        const when =
            since === undefined
                ? undefined
                : format.dateAt(since) === format.dateAt(view.now)
                  ? this.text("state.since", { time: format.clock(since) })
                  : this.text("state.since_day", { date: format.dayOf(since) });
        if (open) {
            return [...doors, ...locked, ...(place ? [{ text: place }] : [])];
        }
        const here = [place, place && when].filter(Boolean).join(", ");
        return [...(here ? [{ text: here }] : []), ...degrees, ...locked];
    }

    private whereText(hass: HomeAssistant, car: CarEntities, view: View): string {
        return this.whereParts(hass, car, view)
            .map(({ text }) => text)
            .join(" · ");
    }

    private where(hass: HomeAssistant, car: CarEntities, view: View): TemplateResult[] {
        return this.whereParts(hass, car, view).map(
            ({ icon, text, warns, lit }, i) =>
                html`${i ? " · " : ""}<span class="${warns ? "warns" : ""} ${lit ? "lit" : ""}"
                        >${icon ? html`<ha-icon icon=${icon}></ha-icon> ` : nothing}${text}</span
                    >`,
        );
    }

    // ---- The tiles and the tabs ----

    private tiles(hass: HomeAssistant, car: CarEntities, view: View, fourth: FourthTile): TemplateResult {
        const value = (key: string) => numberOf(stateOf(hass, car, key));
        const km = (key: string) => {
            const its = value(key);
            return its === undefined ? undefined : toKm(its, stateOf(hass, car, key)?.attributes.unit_of_measurement);
        };
        const range = this.doubtfulZero() ? (this.knownRange ?? this.data.history.range.at(-1)?.value) : km("sensor.autonomy");
        const told = value("sensor.battery");
        const battery = levelBy(told, range);
        return tilesView(
            view,
            this.data,
            {
                odometer: km("sensor.mileage"),
                range,
                fuelRange: km("sensor.fuel_autonomy"),
                tank: value("sensor.fuel"),
                battery,
                // The energy left goes by the same reading as the level, so it is no better when that one is wrong.
                left: battery === told ? value("sensor.battery_residual") : undefined,
                entity: (key) => car[key],
            },
            fourth,
            (entityId) => this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true })),
        );
    }

    private tabRow(hass: HomeAssistant, car: CarEntities, view: View, now: number): TemplateResult {
        const service = serviceOf(hass, car, this.config!.service_entity, now);
        return html`<div class="tab-row">
            <div class="tabs" role="tablist">
                ${TABS.map(
                    (tab) =>
                        html`<button
                            type="button"
                            role="tab"
                            aria-selected=${tab === this.tab}
                            aria-label=${this.text(`tabs.${tab}`)}
                            class=${tab === this.tab ? "on" : ""}
                            @click=${() => (this.tab = tab)}
                        >
                            <ha-icon icon=${TAB_ICONS[tab]}></ha-icon
                            ><span class="tab-name" data-name=${this.text(`tabs.${tab}`)}>${this.text(`tabs.${tab}`)}</span>
                        </button>`,
                )}
            </div>
            ${service || this.serviceHelper ? this.servicePill(service, view) : nothing}
        </div>`;
    }

    private tabBody(hass: HomeAssistant, car: CarEntities, view: View, now: number): unknown {
        if (this.had[this.tab === "trips" ? "trips" : "days"] === false) {
            return problem("unavailable", this.text("common.failed"));
        }
        if (this.tab === "trips") {
            const driving = this.driving(hass, car);
            return tripsView(
                { ...view, now },
                {
                    loaded: this.had.trips === true,
                    trips: this.ended(hass, car),
                    driving: driving && { since: driving.since, km: driving.trip?.km },
                    open: this.openTrip,
                    drawn: this.drawn,
                    toggle: this.toggleTrip,
                },
            );
        }
        if (this.tab === "distance") {
            return this.had.days ? distanceView(view, this.data.days, this.period, (period) => (this.period = period)) : nothing;
        }
        const mileage = stateOf(hass, car, "sensor.mileage");
        const odometer = numberOf(mileage);
        return recordsView(
            view,
            this.data.days,
            odometer === undefined ? undefined : toKm(odometer, mileage?.attributes.unit_of_measurement),
        );
    }

    /** Opens a trip's profile, or closes it. A profile is drawn shut first, as a fold slides from what it holds. */
    private readonly toggleTrip = async (start: number): Promise<void> => {
        const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!still) {
            this.sliding = true;
            clearTimeout(this.slideTimer);
            this.slideTimer = setTimeout(this.slid, SLID_MS);
        }
        if (this.openTrip === start) {
            this.openTrip = undefined;
            return;
        }
        if (!this.drawn.has(start)) {
            this.drawn.add(start);
            this.requestUpdate();
            await this.updateComplete;
            void this.offsetHeight;
        }
        this.openTrip = start;
        await this.updateComplete;
        const row = this.renderRoot.querySelector<HTMLElement>('.trip[aria-expanded="true"]');
        const list = this.renderRoot.querySelector<HTMLElement>(".list");
        const fold = row?.nextElementSibling;
        if (row && list && fold) {
            const reveal = () => this.openTrip === start && revealIn(list, row, fold as HTMLElement);
            fold.addEventListener("transitionend", reveal, { once: true });
            // Without motion there is no transition to end.
            if (still) {
                reveal();
            }
        }
    };

    private readonly slid = (): void => {
        clearTimeout(this.slideTimer);
        this.sliding = false;
    };

    private readonly slideEnded = (event: Event): void => {
        if ((event.target as Element).classList.contains("fold")) {
            this.slid();
        }
    };

    // ---- The service ----

    /** The helper for the booked day, when it is one that holds a date. */
    private get serviceHelper(): string | undefined {
        const id = this.config?.service_entity;
        return id && this.hass?.states[id]?.attributes.has_date === true ? id : undefined;
    }

    private serviceTexts(service: Service | undefined, view: View): { pill?: string; lines: string[] } {
        const { format } = view;
        if (!service) {
            return { lines: [this.text("service.unknown")] };
        }
        const { kind, days, due, km, booked } = service;
        const lines: string[] = [];
        if (days !== undefined && days < 0) {
            lines.push(this.text("service.was_due", { date: this.dueText(view, due!) }));
            if (km !== undefined && km < 0) {
                lines.push(this.text("service.driven_since", { distance: format.distance(-km) }));
            }
        } else if (km !== undefined && km < 0) {
            lines.push(this.text("service.over", { distance: format.distance(-km) }));
        } else if (due !== undefined && km !== undefined) {
            lines.push(this.text("service.due_both", { date: this.dueText(view, due), distance: format.distance(km) }));
        } else if (due !== undefined) {
            lines.push(this.text("service.due_date", { date: this.dueText(view, due) }));
        } else if (km !== undefined) {
            lines.push(this.text("service.due_distance", { distance: format.distance(km) }));
        }
        const pill =
            kind === "booked"
                ? booked === view.today
                    ? this.text("service.pill_today")
                    : format.weekday(booked!)
                : kind === "late"
                  ? days !== undefined && days < 0
                      ? this.text(days === -1 ? "service.pill_late_day" : "service.pill_late", { days: -days })
                      : this.text("service.pill_over")
                  : kind === "soon"
                    ? days !== undefined && days <= 30
                        ? this.text(days === 0 ? "service.pill_today" : days === 1 ? "service.pill_soon_day" : "service.pill_soon", {
                              days,
                          })
                        : this.text("service.pill_soon_distance", { distance: format.distance(km!) })
                    : undefined;
        return { pill, lines };
    }

    /** The year only when it isn't this one. */
    private dueText(view: View, date: string): string {
        return date.slice(0, 4) === view.today.slice(0, 4) ? view.format.day(date) : view.format.fullDate(date);
    }

    private servicePill(service: Service | undefined, view: View): TemplateResult {
        const { pill, lines } = this.serviceTexts(service, view);
        const helper = this.serviceHelper;
        const booked = service?.booked;
        return html`<button
                class="service ${service?.kind ?? "calm"}"
                type="button"
                aria-label=${[this.text("service.title"), pill].filter(Boolean).join(", ")}
                @pointerenter=${this.enterService}
                @pointerleave=${this.leaveService}
                @click=${this.pinService}
            >
                <ha-icon icon="mdi:car-wrench"></ha-icon>${pill ? html`<span class="service-text">${pill}</span>` : nothing}
            </button>
            <div class="popup" popover="auto" @beforetoggle=${this.closingService} @click=${(event: Event) => event.stopPropagation()}>
                <b><ha-icon icon="mdi:car-wrench"></ha-icon>${this.text("service.title")}</b>
                ${lines.map((line) => html`<div>${line}</div>`)}
                ${
                    helper
                        ? html`<label class="field"
                                  ><span>${this.text("service.booked")}</span
                                  ><input
                                      type="date"
                                      class=${this.hass?.themes?.darkMode ? "dark" : ""}
                                      min=${view.today}
                                      .value=${booked ?? ""}
                              /></label>
                              <div class="actions">
                                  ${
                                      booked
                                          ? html`<button class="plain" type="button" @click=${() => this.book(NO_DATE)}>
                                                ${this.text("service.remove")}
                                            </button>`
                                          : nothing
                                  }
                                  <button class="filled" type="button" @click=${() => this.book()}>${this.text("common.save")}</button>
                              </div>`
                        : nothing
                }
            </div>`;
    }

    private book(date = this.renderRoot.querySelector<HTMLInputElement>(".popup input")?.value): void {
        if (date && this.serviceHelper) {
            void this.hass!.callService!("input_datetime", "set_datetime", { date }, { entity_id: this.serviceHelper });
            this.hideService();
        }
    }

    private get servicePopup(): { button: HTMLButtonElement; popup: HTMLElement } | undefined {
        const button = this.renderRoot.querySelector<HTMLButtonElement>(".service");
        return button ? { button, popup: button.nextElementSibling as HTMLElement } : undefined;
    }

    private showService(): void {
        const found = this.servicePopup;
        if (!found) {
            return;
        }
        const { button, popup } = found;
        if (!popup.matches(":popover-open")) {
            popup.showPopover?.();
        }
        const at = button.getBoundingClientRect();
        const left = Math.min(at.right, window.innerWidth - EDGE_PX) - popup.offsetWidth;
        const under = at.bottom + POPUP_GAP_PX;
        popup.style.left = `${Math.max(left, EDGE_PX)}px`;
        popup.style.top = `${
            under + popup.offsetHeight <= window.innerHeight - EDGE_PX
                ? under
                : Math.max(at.top - POPUP_GAP_PX - popup.offsetHeight, EDGE_PX)
        }px`;
        // It is placed in the window, so it would stay behind when the page scrolls.
        window.addEventListener("scroll", this.hideService, true);
    }

    private readonly hideService = (): void => {
        const popup = this.servicePopup?.popup;
        if (popup?.matches(":popover-open")) {
            popup.hidePopover();
        }
        window.removeEventListener("scroll", this.hideService, true);
    };

    private readonly enterService = (event: PointerEvent): void => {
        const button = event.currentTarget as HTMLButtonElement;
        // Makes the button the popup's own, so the browser doesn't take a press on it for one outside the popup.
        button.popoverTargetElement = button.nextElementSibling;
        if (event.pointerType === "mouse" && !button.classList.contains("pinned")) {
            this.showService();
        }
    };

    private readonly leaveService = (event: PointerEvent): void => {
        if (event.pointerType === "mouse" && !(event.currentTarget as HTMLElement).classList.contains("pinned")) {
            this.hideService();
        }
    };

    /** Pins the popup, or closes a pinned one, in place of the browser's own toggle, which would close one opened by hover. */
    private readonly pinService = (event: Event): void => {
        event.preventDefault();
        if ((event.currentTarget as HTMLElement).classList.toggle("pinned")) {
            this.showService();
        } else {
            this.hideService();
        }
    };

    private readonly closingService = (event: Event): void => {
        if ((event as ToggleEvent).newState === "closed") {
            this.servicePopup?.button.classList.remove("pinned");
            window.removeEventListener("scroll", this.hideService, true);
        }
    };

    // ---- The remote control ----

    private readonly openControls = async (): Promise<void> => {
        this.tips.hide();
        this.controlsOpen = true;
        await this.updateComplete;
        const dialog = this.renderRoot.querySelector<HTMLDialogElement>("dialog");
        if (dialog && !dialog.open) {
            dialog.showModal();
            this.placeControls();
            this.dialogResizes.observe(dialog);
            window.addEventListener("resize", this.placeControls);
            window.addEventListener("scroll", this.placeControls, true);
        }
    };

    private readonly placeControls = (): void => {
        const dialog = this.renderRoot.querySelector<HTMLDialogElement>("dialog[open]");
        const card = this.renderRoot.querySelector<HTMLElement>("ha-card");
        if (dialog && card) {
            placeDialog(dialog, card);
        }
    };

    private stopFollowing(): void {
        this.dialogResizes.disconnect();
        window.removeEventListener("resize", this.placeControls);
        window.removeEventListener("scroll", this.placeControls, true);
    }

    private readonly closeControls = (): void => this.renderRoot.querySelector<HTMLDialogElement>("dialog")?.close();

    private readonly controlsClosed = (): void => {
        this.stopFollowing();
        this.controlsOpen = false;
        this.confirming = false;
        this.timeDraft = undefined;
        this.refusal = undefined;
    };

    private controls(hass: HomeAssistant, car: CarEntities, view: View): TemplateResult | typeof nothing {
        if (!this.controlsOpen) {
            return nothing;
        }
        const shown = controlsOf(car, this.config!.hide_controls);
        const status = commandStatus(hass, car, this.statusTexts, this.sent);
        // The integration takes one command at a time and refuses the next until the car has answered.
        const busy = this.sending !== undefined || status?.kind === "sent";
        const buttons = commandButtons(hass, car, shown);
        const settings = [
            shown.includes("car_limit") ? this.carLimit(hass, car, busy) : nothing,
            shown.includes("limit") ? this.chargeLimit(hass, car, view, busy) : nothing,
            shown.includes("schedule") ? this.schedule(hass, car, busy) : nothing,
        ].filter((part) => part !== nothing);
        return html`<dialog
            class="look-dialog"
            aria-label=${this.text("control.title")}
            @close=${this.controlsClosed}
            @click=${(event: Event) => event.target === event.currentTarget && this.closeControls()}
        >
            <div class="control">
                <div class="look-header">
                    <span class="look-disc"><ha-icon icon="mdi:remote"></ha-icon></span>
                    <span class="look-title">${this.text("control.title")}</span>
                    <button class="close" type="button" aria-label=${this.text("common.close")} @click=${this.closeControls}>
                        <ha-icon icon="mdi:close"></ha-icon>
                    </button>
                </div>
                ${buttons.length ? html`<div class="commands">${buttons.map((button) => this.command(button, busy))}</div>` : nothing}
                ${this.status(view, status)} ${settings.length ? html`<div class="settings">${settings}</div>` : nothing}
            </div>
        </dialog>`;
    }

    private command(button: CommandButton, busy: boolean): TemplateResult {
        const asks = button.name === "unlock" && this.confirming;
        const text = asks ? this.text("command.confirm") : this.text(`command.${button.name}`);
        return html`<button
            class="command ${button.active ? "active" : ""} ${asks ? "asks" : ""}"
            type="button"
            title=${this.text(`command.${button.name}_name`)}
            aria-label=${asks ? `${this.text("command.unlock_name")}, ${text}` : this.text(`command.${button.name}_name`)}
            ?disabled=${busy || !button.usable}
            @click=${() => this.press(button)}
        >
            <ha-icon icon=${button.icon}></ha-icon><span>${text}</span>
        </button>`;
    }

    private press(button: CommandButton): void {
        clearTimeout(this.confirmTimer);
        if (button.name === "unlock" && !this.confirming) {
            this.confirming = true;
            this.confirmTimer = setTimeout(() => (this.confirming = false), CONFIRM_MS);
            return;
        }
        this.confirming = false;
        void this.send(button.name, button.entity.split(".")[0], button.service, button.entity);
    }

    private async send(name: string, domain: string, service: string, entity: string, data: Record<string, unknown> = {}): Promise<void> {
        this.sending = name;
        this.sent = { name, before: stateOf(this.hass!, this.car, "sensor.command_status")?.last_updated, at: Date.now() };
        this.refusal = undefined;
        try {
            await this.hass!.callService!(domain, service, data, { entity_id: entity }, false);
        } catch (error) {
            const text = (error as { message?: unknown } | undefined)?.message;
            this.refusal = { name, text: typeof text === "string" ? text : "", at: Date.now() };
            this.sent = undefined;
        } finally {
            this.sending = undefined;
        }
    }

    /** How the last command went, on a line that is always there, so nothing moves when one is sent. */
    private status(view: View, status: CommandStatus | undefined): TemplateResult {
        const { format } = view;
        const line = (kind: string, icon: string, text: string, at?: number) =>
            html`<div class="status ${kind}" role="status">
                <ha-icon icon=${icon}></ha-icon><span title=${text}>${text}</span>${
                    at === undefined
                        ? nothing
                        : html`<span class="when"
                              >${format.dateAt(at) === format.dateAt(view.now) ? format.clock(at) : format.dayOf(at)}</span
                          >`
                }
            </div>`;
        const named = (name: string) => this.text(`command.${name}_name`);
        if (this.sending !== undefined) {
            return line("sent", "mdi:sync", this.text("control.sent", { name: named(this.sending) }));
        }
        if (this.refusal) {
            const { name, text, at } = this.refusal;
            return line("failed", "mdi:alert-circle-outline", text || this.text("control.refused", { name: named(name) }), at);
        }
        if (!status) {
            return line("told", "mdi:information-outline", this.text("control.none"));
        }
        const name = status.name ? named(status.name) : status.ownName;
        const icons = { sent: "mdi:sync", done: "mdi:check-circle-outline", told: "mdi:information-outline" } as Record<string, string>;
        const text =
            status.kind === "failed" || status.kind === "told"
                ? `${name}, ${status.text.charAt(0).toLowerCase()}${status.text.slice(1)}`
                : this.text(name ? `control.${status.kind}` : "control.sent_unnamed", { name });
        return line(status.kind === "silent" ? "failed" : status.kind, icons[status.kind] ?? "mdi:alert-circle-outline", text, status.at);
    }

    private readonly usable = (entity: string | undefined): boolean =>
        !!entity && !["unavailable", undefined].includes(this.hass!.states[entity]?.state);

    /** The car's own limit of 80 %. Neither choice is lit on a car that doesn't tell which one it has. */
    private carLimit(hass: HomeAssistant, car: CarEntities, busy: boolean): TemplateResult {
        const on = stateOf(hass, car, "binary_sensor.battery_charging_limit")?.state;
        const choice = (key: string, name: string, text: string, chosen: boolean) => {
            const entity = car[key];
            return entity
                ? html`<button
                      class="look-pill ${chosen ? "on" : ""}"
                      type="button"
                      aria-pressed=${chosen}
                      ?disabled=${busy || !this.usable(entity)}
                      @click=${() => this.send(name, "button", "press", entity)}
                  >
                      ${text}
                  </button>`
                : nothing;
        };
        return html`<div class="setting">
            <span class="setting-name">${this.text("control.car_limit")}</span>
            <div class="look-pills">
                ${choice("button.charge_limit_on", "car_limit", "80 %", on === "on")}
                ${choice("button.charge_limit_off", "car_limit_off", this.text("control.full"), on === "off")}
            </div>
        </div>`;
    }

    /** A switch of the integration's, beside the setting it puts in use. */
    private toggle(
        hass: HomeAssistant,
        entity: string | undefined,
        label: string,
        name: string,
        busy: boolean,
    ): TemplateResult | typeof nothing {
        if (!entity) {
            return nothing;
        }
        const on = hass.states[entity]?.state === "on";
        return html`<button
            class="toggle ${on ? "on" : ""}"
            type="button"
            role="switch"
            aria-checked=${on}
            aria-label=${label}
            ?disabled=${busy || !this.usable(entity)}
            @click=${() => this.send(name, "switch", on ? "turn_off" : "turn_on", entity)}
        ></button>`;
    }

    /** The limit the integration itself stops the charging at. */
    private chargeLimit(hass: HomeAssistant, car: CarEntities, view: View, busy: boolean): TemplateResult {
        const entity = car["number.battery_charging_limit"]!;
        const its = hass.states[entity];
        const bound = (key: string, otherwise: number) => Number(its?.attributes[key] ?? otherwise);
        const [min, max] = [bound("min", 15), bound("max", 95)];
        const value = this.limitDraft ?? numberOf(its);
        const label = this.text("control.limit");
        const settle = () => {
            clearTimeout(this.limitTimer);
            this.limitTimer = setTimeout(async () => {
                await this.send("limit", "number", "set_value", entity, { value: this.limitDraft });
                this.limitDraft = undefined;
            }, SETTLE_MS);
        };
        // The slider itself takes only the keyboard, as it would follow a touch that is scrolling the page.
        return html`<div class="setting">
            <span class="setting-name">${label}</span>
            <div
                class="slider"
                @pointerdown=${this.dragStart}
                @pointermove=${this.dragMove}
                @pointerup=${() => this.dragEnd(settle)}
                @pointercancel=${() => this.dragEnd()}
            >
                <input
                    type="range"
                    aria-label=${label}
                    min=${min}
                    max=${max}
                    step=${bound("step", 1)}
                    .value=${String(value ?? min)}
                    style="--part:${(((value ?? min) - min) / (max - min)) * 100}%"
                    ?disabled=${busy || !this.usable(entity)}
                    @input=${(event: Event) => {
                        clearTimeout(this.limitTimer);
                        this.limitDraft = Number((event.target as HTMLInputElement).value);
                    }}
                    @change=${settle}
                />
            </div>
            <span class="setting-value">${value === undefined ? "–" : `${view.format.number(value)} %`}</span>
            ${this.toggle(hass, car["switch.battery_charging_limit"], label, "limit", busy)}
        </div>`;
    }

    private readonly dragStart = (event: PointerEvent): void => {
        const slider = event.currentTarget as HTMLElement;
        if (event.button || slider.querySelector("input")!.disabled) {
            return;
        }
        slider.setPointerCapture(event.pointerId);
        this.drag = { x: event.clientX, moving: event.pointerType !== "touch" };
        this.dragMove(event);
    };

    private readonly dragMove = (event: PointerEvent): void => {
        const { drag } = this;
        if (!drag || (!drag.moving && Math.abs(event.clientX - drag.x) < TOUCH_SLACK_PX)) {
            return;
        }
        drag.moving = true;
        clearTimeout(this.limitTimer);
        const input = (event.currentTarget as HTMLElement).querySelector("input")!;
        const [min, max, step] = [input.min, input.max, input.step].map(Number);
        const box = input.getBoundingClientRect();
        // The thumb stays whole at both ends, so its middle doesn't reach them.
        const share = Math.min(Math.max((event.clientX - box.left - THUMB_PX / 2) / (box.width - THUMB_PX), 0), 1);
        this.limitDraft = Math.min(min + Math.round((share * (max - min)) / step) * step, max);
    };

    /** A drag that ends is sent, and one the browser takes for its own is forgotten. */
    private dragEnd(settle?: () => void): void {
        const moved = this.drag?.moving;
        this.drag = undefined;
        if (moved && settle) {
            settle();
        } else if (moved) {
            this.limitDraft = undefined;
        }
    }

    /** The time the charging starts at. A time field changes with every digit, and each change would be a command to the car. */
    private schedule(hass: HomeAssistant, car: CarEntities, busy: boolean): TemplateResult {
        const entity = car["time.battery_charging_start"]!;
        const its = /^\d\d:\d\d/.exec(hass.states[entity]?.state ?? "")?.[0];
        const label = this.text("control.schedule");
        const changed = this.timeDraft && this.timeDraft !== its;
        return html`<div class="setting">
            <span class="setting-name">${label}</span>
            ${
                changed
                    ? html`<button
                          class="filled"
                          type="button"
                          ?disabled=${busy}
                          @click=${async () => {
                              await this.send("schedule", "time", "set_value", entity, { time: `${this.timeDraft}:00` });
                              this.timeDraft = undefined;
                          }}
                      >
                          ${this.text("common.save")}
                      </button>`
                    : nothing
            }
            <input
                type="time"
                class=${hass.themes?.darkMode ? "dark" : ""}
                aria-label=${label}
                .value=${this.timeDraft ?? its ?? ""}
                ?disabled=${busy || !this.usable(entity)}
                @input=${(event: Event) => (this.timeDraft = (event.target as HTMLInputElement).value)}
            />
            ${this.toggle(hass, car["switch.battery_charging_schedule"], label, "schedule", busy)}
        </div>`;
    }
}

const toKmh = (value: number, unit: unknown): number => (unit === "mph" ? toKm(value, "mi") : value);

declare global {
    interface HTMLElementTagNameMap {
        "stellantis-trips-card": StellantisTripsCard;
    }
}
