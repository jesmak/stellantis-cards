import { describe, expect, it } from "vitest";

import { carEntities } from "../src/car";
import type { HomeAssistant } from "../src/hass";
import {
    type HistoryRow,
    batteryLevels,
    carTime,
    loggedTrips,
    odometerReadings,
    readHistory,
    readings,
    settledRange,
} from "../src/history";
import { home, idOf } from "./car-home";

describe("carTime", () => {
    it("is the newest of the times, whatever language their names are in", () => {
        const attributes = {
            "Last updated": "2026-01-10T08:00:00Z",
            "Viimeksi päivitetty": "2026-03-02T06:00:00+00:00",
            unit_of_measurement: "km",
        };
        expect(carTime(attributes)).toBe(Date.parse("2026-03-02T06:00:00Z"));
    });

    it("is nothing without a time", () => {
        expect(carTime({ unit_of_measurement: "km", start_mileage: "1000 km" })).toBeUndefined();
        expect(carTime(undefined)).toBeUndefined();
    });
});

describe("batteryLevels", () => {
    const at = (...values: number[]) => values.map((value, i) => ({ at: i * 1000, value }));

    it("is empty when there is no range left, whatever the battery says", () => {
        expect(batteryLevels(at(4, 67), [{ at: 500, value: 0 }]).at(-1)).toEqual({ at: 1000, value: 0 });
    });

    it("isn't known when it says empty with range left", () => {
        expect(batteryLevels(at(0), [{ at: 500, value: 32 }]).at(-1)).toEqual({ at: 500, value: undefined });
    });

    it("is the battery's own on a car without a range", () => {
        expect(batteryLevels(at(50, 0), []).map(({ value }) => value)).toEqual([50, 0]);
    });
});

describe("a range of zero", () => {
    const MINUTE = 60_000;
    const values = (range: { at: number; value: number }[]) => range.map(({ value }) => value);

    it("counts once it has lasted three minutes, and not before", () => {
        const range = [30, 0, 28, 0, 24, 0].map((value, i) => ({ at: [0, 10, 11, 20, 23, 30][i] * MINUTE, value }));
        expect(values(settledRange(range, 32 * MINUTE))).toEqual([30, 28, 0, 24]);
        expect(values(settledRange(range, 33 * MINUTE))).toEqual([30, 28, 0, 24, 0]);
    });

    it("doesn't empty the battery either when it is a single reading", async () => {
        const [battery, autonomy] = [idOf("sensor.battery"), idOf("sensor.autonomy")];
        const rows = {
            [battery]: [{ s: "91", lu: 0 }],
            [autonomy]: ["30", "0", "30"].map((s, i) => ({ s, lu: [0, 600, 660][i] })),
        };
        const callWS = (() => Promise.resolve(rows)) as unknown as HomeAssistant["callWS"];
        const hass = home({ car: { "sensor.battery": "91", "sensor.autonomy": "30" }, callWS });
        const history = await readHistory(hass, carEntities(hass, "car"), 0);
        expect(values(history.range)).toEqual([30, 30]);
        expect(history.battery.map(({ value }) => value)).toEqual([91, 91, 91]);
    });
});

it("leaves out states that aren't numbers", () => {
    const rows = ["unavailable", "", "12.5", "unknown"].map((s, i) => ({ s, lu: i }));
    expect(readings(rows)).toEqual([{ at: 2000, value: 12.5 }]);
});

it("reads an odometer in miles as kilometres, and falls back to the time it was read", () => {
    expect(odometerReadings([{ s: "1000", lu: 60 }], "mi")).toEqual([{ at: 60_000, time: 60_000, value: 1609.344 }]);
});

it("reads the logged trips' texts, and skips one that doesn't say where it began", () => {
    const rows = [
        {
            s: "10",
            lu: 1,
            a: { duration: "01:02:30", start_mileage: "1000.5 km", fuel_consumption: "0.43 L", max_speed: "91.0 km/h" },
        },
        { s: "4", lu: 2, a: {} },
    ];
    expect(loggedTrips(rows, "km")).toEqual([{ startKm: 1000.5, km: 10, minutes: 62.5, litres: 0.43, kwh: undefined, topSpeed: 91 }]);
});

it("has both of two trips as long as each other", async () => {
    const trip = idOf("sensor.last_trip");
    const rows = [1000, 1010].map((start, i) => ({ s: "10", lu: 60 * i, a: { start_mileage: `${start} km` } }));
    // Unless told otherwise, the recorder leaves out the rows whose state is the same as before.
    const callWS = (message: Record<string, unknown>) =>
        Promise.resolve({ [trip]: message.significant_changes_only === false ? rows : rows.slice(0, 1) } as Record<string, HistoryRow[]>);
    const hass = home({ car: { "sensor.last_trip": "10" }, callWS: callWS as unknown as HomeAssistant["callWS"] });
    const { logged } = await readHistory(hass, carEntities(hass, "car"), 0);
    expect(logged.map(({ startKm }) => startKm)).toEqual([1000, 1010]);
});
