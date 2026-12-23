import { describe, expect, it } from "vitest";

import type { Day } from "../src/days";
import { PLAIN, fourthTile, kwhOf, lastDates, lastFilled, stepOf, useColor, useScale } from "../src/figures";
import { Format } from "../src/format";
import type { Trip } from "../src/trips";
import { home } from "./car-home";

const day = (km: number, litres?: number): Day => ({ date: "2026-03-01", km, litres, afterGap: false });
const uses = (...litres: number[]) => litres.map((amount) => day(100, amount));

describe("the colours' scale", () => {
    it("is a tenth in from the car's own best and worst days", () => {
        expect(useScale(uses(1, 5, 5, 6, 6, 7, 7, 8, 8, 9, 30), "fuel")).toEqual({ low: 5, high: 9, free: false });
    });

    it("starts from nothing on a car that can go without fuel", () => {
        expect(useScale(uses(0, 0, 2, 4, 6), "plugin")).toMatchObject({ low: 0, free: true });
    });

    it("is a guess on a new car, wide enough on a steady one, and none on an electric one", () => {
        expect(useScale(uses(6), "fuel")).toEqual({ low: 4, high: 10, free: false });
        expect(useScale(uses(6, 6, 6, 6, 6), "fuel")).toEqual({ low: 6, high: 8, free: false });
        expect(useScale(uses(6), "electric")).toBeUndefined();
        expect(useScale([day(100)], "fuel")).toBeUndefined();
    });

    it("leaves out days too short to tell anything", () => {
        expect(useScale([...uses(6, 6, 6, 6, 6), day(2, 1), day(2, 1), day(2, 1)], "fuel")?.high).toBe(8);
    });

    it("keeps no fuel apart from a little", () => {
        const scale = { low: 0, high: 5, free: true };
        expect(useColor(scale, 0)).not.toContain("color-mix");
        expect(useColor(scale, 0.1)).toContain("27%");
        expect(useColor(scale, 50)).toContain("100%");
        expect(useColor(scale, undefined)).toBe(PLAIN);
    });
});

describe("the last filling", () => {
    const levels = (...values: number[]) => values.map((value, at) => ({ at, value }));

    it("is where the climb ends", () => {
        expect(lastFilled(levels(50, 40, 60, 80, 98, 90), 10)).toBe(4);
    });

    it("isn't a sensor's small waver or a level that only falls", () => {
        expect(lastFilled(levels(50, 48, 51, 49, 52), 10)).toBeUndefined();
        expect(lastFilled(levels(50, 40, 30), 10)).toBeUndefined();
        expect(lastFilled([], 10)).toBeUndefined();
    });
});

it("has a round step for two to five lines", () => {
    for (const greatest of [3, 7, 48, 100, 130, 478, 2355]) {
        const lines = greatest / stepOf(greatest);
        expect(lines).toBeGreaterThanOrEqual(2);
        expect(lines).toBeLessThanOrEqual(5);
    }
});

it("has the days up to today over a change of month", () => {
    expect(lastDates("2026-03-02", 4)).toEqual(["2026-02-27", "2026-02-28", "2026-03-01", "2026-03-02"]);
});

it("reckons a trip's energy from the battery only when its size is known and it fell", () => {
    const trip = (batteryStart: number, batteryEnd: number, kwh?: number) => ({ batteryStart, batteryEnd, kwh }) as Trip;
    expect(kwhOf(trip(80, 60), 50)).toBeCloseTo(10);
    expect(kwhOf(trip(80, 60, 7), 50)).toBe(7);
    expect(kwhOf(trip(80, 60), undefined)).toBeUndefined();
    expect(kwhOf(trip(60, 61), 50)).toBeUndefined();
});

it("has the best last tile the car's data allows", () => {
    const scale = { low: 0, high: 5, free: true };
    expect(fourthTile({}, "plugin", scale, false)).toBe("free");
    expect(fourthTile({}, "fuel", { ...scale, free: false }, false)).toBe("use");
    expect(fourthTile({}, "electric", undefined, true)).toBe("energy");
    expect(fourthTile({ "sensor.battery": "sensor.x" }, "plugin", undefined, false)).toBe("battery");
    expect(fourthTile({}, "electric", undefined, false)).toBe("trips");
    expect(fourthTile({}, "fuel", undefined, false)).toBe("trips");
});

describe("a figure", () => {
    const format = (distance = "km", volume = "L", language = "fi") => new Format(home({ language }), language, distance, volume);

    it("is in the car's own units", () => {
        expect(format().distance(1234.4)).toBe("1\u00a0234 km");
        expect(format("mi", "gal", "en").distance(160.9344)).toBe("100 mi");
        expect(format().useParts(5, 100)).toEqual(["5,0", "l/100 km"]);
        expect(format("mi").speed(100, 10)).toBe("60 mph");
    });

    it("has no sign when it rounds to nothing", () => {
        expect(format().number(-0.4)).toBe("0");
    });

    it("is on Home Assistant's clock", () => {
        expect(format().clock(Date.parse("2026-03-02T22:30:00Z"))).toBe("0.30");
        expect(format().dateAt(Date.parse("2026-03-02T22:30:00Z"))).toBe("2026-03-03");
    });
});
