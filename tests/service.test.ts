import { describe, expect, it } from "vitest";

import { carEntities } from "../src/car";
import { NO_DATE, serviceOf } from "../src/service";
import { home } from "./car-home";

const NOW = Date.parse("2026-03-02T10:00:00Z");

function service(days?: string, distance?: string, booked?: string, unit = "km") {
    const hass = home({
        car: {
            ...(days ? { "sensor.days_before_maintenance": days } : {}),
            ...(distance ? { "sensor.mileage_before_maintenance": [distance, { unit_of_measurement: unit }] } : {}),
        },
        states: booked ? { "input_datetime.service": [booked, { has_date: true }] } : {},
    });
    return serviceOf(hass, carEntities(hass, "car"), "input_datetime.service", NOW);
}

describe("the service", () => {
    it.each([
        ["31", "1001", "calm"],
        ["30", "5000", "soon"],
        ["200", "1000", "soon"],
        ["0", "5000", "soon"],
        ["-1", "5000", "late"],
        ["200", "-1", "late"],
    ])("with %s days and %s km left is %s", (days, km, kind) => {
        expect(service(days, km)?.kind).toBe(kind);
    });

    it("has the day it is due by, also after it has passed", () => {
        expect(service("10")?.due).toBe("2026-03-12");
        expect(service("-22")?.due).toBe("2026-02-08");
    });

    it("is due by the day the car counted to, though it has told nothing since", () => {
        const told = { "Viimeksi päivitetty": "2026-02-27T11:00:00Z" };
        const hass = home({ car: { "sensor.days_before_maintenance": ["10", told] } });
        expect(serviceOf(hass, carEntities(hass, "car"), undefined, NOW)).toMatchObject({ due: "2026-03-09", days: 7 });
    });

    it("counts a car's miles as kilometres", () => {
        expect(service("200", "600", undefined, "mi")).toMatchObject({ kind: "soon", km: expect.closeTo(965.6, 1) });
    });

    it("is booked until its day has passed, however late it is", () => {
        expect(service("-22", "-1480", "2026-03-02")).toMatchObject({ kind: "booked", booked: "2026-03-02", days: -22 });
        expect(service("-22", "-1480", "2026-03-01")).toMatchObject({ kind: "late", booked: undefined });
        expect(service("-22", "-1480", NO_DATE)?.kind).toBe("late");
    });

    it("is nothing when the car tells nothing and nothing is booked", () => {
        expect(service()).toBeUndefined();
        expect(service("unknown", "unavailable", NO_DATE)).toBeUndefined();
        expect(service(undefined, undefined, "2026-03-09")).toMatchObject({ kind: "booked" });
    });
});
