/** The parts drawn from the car's trips and days: the tiles and the three tabs. */
import { type TemplateResult, html, nothing, svg } from "lit";
import { repeat } from "lit/directives/repeat.js";

import type { Powertrain } from "./car";
import { DRIVEN_KM, type Day, type Month, drivenDays, monthsOf, nextRound, recordsOf } from "./days";
import {
    PLAIN,
    type FourthTile,
    type Sum,
    type UseScale,
    byDay,
    freeOf,
    kwhOf,
    lastDates,
    lastFilled,
    stepOf,
    total,
    useColor,
} from "./figures";
import { type Format, type Parts, capital } from "./format";
import type { CarHistory, Reading } from "./history";
import { nothingToShow } from "./look";
import { tipText } from "./tips";
import { type Trip, freeKm, speedOf, useOf } from "./trips";
import { fromKm } from "./units";

const DAY_MS = 86_400_000;
const EARTH_KM = 40_075;
/** A climb of the tank or the battery by this many per cent is a filling. */
const FILLING_POINTS = 8;
/** An estimated speed is told in steps of this, as the odometer moves in tenths of a kilometre. */
const SPEED_STEP = 5;
/** A consumption under this shows as 0.0 l/100 km. */
const NO_USE = 0.05;

export interface View {
    text(key: string, values?: Record<string, string | number>): string;
    format: Format;
    powertrain: Powertrain;
    scale?: UseScale;
    /** The battery's kilowatt-hours, on a car that tells them. */
    capacity?: number;
    temperatureUnit: string;
    now: number;
    /** Today where Home Assistant is, as the statistics' days are. */
    today: string;
    /** How many days the tiles' lines are of, and their bars. */
    lineDays: number;
    barDays: number;
    /** Until the first answer there is nothing to say of what is missing. */
    waiting: boolean;
}

export interface CarData {
    history: CarHistory;
    trips: Trip[];
    days: Day[];
}

const small = (unit: string | undefined, classes = "") => (unit ? html` <small class=${classes}>${unit}</small>` : nothing);

/** How the fuel of a stretch reads: driven on electricity, or its consumption. */
function useText(view: View, km: number, litres: number | undefined): string | undefined {
    if (litres === undefined || !view.scale) {
        return undefined;
    }
    return view.scale.free && (litres / km) * 100 < NO_USE ? view.text("electric.driven") : view.format.use(litres, km);
}

/** A day's distance, or what it is of when it may be of many days. */
const dayText = ({ format, text }: View, { km, afterGap }: { km: number; afterGap?: boolean }, digits = 0): string =>
    afterGap ? text("distance.after_gap", { distance: format.distance(km, digits) }) : format.distance(km, digits);

/** In the middle of a chart that has nothing to draw. */
const noData = (view: View, icon: string, beside = false) =>
    view.waiting ? nothing : nothingToShow(icon, capital(view.text("common.no_data")), { middle: true, beside });

// ---- The tiles ----

/** A part of a tile's second line. A `wide` one is left out where the tile is narrow. */
interface Piece {
    text: string;
    wide?: boolean;
}

interface Tile {
    key: string;
    name: string;
    value?: Parts;
    /** Where the tile is narrow, the unit is in place of the text under the figure. */
    unitBelow?: boolean;
    /** The unit is too long to stand beside the figure at any width. */
    longUnit?: boolean;
    sub: Piece[];
    /** The line begins with the colour of the chart it is about. */
    dot?: boolean;
    entity?: string;
    chart: TemplateResult;
}

/** What the car says now, for the tiles' figures. */
export interface Now {
    odometer?: number;
    range?: number;
    fuelRange?: number;
    tank?: number;
    battery?: number;
    /** The battery's kilowatt-hours left. */
    left?: number;
    entity(key: string): string | undefined;
}

/** At the quarters of a tile's chart. */
const QUARTERS = [0.25, 0.5, 0.75, 1].map((at) => html`<div class="line" style="--at:${at}"></div>`);
/** A curve's points to be pointed at. */
const SLOTS = 112;
/** A curve has at most this many midnights drawn, as a tile is narrow. */
const MOST_NIGHTS = 5;

