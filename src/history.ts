/** What the recorder has of the car, asked over the websocket and turned into kilometres and litres. */
import { type CarEntities, stateOf } from "./car";
import type { HomeAssistant } from "./hass";
import { toKm, toLitres } from "./units";

/** A state in the answer of `history/history_during_period`: its text, its attributes and when it was updated, in seconds. */
export interface HistoryRow {
    s: string;
    a?: Record<string, unknown>;
    lu: number;
}

export interface Reading {
    /** When Home Assistant read it. */
    at: number;
    value: number;
}

/** A reading of the odometer, which also has the car's own time. */
export interface OdometerReading extends Reading {
    time: number;
}

const ISO_TIME = /^\d{4}-\d\d-\d\dT\d\d:\d\d/;

/**
 * The car's own time for a value. The integration keeps it in an attribute named in the language Home Assistant had when the
 * value came, and one named in an earlier language stays beside it, so it is the newest attribute that is a time.
 */
export function carTime(attributes: Record<string, unknown> | undefined): number | undefined {
    const times = Object.values(attributes ?? {}).flatMap((value) =>
        typeof value === "string" && ISO_TIME.test(value) && !Number.isNaN(Date.parse(value)) ? [Date.parse(value)] : [],
    );
    return times.length ? Math.max(...times) : undefined;
}

export function readings(rows: HistoryRow[] | undefined, convert: (value: number) => number = (value) => value): Reading[] {
    return (rows ?? []).flatMap((row) =>
        row.s.trim() !== "" && Number.isFinite(Number(row.s)) ? [{ at: row.lu * 1000, value: convert(Number(row.s)) }] : [],
    );
}

export function odometerReadings(rows: HistoryRow[] | undefined, unit: unknown): OdometerReading[] {
    return (rows ?? []).flatMap((row) => {
        const [reading] = readings([row], (value) => toKm(value, unit));
        return reading ? [{ ...reading, time: carTime(row.a) ?? reading.at }] : [];
    });
}

/** What the integration says of the last trip. Its texts are in kilometres, litres and kilowatt-hours whatever the units are. */
export interface LoggedTrip {
    startKm: number;
    km: number;
    minutes?: number;
    litres?: number;
    kwh?: number;
    topSpeed?: number;
}

export function loggedTrips(rows: HistoryRow[] | undefined, unit: unknown): LoggedTrip[] {
    return (rows ?? []).flatMap((row) => {
        const amount = (key: string) => {
            const value = parseFloat(String(row.a?.[key] ?? ""));
            return Number.isFinite(value) ? value : undefined;
        };
        const [reading] = readings([row], (value) => toKm(value, unit));
        const startKm = amount("start_mileage");
        if (!reading || startKm === undefined) {
            return [];
        }
        const clock = /^(\d+):(\d\d):(\d\d)$/.exec(String(row.a?.duration ?? ""));
        return [
            {
                startKm,
                km: reading.value,
                minutes: clock ? Number(clock[1]) * 60 + Number(clock[2]) + Number(clock[3]) / 60 : undefined,
                litres: amount("fuel_consumption"),
                kwh: amount("electric_consumption"),
                topSpeed: amount("max_speed"),
            },
        ];
    });
}

/** Where the car was from a moment on: a zone's name, `home` or `not_home`. */
interface Place {
    at: number;
    name: string;
}

/**
 * A range of zero counts only once it has lasted this long. Seen on a plug-in hybrid: a single reading says zero now and
 * then with the battery charged, and the next one is right again.
 */
export const EMPTY_MS = 180_000;

/** The ranges without the zeros that didn't last, or haven't yet. */
export const settledRange = (range: Reading[], now: number): Reading[] =>
    range.filter(({ at, value }, i) => value !== 0 || (range[i + 1]?.at ?? now) - at >= EMPTY_MS);

/** The battery's level from a moment on. Without a value it isn't known. */
export interface Level {
    at: number;
    value?: number;
}

/**
 * The battery's level, corrected by the electric range. Seen on a plug-in hybrid: an empty battery reads as 67 % now and
 * then, and one just charged as 0 % until the car has moved, while the range is right both times.
 */
export const levelBy = (level: number | undefined, range: number | undefined): number | undefined =>
    range === 0 ? 0 : level === 0 && range !== undefined ? undefined : level;

/** The battery's levels with the range's changes among them, as either corrects what was known. */
export function batteryLevels(battery: Reading[], range: Reading[]): Level[] {
    const all = [...battery.map((entry) => ({ ...entry, battery: true })), ...range.map((entry) => ({ ...entry, battery: false }))];
    let level: number | undefined;
    let left: number | undefined;
    return all
        .sort((a, b) => a.at - b.at)
        .map((entry) => {
            if (entry.battery) {
                level = entry.value;
            } else {
                left = entry.value;
            }
            return { at: entry.at, value: levelBy(level, left) };
        });
}

export interface CarHistory {
    odometer: OdometerReading[];
    /** Litres used in the car's life. */
    fuel: Reading[];
    battery: Level[];
    /** How far the battery takes the car, and how far the tank does, in kilometres. */
    range: Reading[];
    fuelRange: Reading[];
    /** The tank's level, in per cent. */
    tank: Reading[];
    temperature: Reading[];
    places: Place[];
    logged: LoggedTrip[];
}

export async function readHistory(hass: HomeAssistant, car: CarEntities, from: number): Promise<CarHistory> {
    const ask = async (keys: string[], attributes: boolean) => {
        const ids = keys.flatMap((key) => (car[key] ? [car[key]] : []));
        if (!ids.length) {
            return {};
        }
        return hass.callWS!<Record<string, HistoryRow[] | undefined>>({
            type: "history/history_during_period",
            start_time: new Date(from).toISOString(),
            entity_ids: ids,
            no_attributes: !attributes,
            // Otherwise a second trip as long as the one before it is left out, as the state's text stays the same.
            significant_changes_only: !attributes,
        });
    };
    const [full, plain] = await Promise.all([
        ask(["sensor.mileage", "sensor.last_trip"], true),
        ask(
            [
                "sensor.fuel_consumption_total",
                "sensor.battery",
                "sensor.autonomy",
                "sensor.fuel_autonomy",
                "sensor.fuel",
                "sensor.temperature",
                "device_tracker.vehicle",
            ],
            false,
        ),
    ]);
    const unit = (key: string) => stateOf(hass, car, key)?.attributes.unit_of_measurement;
    const rows = (answer: Record<string, HistoryRow[] | undefined>, key: string) => answer[car[key] ?? ""];
    const distances = (key: string) => readings(rows(plain, key), (value) => toKm(value, unit(key)));
    const range = settledRange(distances("sensor.autonomy"), Date.now());
    return {
        odometer: odometerReadings(rows(full, "sensor.mileage"), unit("sensor.mileage")),
        logged: loggedTrips(rows(full, "sensor.last_trip"), unit("sensor.last_trip")),
        fuel: readings(rows(plain, "sensor.fuel_consumption_total"), (value) => toLitres(value, unit("sensor.fuel_consumption_total"))),
        battery: batteryLevels(readings(rows(plain, "sensor.battery")), range),
        range,
        fuelRange: distances("sensor.fuel_autonomy"),
        tank: readings(rows(plain, "sensor.fuel")),
        temperature: readings(rows(plain, "sensor.temperature")),
        places: (rows(plain, "device_tracker.vehicle") ?? [])
            .filter((row) => row.s !== "unavailable" && row.s !== "unknown")
            .map((row) => ({ at: row.lu * 1000, name: row.s })),
    };
}
