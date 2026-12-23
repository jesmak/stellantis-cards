import { describe, expect, it } from "vitest";
import { type Day, daysOf, longestStreak, monthsOf, nextRound, recordsOf, withToday } from "../src/days";
import { cutTrips } from "../src/trips";
import { driven, history, minutes } from "./data";

const day = (date: string, km: number, litres?: number, rest: Partial<Day> = {}): Day => ({ date, km, litres, afterGap: false, ...rest });
const midnight = (date: string) => Date.parse(`${date}T00:00:00+02:00`);

describe("daysOf", () => {
    it("marks a day after a gap, and takes a few millilitres for no fuel", () => {
        const starts = ["2026-02-01", "2026-02-02", "2026-02-05"].map(midnight);
        const days = daysOf(
            starts.map((start) => ({ start, change: 20 })),
            [{ start: starts[1], change: 0.041 }],
            [{ start: starts[1], mean: -4 }],
            "Europe/Helsinki",
        );
        expect(days.map(({ date, afterGap }) => [date, afterGap])).toEqual([
            ["2026-02-01", true],
            ["2026-02-02", false],
            ["2026-02-05", true],
        ]);
        expect(days[1]).toMatchObject({ litres: 0, temperature: -4 });
        expect(days[0].litres).toBeUndefined();
    });

    it("doesn't take the clocks' change for a gap", () => {
        const starts = [Date.parse("2026-10-25T00:00:00+03:00"), Date.parse("2026-10-26T00:00:00+02:00")];
        const days = daysOf(
            starts.map((start) => ({ start, change: 5 })),
            undefined,
            [],
            "Europe/Helsinki",
        );
        expect(days[1]).toMatchObject({ date: "2026-10-26", afterGap: false });
    });
});

it("brings today up to its last trip", () => {
    const trips = cutTrips(history({ odometer: [{ at: 0, time: 0, value: 1000 }, ...driven([2, 2])] }));
    const days = [day("2026-03-01", 10, 1), day("2026-03-02", 1, 0)];
    const now = minutes(30);
    expect(withToday(days, trips, now, "Europe/Helsinki").at(-1)).toMatchObject({ date: "2026-03-02", km: 4 });
    // As in the statistics, a few millilitres are no fuel.
    const sipped = trips.map((trip) => ({ ...trip, litres: 0.03 }));
    expect(withToday(days, sipped, now, "Europe/Helsinki").at(-1)?.litres).toBe(0);
    expect(withToday(days.slice(0, 1), trips, now, "Europe/Helsinki")).toHaveLength(2);
    expect(withToday([day("2026-03-02", 9, 0)], trips, now, "Europe/Helsinki")[0].km).toBe(9);
    // The statistics' hour can have the kilometres and not yet the fuel.
    const burnt = trips.map((trip) => ({ ...trip, litres: 0.5 }));
    const late = withToday([day("2026-03-02", 9, 0)], burnt, now, "Europe/Helsinki")[0];
    expect(late).toMatchObject({ km: 9, litres: 0.5 * trips.length });
    expect(withToday([day("2026-03-02", 9, 2)], burnt.slice(0, 1), now, "Europe/Helsinki")[0].litres).toBe(2);
});

it("sums the months, without litres for a car that has no counter", () => {
    expect(monthsOf([day("2026-01-31", 10, 1), day("2026-02-01", 5, 0), day("2026-02-02", 7, 0.5)])).toEqual([
        { month: "2026-01", km: 10, litres: 1 },
        { month: "2026-02", km: 12, litres: 0.5 },
    ]);
    expect(monthsOf([day("2026-01-31", 10)])[0].litres).toBeUndefined();
});

describe("longestStreak", () => {
    it("goes over days at rest and ends at fuel and at a gap", () => {
        const days = [
            day("2026-01-01", 10, 0),
            day("2026-01-02", 0, 0),
            day("2026-01-03", 10, 0),
            day("2026-01-04", 10, 0.2),
            day("2026-01-05", 10, 0),
            day("2026-01-09", 10, 0, { afterGap: true }),
            day("2026-01-10", 10, 0),
        ];
        expect(longestStreak(days)).toEqual({ days: 2, from: "2026-01-01", to: "2026-01-03" });
    });

    it("is nothing for a car that doesn't tell its fuel", () => {
        expect(longestStreak([day("2026-01-01", 10)])).toBeUndefined();
    });
});

it("takes no record from a day after a gap or from one at rest", () => {
    const records = recordsOf([
        day("2026-01-01", 900, 0, { afterGap: true, temperature: -30 }),
        day("2026-01-02", 80, 4, { temperature: -5 }),
        day("2026-01-03", 40, 0, { temperature: 2 }),
        day("2026-01-04", 0, 0, { temperature: 25 }),
    ]);
    expect(records.longestDay?.km).toBe(80);
    expect(records.longestFree?.km).toBe(40);
    expect([records.coldest?.temperature, records.warmest?.temperature]).toEqual([-5, 2]);
});

it("tells the next round figure, and no date for a car that stands", () => {
    const days = Array.from({ length: 60 }, () => day("2026-01-01", 50));
    expect(nextRound(59_000, days, 1, 0)).toEqual({ target: 60_000, left: 1000, at: 20 * 86_400_000 });
    expect(nextRound(60_000, [], 1, 0)).toMatchObject({ target: 70_000, at: undefined });
    // A gap's kilometres on one day would make the car look far quicker.
    const gap = day("2026-01-09", 3000, 0, { afterGap: true });
    expect(nextRound(59_000, [...days.slice(1), gap], 1, 0).at).toBe(20 * 86_400_000);
});