/** The tile's days of a value as a line with its ground, over the midnights. */
function curve(view: View, all: Reading[], colour: string, tell: (value: number) => string, greatest?: number): TemplateResult {
    const { format, lineDays: days } = view;
    const from = view.now - days * DAY_MS;
    // The last value before the days is the one they start from.
    const list = all.filter((_, i) => i === all.length - 1 || all[i + 1].at > from);
    const top = greatest ?? Math.max(...list.map(({ value }) => value), 1);
    const share = (at: number) => Math.max(at - from, 0) / (view.now - from);
    const x = (at: number) => (share(at) * 1000).toFixed(1);
    const y = (value: number) => (100 - Math.min(value / top, 1) * 100).toFixed(1);
    const [first, ...rest] = list;
    const line = first ? `M${x(first.at)} ${y(first.value)}${rest.map((entry) => `H${x(entry.at)}V${y(entry.value)}`).join("")}H1000` : "";
    const step = Math.ceil(days / MOST_NIGHTS);
    const nights = lastDates(view.today, days)
        .filter((_, i) => (days - 1 - i) % step === 0)
        .map((date) => format.midnight(date))
        .filter((at) => at > from);
    let i = 0;
    const points = Array.from({ length: SLOTS }, (_, slot) => {
        const at = from + ((slot + 0.5) / SLOTS) * (view.now - from);
        while (i + 1 < list.length && list[i + 1].at <= at) {
            i++;
        }
        const known = list[i] && list[i].at <= at ? tell(list[i].value) : view.text("common.no_data");
        return html`<i data-tip=${tipText(format.moment(at), known)}></i>`;
    });
    const lines = html`${QUARTERS}${nights.map((at) => html`<div class="night" style="left:${(share(at) * 100).toFixed(1)}%"></div>`)}`;
    return html`${first || view.waiting ? lines : nothing}
        <svg viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
            ${
                first
                    ? svg`<path d="${line}V100H${x(first.at)}Z" fill=${colour} opacity="0.2"></path>
                      <path d=${line} fill="none" stroke=${colour} stroke-width="1.5" stroke-linejoin="round" vector-effect="non-scaling-stroke"></path>`
                    : nothing
            }
        </svg>
        <div class="slots">${points}</div>
        ${first ? nothing : noData(view, "mdi:chart-line", true)}`;
}

interface Bar {
    date: string;
    value?: number;
    colour: string;
    tip: (string | undefined)[];
}

/** The tile's days as bars. They are `known` when there would be a bar for a day that had something. */
function miniBars(view: View, bars: Bar[], greatest: number, known: boolean): TemplateResult {
    return html`${known || view.waiting ? QUARTERS : nothing}
        <div class="mini-bars">
            ${bars.map(
                ({ date, value, colour, tip }) =>
                    html`<div data-tip=${tipText(view.format.weekday(date), ...tip)}>
                        <i style="height:${value ? Math.max((value / Math.max(greatest, 0.001)) * 100, 4) : 0}%;background:${colour}"></i>
                    </div>`,
            )}
        </div>
        ${known ? nothing : noData(view, "mdi:chart-bar", true)}`;
}

/** The last tile, by what the car's data allows. */
function fourth(view: View, data: CarData, now: Now, kind: FourthTile): Tile {
    const { format, text } = view;
    const dates = lastDates(view.today, view.barDays);
    const days = new Map(data.days.map((day) => [day.date, day]));
    const read = data.history.odometer.length > 0;
    const oldest = data.history.odometer[0]?.at ?? view.now;
    const told = (count: number) =>
        count === 1 ? text("tile.day") : count === 14 ? text("tile.weeks") : text("tile.days", { days: count });
    // The trips may go back a shorter time than asked for.
    const span = told(Math.min(view.barDays, Math.floor((view.now - oldest) / DAY_MS) + 1));
    const colour = "var(--success-color, #43a047)";
    // A day without a row and without trips wasn't driven only if the history reaches it.
    const idle = (date: string) => {
        const km = days.get(date)?.km ?? (read && format.midnight(date) >= oldest ? 0 : undefined);
        return text(km !== undefined && km < DRIVEN_KM ? "common.not_driven" : "common.no_data");
    };
    const fromTrips = (sums: Map<string, Sum>, value: (sum: Sum) => number, tell: (sum: Sum) => (string | undefined)[], paint = colour) =>
        dates.map((date): Bar => {
            const sum = sums.get(date);
            return { date, value: sum && value(sum), colour: paint, tip: sum ? tell(sum) : [idle(date)] };
        });
    if (kind === "free") {
        const sums = byDay(data.trips, freeOf, (at) => format.homeDateAt(at));
        const all = total(sums, dates);
        return {
            key: "free",
            name: text("electric.name"),
            value: all.km ? [format.number((all.amount / all.km) * 100), "%"] : undefined,
            sub: read ? [{ text: format.distance(all.amount) }, { text: `, ${span}`, wide: true }] : [],
            entity: now.entity("sensor.fuel_consumption_total"),
            chart: miniBars(
                view,
                fromTrips(
                    sums,
                    ({ amount, km }) => amount / km,
                    ({ amount, km }) => [
                        `${format.number((amount / km) * 100)} %`,
                        `${format.distanceParts(amount, 1)[0]} / ${format.distance(km, 1)}`,
                    ],
                ),
                1,
                read,
            ),
        };
    }
    if (kind === "use") {
        const list = dates.map((date) => days.get(date));
        const known = list.filter((day) => day?.litres !== undefined);
        const [km, litres] = [known.reduce((sum, day) => sum + day!.km, 0), known.reduce((sum, day) => sum + day!.litres!, 0)];
        const uses = known.map((day) => useOf(day!) ?? 0);
        return {
            key: "use",
            name: text("tile.use"),
            value: format.useParts(litres, km),
            unitBelow: true,
            sub: known.length ? [{ text: `${format.volume(litres, 0)}, ${told(view.barDays)}` }] : [],
            entity: now.entity("sensor.fuel_consumption_total"),
            chart: miniBars(
                view,
                dates.map((date, i): Bar => {
                    const day = list[i];
                    const use = day && useOf(day);
                    return {
                        date,
                        value: use,
                        colour: useColor(view.scale, use),
                        tip: day?.km ? [useText(view, day.km, day.litres), dayText(view, day, 1)] : [idle(date)],
                    };
                }),
                Math.max(...uses),
                known.length > 0,
            ),
        };
    }
    if (kind === "energy") {
        const sums = byDay(
            data.trips,
            (trip) => kwhOf(trip, view.capacity),
            (at) => format.homeDateAt(at),
        );
        const all = total(sums, dates);
        const bars = fromTrips(
            sums,
            ({ amount, km }) => amount / km,
            ({ amount, km }) => [format.energyUseParts(amount, km).join(" "), format.distance(km, 1)],
        );
        return {
            key: "energy",
            name: text("tile.use"),
            value: all.km ? format.energyUseParts(all.amount, all.km) : undefined,
            unitBelow: true,
            longUnit: true,
            sub: [],
            entity: now.entity("sensor.battery"),
            chart: miniBars(view, bars, Math.max(...bars.map((bar) => bar.value ?? 0)), read),
        };
    }
    if (kind === "battery") {
        return batteryTile(view, data, now);
    }
    const sums = byDay(
        data.trips,
        () => 0,
        (at) => format.homeDateAt(at),
    );
    const bars = fromTrips(
        sums,
        ({ trips }) => trips,
        ({ trips, km }) => [text(trips === 1 ? "tile.trip" : "tile.trips_count", { count: trips }), format.distance(km, 1)],
        PLAIN,
    );
    return {
        key: "trips",
        name: text("tabs.trips"),
        value: read ? [format.number(total(sums, dates).trips), ""] : undefined,
        sub: read ? [{ text: span }] : [],
        entity: now.entity("sensor.last_trip"),
        chart: miniBars(view, bars, Math.max(...bars.map((bar) => bar.value ?? 0)), read),
    };
}

