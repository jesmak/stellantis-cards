import { describe, expect, it } from "vitest";
import { cutTrips, freeKm, speedOf, useOf } from "../src/trips";
import { driven, history, minutes } from "./data";

const parked = { at: minutes(-600), time: minutes(-600), value: 1000 };

describe("cutTrips", () => {
    it("ends a trip at a stop of over five minutes", () => {
        const first = driven([0.5, 1, 1, 0.5]);
        const trips = cutTrips(history({ odometer: [parked, ...first, ...driven([0.6, 1], 20, 1003)] }));
        expect(trips.map((trip) => [trip.startKm, Math.round(trip.km * 10) / 10])).toEqual([
            [1000, 3],
            [1003, 1.6],
        ]);
    });

    it("keeps a queue of five minutes in the trip", () => {
        const odometer = [parked, ...driven([0.5, 1]), ...driven([0.1, 1], 6, 1001.5)];
        expect(cutTrips(history({ odometer }))).toHaveLength(1);
    });

    it("allows longer stops when the car is asked less often", () => {
        const odometer = [parked, ...driven([3]), ...driven([4], 10, 1003), ...driven([4], 20, 1007)];
        expect(cutTrips(history({ odometer }), 600)).toHaveLength(1);
    });

    it("leaves out a move in the yard", () => {
        expect(cutTrips(history({ odometer: [parked, ...driven([0.1, 0.1])] }))).toEqual([]);
    });

    it("counts speeds from the car's own times, not from when they were read", () => {
        const odometer = [
            parked,
            { at: minutes(1), time: minutes(1), value: 1001 },
            { at: minutes(2) + 1000, time: minutes(3), value: 1003 },
        ];
        const [trip] = cutTrips(history({ odometer }));
        expect(trip.legs.map((leg) => Math.round(speedOf(leg)))).toEqual([60, 60]);
    });

    it("doesn't race through a hole in the history", () => {
        const [trip] = cutTrips(history({ odometer: [parked, ...driven([120, 1])] }));
        expect(Math.max(...trip.legs.map(speedOf))).toBeLessThanOrEqual(60.001);
    });

    it("ignores an odometer that jumps back", () => {
        const odometer = [parked, ...driven([1, 1]), { at: minutes(2), time: minutes(2), value: 900 }, ...driven([1], 3, 1002)];
        expect(cutTrips(history({ odometer }))[0].km).toBeCloseTo(3);
    });

    it("tells the fuel of each leg, the last of it read after the odometer", () => {
        const odometer = [parked, ...driven([1, 1, 1])];
        const fuel = [
            { at: parked.at, value: 50 },
            { at: odometer[2].at + 200, value: 50.1 },
            { at: odometer[3].at + 60_000, value: 50.2 },
        ];
        const [trip] = cutTrips(history({ odometer, fuel }));
        expect(trip.legs.map((leg) => leg.litres?.toFixed(1))).toEqual(["0.0", "0.1", "0.0"]);
        expect(trip.litres).toBeCloseTo(0.2);
        expect(freeKm(trip)).toBeCloseTo(2);
        expect(useOf(trip)).toBeCloseTo(6.67, 1);
    });

    it("doesn't call a trip fuel-free before the fuel's history starts", () => {
        const odometer = [parked, ...driven([1, 1])];
        const [trip] = cutTrips(history({ odometer, fuel: [{ at: minutes(30), value: 50 }] }));
        expect([trip.litres, trip.legs[0].litres, freeKm(trip)]).toEqual([undefined, undefined, 0]);
    });

    it("names the places at both ends, the last known a while after the stop", () => {
        const places = [
            { at: parked.at, name: "home" },
            { at: minutes(5), name: "Example Shop" },
        ];
        const [trip] = cutTrips(history({ odometer: [parked, ...driven([1, 1, 1])], places }));
        expect([trip.from, trip.to]).toEqual(["home", "Example Shop"]);
    });

    it("takes what the integration logged of the same trip", () => {
        const logged = [
            { startKm: 700, km: 3, litres: 9 },
            { startKm: 1000.1, km: 3.1, minutes: 4, litres: 0.25, topSpeed: 88 },
        ];
        const [trip] = cutTrips(history({ odometer: [parked, ...driven([1, 1, 1])], logged }));
        expect(trip).toMatchObject({ km: 3.1, litres: 0.25, topSpeed: 88, start: minutes(-1), end: minutes(3) });
    });

    it("never runs a logged trip into the next one", () => {
        const odometer = [parked, ...driven([1, 1, 1]), ...driven([1, 1], 9, 1003)];
        const [first, second] = cutTrips(history({ odometer, logged: [{ startKm: 1000, km: 3, minutes: 30 }] }));
        expect(first.end).toBe(second.start);
    });

    it("starts from the first level that is known", () => {
        const battery = [{ at: parked.at }, { at: minutes(1), value: 97 }];
        const [trip] = cutTrips(history({ odometer: [parked, ...driven([1, 1, 1])], battery }));
        expect([trip.batteryStart, trip.batteryEnd]).toEqual([97, 97]);
    });
});
