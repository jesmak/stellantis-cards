/** The car's trips, cut from its odometer. The integration's own last trip stays unknown on some cars, so it only refines them. */
import type { CarHistory, Level, LoggedTrip } from "./history";

/** A stop longer than this ends a trip. A car in a queue still moves a tenth of a kilometre in five minutes. */
const STOP_MS = 310_000;
/** A move shorter than this isn't a trip, such as out of a garage. */
const LEAST_KM = 0.5;
/** The values of one reading are written one after another, so those this close belong together. */
const SAME_READING_MS = 5000;
/** The car's place is known a while after it has stopped. */
const PLACE_MS = 600_000;
/** Nothing tells when the car set off, so the way to the first reading is taken at 60 km/h, and as a minute at least. */
const FIRST_MS_PER_KM = 60_000;

/** The way between two readings of the odometer. */
export interface Leg {
    from: number;
    to: number;
    km: number;
    /** Undefined for a car that doesn't tell. */
    litres?: number;
    /** The battery's level at its end, in per cent. */
    battery?: number;
}

export interface Trip {
    start: number;
    end: number;
    startKm: number;
    km: number;
    litres?: number;
    kwh?: number;
    /** The car's own top speed, km/h. Without it the legs give an estimate. */
    topSpeed?: number;
    batteryStart?: number;
    batteryEnd?: number;
    temperature?: number;
    from?: string;
    to?: string;
    legs: Leg[];
}

function latest<T extends { at: number }>(list: T[], at: number): T | undefined {
    let found: T | undefined;
    for (const entry of list) {
        if (entry.at > at) {
            break;
        }
        found = entry;
    }
    return found;
}

/** The value in force at a moment, or nothing when the history starts later. */
const valueAt = (list: Level[], at: number) => latest(list, at)?.value;

interface Step {
    at: number;
    time: number;
    km: number;
}

/** The odometer's readings with those that went nowhere, or back, left out. */
function stepsOf(history: CarHistory): Step[] {
    const steps: Step[] = [];
    for (const { at, time, value } of history.odometer) {
        const last = steps.at(-1);
        if (!last || value > last.km) {
            // A car's clock that stands still or jumps back would give a leg no length.
            steps.push({ at, time: last && time <= last.time ? Math.max(at, last.time + 1000) : time, km: value });
        }
    }
    return steps;
}

/**
 * The trips, oldest first. `interval` is how often the integration asks the car, in seconds, as a stop can't be told from
 * a slower one.
 */
export function cutTrips(history: CarHistory, interval = 60): Trip[] {
    const steps = stepsOf(history);
    const stop = Math.max(STOP_MS, interval * 3000);
    const groups: Step[][] = [];
    for (let i = 1; i < steps.length; i++) {
        const waited = steps[i].time - steps[i - 1].time;
        if (waited > stop || !groups.length) {
            groups.push([steps[i - 1]]);
        }
        groups.at(-1)!.push(steps[i]);
    }
    return groups
        .map((group, i) => tripOf(group, groups[i + 1]?.[1].at ?? Infinity, history))
        .filter((trip) => trip.km >= LEAST_KM)
        .map((trip, i, trips) => refine(trip, history.logged, trips[i + 1]?.start ?? Infinity));
}

function tripOf(steps: Step[], next: number, history: CarHistory): Trip {
    const [before, first] = steps;
    const last = steps.at(-1)!;
    const setOff = FIRST_MS_PER_KM * Math.max(first.km - before.km, 1);
    const start = Math.max(before.time, first.time - setOff);
    // The car stood still from the step before to this one, so what it had at any moment between is what it left with.
    const left = Math.max(before.at, first.at - setOff);
    const fuelAt = (at: number) => valueAt(history.fuel, at + SAME_READING_MS);
    const batteryAt = (at: number) => valueAt(history.battery, at + SAME_READING_MS);
    let fuel = fuelAt(before.at);
    const legs = steps.slice(1).map((step, i): Leg => {
        const used = fuelAt(step.at);
        const leg = {
            from: i ? steps[i].time : start,
            to: step.time,
            km: step.km - steps[i].km,
            litres: used === undefined || fuel === undefined ? undefined : Math.max(used - fuel, 0),
            battery: batteryAt(step.at),
        };
        fuel = used;
        return leg;
    });
    // The fuel's last reading can come after the odometer's.
    const begun = fuelAt(before.at);
    const ended = fuelAt(Math.min(last.at + STOP_MS, next - 2 * SAME_READING_MS));
    return {
        start,
        end: last.time,
        startKm: before.km,
        km: last.km - before.km,
        litres: begun === undefined || ended === undefined ? undefined : Math.max(ended - begun, 0),
        batteryStart: batteryAt(left) ?? legs.find((leg) => leg.battery !== undefined)?.battery,
        batteryEnd: batteryAt(last.at),
        temperature: valueAt(history.temperature, last.at),
        from: latest(history.places, first.at)?.name,
        to: latest(history.places, Math.min(last.at + PLACE_MS, next))?.name,
        legs,
    };
}

/**
 * What the integration logged of the same trip is exact, where the readings are a minute apart. Its duration runs on to when
 * the car was switched off, after the odometer's last reading.
 */
function refine(trip: Trip, logged: LoggedTrip[], next: number): Trip {
    const own = logged.find(({ startKm, km }) => Math.abs(startKm - trip.startKm) < 0.3 && Math.abs(km - trip.km) < 0.5);
    if (!own) {
        return trip;
    }
    return {
        ...trip,
        km: own.km,
        end: own.minutes ? Math.min(Math.max(trip.start + own.minutes * 60_000, trip.end), next) : trip.end,
        litres: own.litres ?? trip.litres,
        kwh: own.kwh,
        topSpeed: own.topSpeed,
    };
}

export const speedOf = (leg: Leg): number => (leg.km / (leg.to - leg.from)) * 3_600_000;

/** A leg's or a trip's litres per 100 km. */
export const useOf = ({ km, litres }: { km: number; litres?: number }): number | undefined =>
    litres === undefined || km <= 0 ? undefined : (litres / km) * 100;

/** How far a trip went without burning any fuel. */
export const freeKm = (trip: Trip): number => trip.legs.reduce((sum, leg) => (leg.litres === 0 ? sum + leg.km : sum), 0);