function batteryTile(view: View, data: CarData, now: Now): Tile {
    const { format, text, capacity } = view;
    const levels = data.history.battery.flatMap(({ at, value }) => (value === undefined ? [] : [{ at, value }]));
    const charged = lastFilled(levels, FILLING_POINTS);
    const left = now.left ?? (capacity && now.battery !== undefined ? (capacity * now.battery) / 100 : undefined);
    return {
        key: "battery",
        name: text("tile.battery"),
        value: now.battery === undefined ? undefined : [format.number(now.battery), "%"],
        sub:
            left !== undefined && capacity
                ? [{ text: format.number(left, 1) }, { text: ` / ${format.number(capacity)}`, wide: true }, { text: " kWh" }]
                : charged === undefined
                  ? []
                  : [{ text: text("tile.charged", { date: format.dayOf(charged) }) }],
        entity: now.entity("sensor.battery"),
        chart: curve(view, levels, "var(--primary-color)", (value) => `${format.number(value)} %`, 100),
    };
}

const sumOf = (a: number | undefined, b: number | undefined) => (a === undefined || b === undefined ? undefined : a + b);

function tilesOf(view: View, data: CarData, now: Now, kind: FourthTile): Tile[] {
    const { format, text, powertrain } = view;
    const { history, days } = data;
    const plugin = powertrain === "plugin";
    const electric = powertrain === "electric";
    // A plug-in hybrid goes as far as both take it, so its range isn't known when either is missing.
    const range = electric ? now.range : plugin ? sumOf(now.range, now.fuelRange) : now.fuelRange;
    const ranges = powertrain === "fuel" ? history.fuelRange : history.range;
    const level = electric ? now.battery : now.tank;
    const reach = electric ? now.range : now.fuelRange;
    const full = level && reach && level >= 10 ? Math.round(((reach / level) * 100) / 10) * 10 : undefined;
    const filled = lastFilled(history.tank, FILLING_POINTS);
    const dates = lastDates(view.today, view.barDays);
    const byDate = new Map(days.map((day) => [day.date, day]));
    const driven = dates.map((date) => byDate.get(date));
    // No kilometres today is told only by a card that has read both the days and today's trips.
    const today = byDate.get(view.today)?.km ?? (days.length && history.odometer.length ? 0 : undefined);
    const rangeTile: Tile = {
        key: "range",
        name: text("tile.range"),
        value: range === undefined ? undefined : format.distanceParts(range),
        sub: plugin
            ? now.range === undefined
                ? []
                : [{ text: text("tile.electric_range", { distance: format.distance(now.range) }) }]
            : full === undefined
              ? []
              : [{ text: text("tile.full_range", { distance: format.distance(full) }) }],
        dot: plugin && now.range !== undefined,
        entity: now.entity(powertrain === "fuel" ? "sensor.fuel_autonomy" : "sensor.autonomy"),
        chart: curve(view, ranges, "var(--success-color, #43a047)", (value) =>
            plugin ? text("tile.electric_range", { distance: format.distance(value) }) : format.distance(value),
        ),
    };
    const tank: Tile = {
        key: "tank",
        name: text("fuel.tank"),
        value: now.tank === undefined ? undefined : [format.number(now.tank), "%"],
        sub: plugin
            ? now.fuelRange === undefined
                ? []
                : [{ text: `${text("fuel.range")} `, wide: true }, { text: format.distance(now.fuelRange) }]
            : filled === undefined
              ? []
              : [{ text: text("tile.filled", { date: format.dayOf(filled) }) }],
        entity: now.entity("sensor.fuel"),
        chart: curve(view, history.tank, "var(--primary-color)", (value) => `${format.number(value)} %`, 100),
    };
    const odometer: Tile = {
        key: "odometer",
        name: text("tile.odometer"),
        value: now.odometer === undefined ? undefined : format.distanceParts(now.odometer),
        sub: today === undefined ? [] : [{ text: text("tile.today", { distance: format.distance(today) }) }],
        entity: now.entity("sensor.mileage"),
        chart: miniBars(
            view,
            dates.map((date, i) => {
                const day = driven[i];
                const tip = day === undefined ? text("common.no_data") : day.km ? dayText(view, day, 1) : text("common.not_driven");
                return { date, value: day?.km, colour: PLAIN, tip: [tip] };
            }),
            Math.max(...driven.map((day) => day?.km ?? 0)),
            driven.some((day) => day),
        ),
    };
    return [rangeTile, electric ? batteryTile(view, data, now) : tank, odometer, fourth(view, data, now, kind)];
}

