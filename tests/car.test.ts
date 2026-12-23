import { describe, expect, it, vi } from "vitest";
import { carDevices, carEntities, numberOf, powertrainOf } from "../src/car";
import type { HomeAssistant } from "../src/hass";
import { consumption } from "../src/units";

/** A car whose entity IDs tell nothing, as after a rename. */
function hassWith(states: Record<string, string>): HomeAssistant {
    const hass: HomeAssistant = { states: {}, entities: {} };
    Object.entries(states).forEach(([key, state], i) => {
        const [domain, translation_key] = key.split(".");
        const entity_id = `${domain}.thing_${i}`;
        hass.entities![entity_id] = { entity_id, device_id: "car1", platform: "stellantis_vehicles", translation_key };
        hass.states[entity_id] = { entity_id, state, last_changed: "", last_updated: "", attributes: {} };
    });
    hass.entities!["sensor.other"] = { entity_id: "sensor.other", device_id: "car1", platform: "template", translation_key: "mileage" };
    return hass;
}

it("goes through the house's entities only when the registry changes", () => {
    const hass = hassWith({ "sensor.mileage": "1000" });
    const pass = vi.fn((entries: NonNullable<HomeAssistant["entities"]>) => Reflect.ownKeys(entries));
    const entities = new Proxy(hass.entities!, { ownKeys: pass });
    for (let i = 0; i < 3; i++) {
        const now = { ...hass, states: { ...hass.states }, entities };
        expect(carEntities(now, carDevices(now)[0])).toEqual({ "sensor.mileage": "sensor.thing_0" });
    }
    expect(pass).toHaveBeenCalledTimes(1);
});

const powertrain = (states: Record<string, string>) => {
    const hass = hassWith(states);
    return powertrainOf(hass, carEntities(hass, "car1"));
};

it("finds the car and its entities by what they are, not by their IDs", () => {
    const hass = hassWith({ "sensor.mileage": "1000", "device_tracker.vehicle": "home", "sensor.vehicle": "x" });
    expect(carDevices(hass)).toEqual(["car1"]);
    expect(carEntities(hass, "car1")).toEqual({
        "sensor.mileage": "sensor.thing_0",
        "device_tracker.vehicle": "device_tracker.thing_1",
        "sensor.vehicle": "sensor.thing_2",
    });
    expect(carEntities(hass, "another")).toEqual({});
});

describe("powertrainOf", () => {
    it("tells the three apart", () => {
        expect(powertrain({ "sensor.type": "hybrid", "sensor.battery": "50", "sensor.fuel": "40" })).toBe("plugin");
        expect(powertrain({ "sensor.type": "electric", "sensor.battery": "50" })).toBe("electric");
        expect(powertrain({ "sensor.type": "thermic", "sensor.fuel": "40" })).toBe("fuel");
    });

    it("takes a hybrid without a plug as a car on fuel", () => {
        expect(powertrain({ "sensor.type": "hybrid", "sensor.battery": "unknown", "sensor.autonomy": "unknown" })).toBe("fuel");
    });

    it("keeps a plug-in hybrid one while the cloud is down", () => {
        expect(powertrain({ "sensor.type": "hybrid", "sensor.battery": "unavailable", "sensor.fuel": "unavailable" })).toBe("plugin");
    });

    it("goes by the entities while the type isn't known", () => {
        expect(powertrain({ "sensor.type": "unavailable", "sensor.battery": "50" })).toBe("electric");
        expect(powertrain({ "sensor.fuel": "40" })).toBe("fuel");
    });
});

it("doesn't read an empty state as zero", () => {
    expect([numberOf({ state: "" }), numberOf({ state: "0" }), numberOf(undefined)]).toEqual([undefined, 0, undefined]);
});

it("gives consumption the way the car's units have it", () => {
    expect(consumption(6, 100, "km", "L")).toEqual({ value: 6, unit: "l/100 km" });
    expect(consumption(6, 100, "mi", "gal")?.value).toBeCloseTo(39.2, 1);
    expect(consumption(6, 100, "mi", "L")?.value).toBeCloseTo(47.08, 1);
    expect(consumption(0, 100, "km", "L")?.value).toBe(0);
    expect(consumption(0, 100, "mi", "L")).toBeUndefined();
    expect(consumption(1, 0, "km", "L")).toBeUndefined();
});
