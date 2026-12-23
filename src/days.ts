/** The car's days and months from Home Assistant's long-term statistics, which are kept for good, and its records in them. */
import type { CarEntities } from "./car";
import { dateOf } from "./format";
import type { HomeAssistant } from "./hass";
import type { Trip } from "./trips";

const DAY_MS = 86_400_000;
/** A day of less than this is one the car wasn't driven, such as moved in the yard. */
export const DRIVEN_KM = 1;
/** Less than this shows as 0.0 l and counts as none, such as an engine that ran for a few seconds. */
const NO_FUEL_LITRES = 0.05;
const burned = (litres: number | undefined) => (litres !== undefined && litres < NO_FUEL_LITRES ? 0 : litres);

/** A row of `recorder/statistics_during_period`, its start in milliseconds. */
export interface StatisticsRow {
    start: number;
    change?: number | null;
    mean?: number | null;
}

export interface Day {
    /** `2026-12-23`, in Home Assistant's own time zone, as the statistics' days are. */
    date: string;
    km: number;
    litres?: number;
    /** The outdoor temperature's mean, in the entity's unit. */
    temperature?: number;
    /** The day before has no statistics, so this one's kilometres may be from many days. */
    afterGap: boolean;
}

export function daysOf(
    mileage: StatisticsRow[],
    fuel: StatisticsRow[] | undefined,
    temperature: StatisticsRow[],
    zone: string | undefined,
): Day[] {
    const byStart = (rows: StatisticsRow[] | undefined) => new Map((rows ?? []).map((row) => [row.start, row]));
    const litres = byStart(fuel);
    const means = byStart(temperature);
    return mileage.map(({ start, change }, i) => {
        return {
            date: dateOf(start, zone),
            km: Math.max(change ?? 0, 0),
            litres: burned(litres.get(start)?.change ?? undefined),
            temperature: means.get(start)?.mean ?? undefined,
            // A day is 23 to 25 hours long when the clocks change.
            afterGap: i === 0 || start - mileage[i - 1].start > 1.5 * DAY_MS,
        };
    });
}

export async function readDays(hass: HomeAssistant, car: CarEntities, from: number): Promise<Day[]> {
    const mileage = car["sensor.mileage"];
    const fuel = car["sensor.fuel_consumption_total"];
    const temperature = car["sensor.temperature"];
    if (!mileage) {
        return [];
    }
    const answer = await hass.callWS!<Record<string, StatisticsRow[] | undefined>>({
        type: "recorder/statistics_during_period",
        start_time: new Date(from).toISOString(),
        statistic_ids: [mileage, fuel, temperature].filter((id) => id !== undefined),
        period: "day",
        types: ["change", "mean"],
        units: { distance: "km", volume: "L" },
    });
    return daysOf(
        answer[mileage] ?? [],
        fuel ? answer[fuel] : undefined,
        (temperature && answer[temperature]) || [],
        hass.config?.time_zone,
    );
}

/** The days with today brought up to its last trip, as the statistics are made once an hour. */
export function withToday(days: Day[], trips: Trip[], now: number, zone: string | undefined): Day[] {
    const date = dateOf(now, zone);
    const own = trips.filter((trip) => dateOf(trip.end, zone) === date);
    const km = own.reduce((sum, trip) => sum + trip.km, 0);
    const known = days.at(-1)?.date === date ? days.at(-1) : undefined;
    if (!own.length) {
        return days;
    }
    const litres = own.every((trip) => trip.litres !== undefined) ? own.reduce((sum, trip) => sum + trip.litres!, 0) : undefined;
    if (known && km <= known.km) {
        // The fuel is told after the kilometres, so an hour's statistics can end between the two.
        return litres !== undefined && litres > (known.litres ?? -1) ? [...days.slice(0, -1), { ...known, litres: burned(litres) }] : days;
    }
    const today = { date, km, litres: burned(litres), temperature: known?.temperature ?? own.at(-1)?.temperature, afterGap: false };
    return [...(known ? days.slice(0, -1) : days), today];
}

export interface Month {
    /** `2026-12` */
    month: string;
    km: number;
    litres?: number;
}

export function monthsOf(days: Day[]): Month[] {
    const months = new Map<string, Month>();
    for (const day of days) {
        const month = day.date.slice(0, 7);
        const sum = months.get(month) ?? { month, km: 0 };
        sum.km += day.km;
        if (day.litres !== undefined) {
            sum.litres = (sum.litres ?? 0) + day.litres;
        }
        months.set(month, sum);
    }
    return [...months.values()];
}

/** The days a record or a count can be taken from. */
export const drivenDays = (days: Day[]): Day[] => days.filter((day) => !day.afterGap && day.km >= DRIVEN_KM);

export interface Streak {
    days: number;
    from: string;
    to: string;
}

/** The longest run of driven days without any fuel. Days at rest don't end it, and a gap in the data does. */
export function longestStreak(days: Day[]): Streak | undefined {
    let best: Streak | undefined;
    let run: Streak | undefined;
    for (const day of days) {
        if (day.afterGap) {
            run = undefined;
        } else if (day.km >= DRIVEN_KM) {
            run = day.litres === 0 ? { days: (run?.days ?? 0) + 1, from: run?.from ?? day.date, to: day.date } : undefined;
        }
        if (run && run.days > (best?.days ?? 0)) {
            best = run;
        }
    }
    return best;
}

const most = <T>(list: T[], value: (entry: T) => number | undefined): T | undefined =>
    list.reduce<T | undefined>((top, entry) => {
        const its = value(entry);
        return its !== undefined && (top === undefined || its > value(top)!) ? entry : top;
    }, undefined);

export interface Records {
    longestDay?: Day;
    longestFree?: Day;
    streak?: Streak;
    topMonth?: Month;
    warmest?: Day;
    coldest?: Day;
}

export function recordsOf(days: Day[]): Records {
    const driven = drivenDays(days);
    return {
        longestDay: most(driven, (day) => day.km),
        longestFree: most(
            driven.filter((day) => day.litres === 0),
            (day) => day.km,
        ),
        streak: longestStreak(days),
        topMonth: most(monthsOf(driven), (month) => month.km),
        warmest: most(driven, (day) => day.temperature),
        coldest: most(driven, (day) => (day.temperature === undefined ? undefined : -day.temperature)),
    };
}

/** The next round figure of the odometer and when it comes at the pace of the last two months. Both are in one unit. */
export function nextRound(odometer: number, recent: Day[], perKm: number, now: number): { target: number; left: number; at?: number } {
    const target = (Math.floor(odometer / 10_000) + 1) * 10_000;
    // A day after a gap may have the kilometres of many days.
    const last = recent.slice(-60).filter((day) => !day.afterGap);
    const pace = (last.reduce((sum, day) => sum + day.km, 0) / last.length) * perKm;
    const left = target - odometer;
    return { target, left, at: pace > 0 ? now + (left / pace) * DAY_MS : undefined };
}