export function tilesView(view: View, data: CarData, now: Now, kind: FourthTile, open: (entity: string) => void): TemplateResult {
    return html`<div class="tiles">
        ${tilesOf(view, data, now, kind).map(({ key, name, value, unitBelow, longUnit, sub, dot, entity, chart }) => {
            // The texts are under the cover, so what a narrow tile leaves out of them is the cover's tooltip.
            const whole = [[name, value?.join(" ").trim() ?? "–"].join(" "), sub.map((piece) => piece.text).join("")]
                .filter(Boolean)
                .join(", ");
            const line = sub.map((piece) => (piece.wide ? html`<span class="wide">${piece.text}</span>` : piece.text));
            return html`<div class="tile charted ${unitBelow ? "unit-below" : ""} ${longUnit ? "long-unit" : ""}" data-tile=${key}>
                ${
                    entity
                        ? html`<button
                              class="cover"
                              type="button"
                              title=${whole}
                              aria-label=${whole}
                              @click=${() => open(entity)}
                          ></button>`
                        : html`<span class="cover" title=${whole}></span>`
                }
                <div class="tile-text">
                    <span class="name">${name}</span>
                    <span class="value">${value ? html`${value[0]}${small(value[1], "unit")}` : "–"}</span>
                    <span class="sub"
                        >${dot ? html`<em class="wide"></em>` : nothing}${
                            unitBelow ? html`<span class="wide">${line}</span><span class="slim">${value?.[1]}</span>` : line
                        }</span
                    >
                </div>
                <div class="look-plot mini look-points" tabindex="0" role="group" aria-label=${name}>${chart}</div>
            </div>`;
        })}
    </div>`;
}

// ---- Trips ----

export interface TripList {
    /** Until the first answer there is nothing to say of the trips. */
    loaded: boolean;
    trips: Trip[];
    /** The trip the car is on, or when it set off, when it is known to be driving. */
    driving?: { since?: number; km?: number };
    /** The trip whose profile is open, and those whose profile has been drawn, by their start. */
    open?: number;
    drawn: ReadonlySet<number>;
    toggle(start: number): void;
}

const placeName = (view: View, place: string | undefined) =>
    place === undefined ? "–" : place === "home" || place === "not_home" ? view.text(`common.${place}`) : place;

export { placeName };

function strip(view: View, trip: Trip): TemplateResult | typeof nothing {
    if (!view.scale) {
        return nothing;
    }
    let from = 0;
    const whole = trip.legs.reduce((sum, leg) => sum + leg.km, 0);
    const stops = trip.legs.map((leg) => {
        const to = from + (leg.km / whole) * 100;
        const stop = `${useColor(view.scale, useOf(leg))} ${from.toFixed(1)}% ${to.toFixed(1)}%`;
        from = to;
        return stop;
    });
    return html`<span class="strip" style="background:linear-gradient(90deg,${stops.join(",")})"></span>`;
}

