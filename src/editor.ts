/**
 * The card's visual editor, one column: the title, the icon, the car, its picture, the tiles' days, the helper for the service's date, what
 * the remote control holds, and the tab open at first.
 */
import { LitElement, html, nothing } from "lit";
import type { TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import { carDevices, carEntities } from "./car";
import { controlsOf } from "./commands";
import { LINE_DAYS, MOST_DAYS } from "./const";
import { Typing, dropdown, helperOf, hiddenOf, shownField, shownOf, typedOnly } from "./editor-parts";
import type { HomeAssistant } from "./hass";
import { browserLanguage, translate } from "./localize/localize";
import { CONTROLS, type Control, ICON_MODES, TABS, type TripsCardConfig, iconModeOf } from "./types";

const DEFAULTS: Record<string, unknown> = {
    icon_mode: "auto",
    icon_color: true,
    show_picture: true,
    line_days: LINE_DAYS,
    bar_days: MOST_DAYS,
    default_tab: "trips",
};

/** The controls the chosen car has, which are the ones there is a choice about. */
function offeredOf(hass: HomeAssistant, config: TripsCardConfig): Control[] {
    const device = config.device || carDevices(hass)[0];
    return device ? controlsOf(carEntities(hass, device)) : [];
}

const dated = new WeakMap<object, string[]>();

/** The helpers that hold a date, looked for again when the registry changes and not on every new state in the house. */
function dateHelpers({ states, entities = states }: HomeAssistant): string[] {
    const known = dated.get(entities);
    const ids =
        known ??
        Object.values(states).flatMap((entity) =>
            entity?.entity_id.startsWith("input_datetime.") && entity.attributes.has_date === true ? [entity.entity_id] : [],
        );
    dated.set(entities, ids);
    return ids;
}

function schemaOf(hass: HomeAssistant, config: TripsCardConfig, text: (key: string) => string): Record<string, unknown>[] {
    const custom = iconModeOf(config) === "custom";
    const controls = offeredOf(hass, config);
    return [
        { name: "title", selector: { text: {} } },
        dropdown("icon_mode", ICON_MODES, text),
        ...(custom ? [{ name: "icon", selector: { icon: {} } }] : []),
        ...(custom && !config.icon ? [] : [{ name: "icon_color", selector: { boolean: {} } }]),
        { name: "device", selector: { device: { filter: { integration: "stellantis_vehicles" } } } },
        { name: "show_picture", selector: { boolean: {} } },
        ...["line_days", "bar_days"].map((name) => ({
            name,
            selector: { number: { min: 1, max: MOST_DAYS, step: 1, mode: "box", unit_of_measurement: text("editor.days") } },
        })),
        { name: "service_entity", selector: { entity: { include_entities: dateHelpers(hass) } } },
        ...(controls.length ? [shownField(controls, (control) => text(`editor.control_${control}`))] : []),
        dropdown("default_tab", TABS, text),
    ];
}

/** The form's values as the card's configuration, with the defaults and what is empty left out. */
export function configFromForm(value: Record<string, unknown>, before: TripsCardConfig, offered: Control[]): TripsCardConfig {
    const { shown, ...rest } = value;
    const config = rest as TripsCardConfig;
    if (Array.isArray(shown)) {
        config.hide_controls = hiddenOf(CONTROLS, offered, shown as string[], before.hide_controls) as Control[];
    }
    // A custom icon left empty is no icon, so the mode is kept whenever it is custom.
    if (config.icon_mode === "auto") {
        delete config.icon;
    }
    for (const [key, entry] of Object.entries(config)) {
        if (entry == null || entry === "" || entry === DEFAULTS[key] || (Array.isArray(entry) && !entry.length)) {
            delete config[key];
        }
    }
    return config;
}

@customElement("stellantis-trips-card-editor")
class StellantisTripsCardEditor extends LitElement {
    @property({ attribute: false }) public hass?: HomeAssistant;
    @state() private config: TripsCardConfig = { type: "custom:stellantis-trips-card" };
    private readonly typing = new Typing(this, () => this.send());

    public setConfig(config: TripsCardConfig): void {
        this.config = { ...config };
    }

    protected render(): TemplateResult | typeof nothing {
        const { hass, config } = this;
        if (!hass) {
            return nothing;
        }
        const text = (key: string) => this.text(key);
        const set = Object.fromEntries(Object.entries(config).filter(([, value]) => value != null));
        const data = {
            ...DEFAULTS,
            ...set,
            icon_mode: iconModeOf(config),
            device: config.device || carDevices(hass)[0],
            shown: shownOf(offeredOf(hass, config), config.hide_controls),
        };
        return html`<ha-form
            .hass=${hass}
            .data=${data}
            .schema=${schemaOf(hass, config, text)}
            .computeLabel=${({ name }: { name: string }) => text(`editor.${name}`)}
            .computeHelper=${({ name }: { name: string }) => helperOf(text, name, text("editor.default_title"))}
            @value-changed=${this.changed}
        ></ha-form>`;
    }

    private changed(event: CustomEvent<{ value: Record<string, unknown> }>): void {
        event.stopPropagation();
        const value = { ...event.detail.value };
        // The first car is the default, and naming it is only for a home with several.
        if (!this.config.device && value.device === carDevices(this.hass!)[0]) {
            delete value.device;
        }
        const before = this.config;
        this.config = configFromForm(value, before, offeredOf(this.hass!, before));
        this.typing.changed(typedOnly(this.config, before, ["title", "line_days", "bar_days"]));
    }

    private send(): void {
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this.config }, bubbles: true, composed: true }));
    }

    private text(key: string): string {
        return translate(this.hass?.locale?.language ?? this.hass?.language ?? browserLanguage(), key);
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "stellantis-trips-card-editor": StellantisTripsCardEditor;
    }
}
