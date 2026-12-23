/** What the card draws from the car's trips and days: the colours of its consumption and the tiles' days. */
import type { CarEntities, Powertrain } from "./car";
import { type Day, drivenDays } from "./days";
import type { Reading } from "./history";
import { type Trip, freeKm, useOf } from "./trips";

const DAY_MS = 86_400_000;
/** A day shorter than this says little of what the car uses. */
const TELLING_KM = 5;
/** Days enough for a scale of the car's own. */
const TELLING_DAYS = 5;

/** The litres per 100 km drawn as the greenest and the reddest. */
export interface UseScale {
    low: number;
    high: number;
    /** The car can go without fuel, which has a green of its own. */
    free: boolean;
}

const share = (sorted: number[], part: number) => sorted[Math.min(Math.floor(sorted.length * part), sorted.length - 1)];

/**
 * The scale of the car's own days, so that one colour means the same everywhere on the card. A tenth of the days at each
 * end run off it, as one frosty trip of a few kilometres would otherwise turn the rest green.
 */
export function useScale(days: Day[], powertrain: Powertrain): UseScale | undefined {
    if (powertrain === "electric") {
        return undefined;
    }
    const free = powertrain === "plugin";
    const uses = drivenDays(days)
        .slice(-365)
        .filter((day) => day.litres !== undefined && day.km >= TELLING_KM)
        .map((day) => useOf(day)!)
        .sort((a, b) => a - b);
    if (!uses.length) {
        return undefined;
    }
    if (uses.length < TELLING_DAYS) {
        return free ? { low: 0, high: 8, free } : { low: 4, high: 10, free };
    }
    const low = free ? 0 : share(uses, 0.1);
    return { low, high: Math.max(share(uses, 0.9), low + 2), free };
}

export const PLAIN = "color-mix(in srgb, var(--primary-color) 75%, transparent)";
const GOOD = "var(--success-color, #43a047)";

export function useColor(scale: UseScale | undefined, use: number | undefined): string {
    if (!scale || use === undefined) {
        return PLAIN;
    }
    if (scale.free && use <= 0) {
        return GOOD;
    }
    const part = Math.min(Math.max((use - scale.low) / (scale.high - scale.low), 0), 1);
    // Little fuel is still told from none.
    const red = Math.round(scale.free ? 25 + 75 * part : 100 * part);
    return `color-mix(in srgb, var(--error-color, #db4437) ${red}%, ${GOOD})`;
}

/** The dates of the last days, oldest first, today last. */
export function lastDates(today: string, count: number): string[] {
    const end = Date.parse(`${today}T12:00:00Z`);
    return Array.from({ length: count }, (_, i) => new Date(end - (count - 1 - i) * DAY_MS).toISOString().slice(0, 10));
}

/** The kilowatt-hours a trip took: the integration's own, or what the battery's level fell by of its capacity. */
export function kwhOf(trip: Trip, capacity: number | undefined): number | undefined {
    if (trip.kwh !== undefined) {
        return trip.kwh;
    }
    const { batteryStart: start, batteryEnd: end } = trip;
    return capacity && start !== undefined && end !== undefined && start > end ? ((start - end) / 100) * capacity : undefined;
}

export interface Sum {
    km: number;
    /** Kilometres without fuel, litres or kilowatt-hours, by what was asked. */
    amount: number;
    trips: number;
}

/** The trips' sums by the day they started, of those the amount is known for. */
export function byDay(trips: Trip[], amount: (trip: Trip) => number | undefined, dateOf: (at: number) => string): Map<string, Sum> {
    const days = new Map<string, Sum>();
    for (const trip of trips) {
        const its = amount(trip);
        if (its !== undefined) {
            const date = dateOf(trip.start);
            const sum = days.get(date) ?? { km: 0, amount: 0, trips: 0 };
            days.set(date, { km: sum.km + trip.km, amount: sum.amount + its, trips: sum.trips + 1 });
        }
    }
    return days;
}

export const freeOf = (trip: Trip): number | undefined => (trip.litres === undefined ? undefined : freeKm(trip));

export function total(days: Map<string, Sum>, dates: string[]): Sum {
    return dates.reduce(
        (sum, date) => {
            const day = days.get(date);
            return day ? { km: sum.km + day.km, amount: sum.amount + day.amount, trips: sum.trips + day.trips } : sum;
        },
        { km: 0, amount: 0, trips: 0 },
    );
}

/** When the tank was last filled or the battery charged: the last climb of at least `points`, in steps close together. */
export function lastFilled(levels: Reading[], points: number): number | undefined {
    let found: number | undefined;
    let low = levels[0]?.value;
    for (const { at, value } of levels) {
        if (value - low >= points) {
            found = at;
        }
        // A climb goes on from where it is, so the end of a long charge is the moment told.
        low = value - low >= points ? value - points + 1 : Math.min(low, value);
    }
    return found;
}

/** A round step that leaves two to five lines under the greatest value. */
export function stepOf(greatest: number): number {
    const rough = Math.max(greatest, 1) / 4;
    const size = 10 ** Math.floor(Math.log10(rough));
    return [1, 2, 5, 10].map((times) => times * size).find((step) => greatest / step <= 5) ?? 10 * size;
}

export type FourthTile = "free" | "use" | "energy" | "battery" | "trips";

/** What the last tile tells: the best the car's data allows. */
export function fourthTile(car: CarEntities, powertrain: Powertrain, scale: UseScale | undefined, energy: boolean): FourthTile {
    if (scale) {
        return scale.free ? "free" : "use";
    }
    if (powertrain === "electric") {
        return energy ? "energy" : "trips";
    }
    return powertrain === "plugin" && car["sensor.battery"] ? "battery" : "trips";
}