function profile(view: View, trip: Trip): TemplateResult {
    const { format, text, scale } = view;
    const speeds = trip.legs.map(speedOf);
    const fastest = Math.max(...speeds);
    const miles = format.distanceUnit === "mi";
    const lines = miles ? [30, 60] : [50, 100];
    const inUnit = (kmh: number) => fromKm(kmh, format.distanceUnit);
    const top = Math.max(lines[1] * 1.25, inUnit(fastest) * 1.08);
    const kwh = kwhOf(trip, view.capacity);
    const { batteryStart, batteryEnd } = trip;
    const battery = view.powertrain !== "fuel" && batteryStart !== undefined && batteryEnd !== undefined && batteryStart !== batteryEnd;
    const fact = (icon: string, content: unknown) => html`<span><ha-icon icon=${icon}></ha-icon>${content}</span>`;
    const fuel = trip.litres;
    return html`<div class="profile">
        <div class="look-plot speeds look-points" tabindex="0" role="group" aria-label=${text("trip.speed")}>
            ${trip.legs.map(
                (leg, i) =>
                    html`<div
                        class="speed"
                        data-tip=${tipText(
                            text("trip.about", { speed: format.speed(speeds[i], SPEED_STEP) }),
                            useText(view, leg.km, leg.litres),
                            view.powertrain !== "fuel" && leg.battery !== undefined
                                ? text("trip.battery", { level: format.number(leg.battery) })
                                : "",
                        )}
                        style="flex-grow:${((leg.to - leg.from) / 1000).toFixed(0)};height:${((inUnit(speeds[i]) / top) * 100).toFixed(1)}%;background:${useColor(scale, useOf(leg))}"
                    ></div>`,
            )}
            ${lines.map(
                (value, i) =>
                    html`<div class="line" style="bottom:${(value / top) * 100}%"></div>
                        <span class="look-plate" style="bottom:calc(${(value / top) * 100}% - 7px)"
                            >${value}${i ? (miles ? " mph" : " km/h") : ""}</span
                        >`,
            )}
        </div>
        <div class="facts">
            ${
                scale?.free && fuel !== undefined
                    ? fact("mdi:leaf", text("electric.part", { distance: format.distance(freeKm(trip), 1) }))
                    : scale && fuel !== undefined
                      ? fact("mdi:gas-station", format.volume(fuel, 2))
                      : kwh !== undefined
                        ? fact("mdi:lightning-bolt", `${format.number(kwh, 1)} kWh`)
                        : nothing
            }
            ${
                battery
                    ? fact(
                          "mdi:battery-50",
                          html`${format.number(batteryStart)}<ha-icon class="arrow" icon="mdi:arrow-right"></ha-icon
                              >${format.number(batteryEnd)} %`,
                      )
                    : nothing
            }
            ${fact(
                "mdi:speedometer",
                trip.topSpeed
                    ? text("trip.top", { speed: format.speed(trip.topSpeed) })
                    : text("trip.top_about", { speed: format.speed(fastest, SPEED_STEP) }),
            )}
        </div>
    </div>`;
}

export function tripsView(view: View, list: TripList): TemplateResult {
    const { format, text, scale } = view;
    if (list.loaded && !list.trips.length && !list.driving) {
        return html`<div class="empty">${nothingToShow("mdi:map-marker-off-outline", text("trip.none"))}</div>`;
    }
    const today = format.dateAt(view.now);
    const yesterday = lastDates(today, 2)[0];
    const days = new Map<string, Trip[]>();
    if (list.driving) {
        days.set(today, []);
    }
    for (const trip of [...list.trips].reverse()) {
        const date = format.dateAt(trip.start);
        days.set(date, [...(days.get(date) ?? []), trip]);
    }
    const dayName = (date: string) =>
        date === today ? text("common.today") : date === yesterday ? text("common.yesterday") : format.weekday(date);
    const useOfAll = (trips: Trip[]) => {
        const km = trips.reduce((sum, trip) => sum + trip.km, 0);
        if (scale) {
            return trips.every((trip) => trip.litres !== undefined)
                ? useText(
                      view,
                      km,
                      trips.reduce((sum, trip) => sum + trip.litres!, 0),
                  )
                : undefined;
        }
        const kwh = trips.map((trip) => kwhOf(trip, view.capacity));
        return view.powertrain === "electric" && kwh.length && kwh.every((value) => value !== undefined)
            ? format
                  .energyUseParts(
                      kwh.reduce((sum, value) => sum + value!, 0),
                      km,
                  )
                  .join(" ")
            : undefined;
    };
    return html`<div class="look-scroll list">
        ${repeat(
            [...days],
            ([date]) => date,
            ([date, trips]) => {
                const km = trips.reduce((sum, trip) => sum + trip.km, 0);
                const whole = trips.length ? [format.distance(km, 1), useOfAll(trips)].filter(Boolean).join(" · ") : "";
                return html`<section class="day">
                    <div class="day-head">
                        <b>${capital(dayName(date))}</b>
                        ${whole ? html`<span title=${whole}>${whole}</span>` : nothing}
                    </div>
                    ${
                        date === today && list.driving
                            ? html`<div class="trip-row now">
                                  <ha-icon icon="mdi:car-speed-limiter"></ha-icon>
                                  <span
                                      >${
                                          list.driving.since === undefined
                                              ? text("state.driving")
                                              : text("state.driving_since", { time: format.clock(list.driving.since) })
                                      }</span
                                  >
                                  <span class="km">${list.driving.km ? format.distance(list.driving.km, 1) : nothing}</span>
                              </div>`
                            : nothing
                    }
                    ${repeat(
                        trips,
                        (trip) => trip.start,
                        (trip) => tripRow(view, trip, list, useOfAll([trip])),
                    )}
                </section>`;
            },
        )}
    </div>`;
}

