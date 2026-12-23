import type { HassEntity, HomeAssistant } from "./hass";

const PLATFORM = "stellantis_vehicles";

/**
 * A car's entities by their domain and translation key, such as `sensor.mileage`. The integration's entity IDs are in the
 * language Home Assistant had when they were made, and a user can rename them, so an ID tells nothing.
 */
export type CarEntities = Record<string, string | undefined>;

/**
 * The cars found in a registry, by their device. Home Assistant has thousands of entities and hands over new states many
 * times a second, but a new registry only when something in it changes.
 */
const found = new WeakMap<object, Map<string, CarEntities>>();

function carsOf({ entities = {} }: HomeAssistant): Map<string, CarEntities> {
    const known = found.get(entities);
    if (known) {
        return known;
    }
    const cars = new Map<string, CarEntities>();
    for (const entry of Object.values(entities)) {
        if (entry?.platform === PLATFORM && entry.device_id && entry.translation_key) {
            const car = cars.get(entry.device_id) ?? {};
            car[`${entry.entity_id.split(".")[0]}.${entry.translation_key}`] = entry.entity_id;
            cars.set(entry.device_id, car);
        }
    }
    found.set(entities, cars);
    return cars;
}

/** The integration's cars, by their device. */
export const carDevices = (hass: HomeAssistant): string[] =>
    [...carsOf(hass)].flatMap(([device, car]) => (car["sensor.mileage"] ? [device] : []));

export const carEntities = (hass: HomeAssistant, device: string): CarEntities => carsOf(hass).get(device) ?? {};

export function stateOf(hass: HomeAssistant, car: CarEntities, key: string): HassEntity | undefined {
    const id = car[key];
    return id ? hass.states[id] : undefined;
}

/** States that came back together have their times this close to each other. */
const TOGETHER_MS = 5000;

/**
 * Since when a state has been what it is, when that is known. Home Assistant gives every state a new time when it starts or
 * has lost the car for a while. The car's type never changes otherwise, so a state as old as it is only as old as that.
 */
export function changedAt(hass: HomeAssistant, car: CarEntities, key: string): number | undefined {
    const at = Date.parse(stateOf(hass, car, key)?.last_changed ?? "");
    const back = Date.parse(stateOf(hass, car, "sensor.type")?.last_changed ?? "");
    return Number.isNaN(at) || Math.abs(at - back) < TOGETHER_MS ? undefined : at;
}

export function numberOf(state: Pick<HassEntity, "state"> | undefined): number | undefined {
    return state && state.state.trim() !== "" && Number.isFinite(Number(state.state)) ? Number(state.state) : undefined;
}

export type Powertrain = "plugin" | "electric" | "fuel";

/**
 * What the car runs on. The integration calls a hybrid without a plug a hybrid too, and that one tells nothing of a
 * battery, so it is a car on fuel here.
 */
export function powertrainOf(hass: HomeAssistant, car: CarEntities): Powertrain {
    const type = stateOf(hass, car, "sensor.type")?.state;
    const battery = ["sensor.battery", "sensor.autonomy"].some((key) => {
        const state = stateOf(hass, car, key)?.state;
        return state !== undefined && state !== "unknown";
    });
    if (type === "electric") {
        return "electric";
    }
    if (type === "thermic") {
        return "fuel";
    }
    if (type === "hybrid") {
        return battery && car["sensor.battery"] ? "plugin" : "fuel";
    }
    if (!car["sensor.fuel"]) {
        return "electric";
    }
    return car["sensor.battery"] && battery ? "plugin" : "fuel";
}