function tripRow(view: View, trip: Trip, list: TripList, use: string | undefined): TemplateResult {
    const { format } = view;
    const open = list.open === trip.start;
    const [from, to] = [placeName(view, trip.from), placeName(view, trip.to)];
    return html`<div class="trip-row">
        <button class="trip" type="button" aria-expanded=${open} @click=${() => list.toggle(trip.start)}>
            <span class="route" title="${from} – ${to}"
                ><span>${from}</span><ha-icon icon="mdi:arrow-right"></ha-icon><span>${to}</span></span
            >
            <span class="km">${format.distance(trip.km, 1)}</span>
            <span class="times">${format.clock(trip.start)}–${format.clock(trip.end)}</span>
            <span class="use">${use ?? nothing}</span>
            ${strip(view, trip)}
        </button>
        <div class="fold ${open ? "open" : ""}">
            <div ?inert=${!open}>${list.drawn.has(trip.start) ? profile(view, trip) : nothing}</div>
        </div>
    </div>`;
}

// ---- Kilometres ----

const PERIODS = ["month", "months", "year"] as const;
export type Period = (typeof PERIODS)[number];

const threeTiles = (tiles: [string, Parts | undefined][]) =>
    html`<div class="tiles three">
        ${tiles.map(
            ([name, value]) =>
                html`<div class="tile middle">
                    <span class="name" title=${name}>${name}</span>
                    <span class="value" title=${value ? value.join(" ").trim() : nothing}
                        >${value ? html`${value[0]}${small(value[1])}` : "–"}</span
                    >
                </div>`,
        )}
    </div>`;

interface Stretch {
    label: string;
    axis: string;
    km?: number;
    litres?: number;
    afterGap?: boolean;
}

const sumKm = (list: { km?: number }[]) => list.reduce((sum, { km }) => sum + (km ?? 0), 0);

/** The litres and the kilometres they were for, of the days that tell both, or nothing when none does. */
function fuelOf(list: { km?: number; litres?: number }[]): { litres: number; km: number } | undefined {
    const known = list.filter(({ litres }) => litres !== undefined);
    return known.length ? { litres: known.reduce((sum, { litres }) => sum + litres!, 0), km: sumKm(known) } : undefined;
}

function bars(view: View, list: Stretch[], monthly: boolean): TemplateResult {
    const { format, text, scale } = view;
    const known = list.filter(({ km }) => km !== undefined);
    const driven = known.length ? format.distanceParts(sumKm(known)) : undefined;
    const most = Math.max(...known.map((entry) => entry.km!), 0);
    // What a day after a gap has may be from many days, so it is in the sum but says nothing of one day.
    const own = known.filter(({ afterGap }) => !afterGap);
    const fuel = fuelOf(known);
    const inUnit = fromKm(most, format.distanceUnit);
    const step = stepOf(inUnit);
    // With nothing driven there is nothing to have a scale of.
    const lines = most ? Array.from({ length: Math.floor(Math.max(inUnit, step) / step) }, (_, i) => (i + 1) * step) : [];
    const top = Math.max(inUnit, lines.at(-1) ?? 1);
    // Without any fuel there are no miles per gallon to give.
    const limit = (use: number) => format.useParts(use, 100)?.[0] ?? text("electric.driven");
    return html`${threeTiles(
            scale
                ? [
                      [text("distance.driven"), driven],
                      [text("fuel.used"), fuel && format.volumeParts(fuel.litres, monthly ? 0 : 1)],
                      [text("tile.use"), fuel && format.useParts(fuel.litres, fuel.km)],
                  ]
                : [
                      [text("distance.driven"), driven],
                      [
                          text(monthly ? "distance.per_month" : "distance.per_day"),
                          own.length ? format.distanceParts(sumKm(own) / own.length) : undefined,
                      ],
                      [
                          text(monthly ? "distance.top_month" : "record.longest_day"),
                          own.length ? format.distanceParts(Math.max(...own.map((entry) => entry.km!))) : undefined,
                      ],
                  ],
        )}
        <div class="chart">
            <div class="look-plot plot look-points" tabindex="0" role="group" aria-label=${text("tabs.distance")}>
                ${lines.map((value) => html`<div class="line" style="--at:${value / top}"></div>`)}
                ${list.map((entry) => {
                    const use = entry.km && entry.litres !== undefined ? useText(view, entry.km, entry.litres) : undefined;
                    const colour = entry.km ? useColor(scale, useOf({ km: entry.km, litres: entry.litres })) : PLAIN;
                    const amount = use && entry.litres ? `${format.volume(entry.litres)} · ${use}` : use;
                    return entry.km === undefined
                        ? html`<div class="bar"></div>`
                        : html`<div
                              class="bar"
                              data-tip=${tipText(
                                  entry.label,
                                  entry.km
                                      ? dayText(view, { km: entry.km, afterGap: entry.afterGap }, monthly ? 0 : 1)
                                      : text("common.not_driven"),
                                  amount,
                              )}
                          >
                              <i style="--at:${fromKm(entry.km, format.distanceUnit) / top};background:${colour}"></i>
                          </div>`;
                })}
                ${lines.map(
                    (value, i) =>
                        html`<span class="look-plate" style="--at:${value / top}"
                            >${format.number(value)}${i === lines.length - 1 ? ` ${format.distanceUnit}` : ""}</span
                        >`,
                )}
                ${
                    scale
                        ? html`<span class="look-plate look-legend"
                              >${limit(scale.low)}<i class="${scale.free ? "free" : ""}"></i>${limit(scale.high)}
                              ${format.useParts(1, 1)![1]}</span
                          >`
                        : nothing
                }
                ${known.length ? nothing : noData(view, "mdi:chart-bar")}
            </div>
            <div class="axis">${list.map(({ axis }) => html`<span>${axis}</span>`)}</div>
        </div>`;
}

const daysIn = (month: string) => new Date(Date.UTC(Number(month.slice(0, 4)), Number(month.slice(5, 7)), 0)).getUTCDate();
const two = (value: number) => String(value).padStart(2, "0");

function monthBars(view: View, days: Day[]): TemplateResult {
    const month = view.today.slice(0, 7);
    const byDate = new Map(days.map((day) => [day.date, day]));
    const count = daysIn(month);
    return bars(
        view,
        Array.from({ length: count }, (_, i): Stretch => {
            const date = `${month}-${two(i + 1)}`;
            const day = byDate.get(date);
            const label = i === 0 || (i + 1) % 5 === 0;
            // A day without a row before today is one Home Assistant has nothing of.
            return {
                label: view.format.weekday(date),
                axis: label ? String(i + 1) : "",
                km: day?.km,
                litres: day?.litres,
                afterGap: day?.afterGap,
            };
        }),
        false,
    );
}

function yearBars(view: View, days: Day[]): TemplateResult {
    const known = new Map(monthsOf(days).map((month) => [month.month, month]));
    const [year, last] = view.today.split("-").map(Number);
    return bars(
        view,
        Array.from({ length: 12 }, (_, i): Stretch => {
            const at = new Date(Date.UTC(year, last - 12 + i, 1)).toISOString().slice(0, 7);
            const month: Month | undefined = known.get(at);
            return {
                label: capital(view.format.month(at, "year")),
                axis: view.format.month(at, "narrow").toUpperCase(),
                km: month?.km,
                litres: month?.litres,
            };
        }),
        true,
    );
}

/** The year with a square for each day. */
function yearSquares(view: View, days: Day[]): TemplateResult {
    const { format, text, scale } = view;
    const year = view.today.slice(0, 4);
    const own = days.filter((day) => day.date.startsWith(year));
    const byDate = new Map(own.map((day) => [day.date, day]));
    const driven = drivenDays(own);
    const free = driven.filter((day) => day.litres === 0).length;
    // A day whose fuel isn't known may have been either.
    const told = driven.filter((day) => day.litres !== undefined).length;
    const most = Math.max(...driven.map((day) => day.km), 1);
    const fuel = fuelOf(driven);
    // Without a single day known there is no telling that none was driven.
    const counted = (value: number, unit = ""): Parts | undefined => (own.length ? [format.number(value), unit] : undefined);
    const colour = (day: Day) =>
        scale
            ? useColor(scale, useOf(day))
            : `color-mix(in srgb, var(--primary-color) ${Math.round(22 + 78 * Math.min(day.km / (most * 0.6), 1))}%, transparent)`;
    const square = (date: string) => {
        const day = byDate.get(date);
        const heading = format.fullDate(date);
        if (date > view.today) {
            return html`<i class="off"></i>`;
        }
        if (!day) {
            return html`<i class="none" data-tip=${tipText(heading, text("common.no_data"))}></i>`;
        }
        if (day.km < DRIVEN_KM) {
            return html`<i data-tip=${tipText(heading, text("common.not_driven"))}></i>`;
        }
        const degrees = day.temperature === undefined ? undefined : `${format.number(day.temperature)} ${view.temperatureUnit}`;
        return html`<i
            data-tip=${tipText(heading, dayText(view, day), [useText(view, day.km, day.litres), degrees].filter(Boolean).join(" · "))}
            style="background:${colour(day)}"
        ></i>`;
    };
    return html`${threeTiles(
            scale?.free
                ? [
                      [text("electric.name"), counted(free, text("distance.days"))],
                      [text("distance.driven_days"), counted(driven.length)],
                      [text("distance.share"), told ? [format.number((free / told) * 100), "%"] : undefined],
                  ]
                : [
                      [text("distance.driven"), own.length ? format.distanceParts(sumKm(own)) : undefined],
                      [text("distance.driven_days"), counted(driven.length)],
                      scale
                          ? [text("tile.use"), fuel && format.useParts(fuel.litres, fuel.km)]
                          : [
                                text("distance.per_driven_day"),
                                driven.length ? format.distanceParts(sumKm(driven) / driven.length) : undefined,
                            ],
                  ],
        )}
        <div class="squares look-points" tabindex="0" role="group" aria-label=${text("distance.year")}>
            ${Array.from({ length: 12 }, (_, m) => {
                const month = `${year}-${two(m + 1)}`;
                const count = daysIn(month);
                return html`<div class="month">
                    <span>${format.month(month, "narrow").toUpperCase()}</span>
                    ${Array.from({ length: 31 }, (__, d) => (d < count ? square(`${month}-${two(d + 1)}`) : html`<i class="off"></i>`))}
                </div>`;
            })}
        </div>`;
}

export function distanceView(view: View, days: Day[], period: Period, pick: (period: Period) => void): TemplateResult {
    const name = (choice: Period) =>
        choice === "month" ? capital(view.format.month(view.today.slice(0, 7))) : view.text(`distance.${choice}`);
    return html`<div class="look-pills">
            ${PERIODS.map(
                (choice) =>
                    html`<button
                        class="look-pill ${choice === period ? "on" : ""}"
                        type="button"
                        aria-pressed=${choice === period}
                        @click=${() => pick(choice)}
                    >
                        ${name(choice)}
                    </button>`,
            )}
        </div>
        ${period === "month" ? monthBars(view, days) : period === "months" ? yearBars(view, days) : yearSquares(view, days)}`;
}

// ---- Records ----

const RADIUS = 43;

export function recordsView(view: View, days: Day[], odometer: number | undefined): TemplateResult {
    const { format, text, scale } = view;
    const records = recordsOf(days);
    const degrees = (day: Day) => `${format.number(day.temperature!)} ${view.temperatureUnit}`;
    const warm = days.some((day) => day.temperature !== undefined);
    type Record = [string, string | undefined, string | undefined];
    const day = (name: string, its: Day | undefined, value: (day: Day) => string): Record => [
        text(`record.${name}`),
        its && value(its),
        its && format.fullDate(its.date),
    ];
    const km = (its: Day) => format.distance(its.km);
    const month: Record = [
        text("record.top_month"),
        records.topMonth && format.distance(records.topMonth.km),
        records.topMonth && capital(format.month(records.topMonth.month, "year")),
    ];
    const streak = records.streak;
    const shown: Record[] = [
        day("longest_day", records.longestDay, km),
        ...(scale?.free
            ? [
                  day("longest_free", records.longestFree, km),
                  [
                      text("record.streak"),
                      streak && text(streak.days === 1 ? "record.day" : "record.days", { count: streak.days }),
                      streak && format.span(streak.from, streak.to),
                  ] as Record,
              ]
            : [month]),
        ...(warm ? [...(scale?.free ? [] : [day("warmest", records.warmest, degrees)]), day("coldest", records.coldest, degrees)] : []),
    ];
    return html`<div class="records ${shown.length > 2 ? "full" : ""}">
        ${odometer === undefined ? nothing : aroundTheWorld(view, days, odometer)}
        <div class="tiles">
            ${shown.map(
                ([name, value, when]) =>
                    html`<div class="tile middle">
                        <span class="name" title=${name}>${name}</span>
                        <span class="value" title=${value ?? nothing}>${value ?? "–"}</span>
                        <span class="sub" title=${when ?? nothing}>${when ?? nothing}</span>
                    </div>`,
            )}
        </div>
    </div>`;
}

function aroundTheWorld(view: View, days: Day[], odometer: number): TemplateResult {
    const { format, text } = view;
    const laps = odometer / EARTH_KM;
    const part = laps % 1;
    const angle = part * 2 * Math.PI - Math.PI / 2;
    const around = 2 * Math.PI * RADIUS;
    const perKm = fromKm(1, format.distanceUnit);
    const { target, left, at } = nextRound(odometer * perKm, days, perKm, view.now);
    const inUnit = (value: number) => `${format.number(value)} ${format.distanceUnit}`;
    const at100 = (side: number) => (((52 + RADIUS * side) / 104) * 100).toFixed(1);
    return html`<div class="world">
        <div class="globe">
            <svg viewBox="0 0 104 104" aria-hidden="true">
                <circle class="track" cx="52" cy="52" r=${RADIUS}></circle>
                <circle
                    class="lap"
                    cx="52"
                    cy="52"
                    r=${RADIUS}
                    stroke-dasharray="${(around * part).toFixed(1)} ${around.toFixed(1)}"
                    transform="rotate(-90 52 52)"
                ></circle>
            </svg>
            <ha-icon icon="mdi:earth"></ha-icon>
            <span class="at" style="left:${at100(Math.cos(angle))}%;top:${at100(Math.sin(angle))}%"
                ><ha-icon icon="mdi:car-side"></ha-icon
            ></span>
        </div>
        <div class="laps">
            <b>${text("record.laps", { laps: format.number(laps, 2) })}</b>
            <span>${text("record.next", { distance: inUnit(target) })}</span>
            <div class="meter"><i style="width:${100 - left / 100}%"></i></div>
            <span
                >${
                    at === undefined
                        ? text("record.left", { distance: inUnit(left) })
                        : text("record.left_until", { distance: inUnit(left), date: format.dayOf(at) })
                }</span
            >
        </div>
    </div>`;
}
