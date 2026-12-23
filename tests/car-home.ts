/** A made-up Home Assistant with one made-up car in it, whose history and statistics are what the test gives. */
import type { HomeAssistant } from "../src/hass";

const ZONE = "Europe/Helsinki";

export interface Given {
    /** States by domain and key, such as `sensor.mileage`, or a state with its attributes. */
    car?: Record<string, string | [state: string, attributes: Record<string, unknown>]>;
    states?: Record<string, [state: string, attributes: Record<string, unknown>]>;
    callWS?: HomeAssistant["callWS"];
    callService?: HomeAssistant["callService"];
    language?: string;
    at?: string;
    /** When a state changed, by its key, where that isn't `at`. The car's type is as old as Home Assistant's start. */
    changed?: Record<string, string>;
}

/** The entity ID of one of the car's entities, in a language that isn't the key's. */
export const idOf = (key: string) => key.replace(".", ".auto_x_");

export function home({
    car = {},
    states = {},
    callWS,
    callService,
    language = "fi",
    at = "2026-03-02T06:00:00Z",
    changed = {},
}: Given): HomeAssistant {
    const times: Record<string, string> = { "sensor.type": "2026-02-20T06:00:00Z", ...changed };
    const entries = Object.entries(car).map(([key, value]) => {
        const [state, attributes] = typeof value === "string" ? [value, {}] : value;
        return { key, id: idOf(key), state, attributes };
    });
    const entity = (id: string, state: string, attributes: Record<string, unknown>, time = at) => ({
        entity_id: id,
        state,
        attributes,
        last_changed: time,
        last_updated: time,
    });
    return {
        language,
        locale: { language, time_zone: "server", time_format: "24" },
        config: { time_zone: ZONE, language: "fi" },
        states: Object.fromEntries([
            ...entries.map(({ key, id, state, attributes }) => [id, entity(id, state, attributes, times[key])]),
            ...Object.entries(states).map(([id, [state, attributes]]) => [id, entity(id, state, attributes)]),
        ]),
        entities: Object.fromEntries(
            entries.map(({ key, id }) => [
                id,
                { entity_id: id, device_id: "car", platform: "stellantis_vehicles", translation_key: key.split(".")[1] },
            ]),
        ),
        devices: { car: { id: "car", name: "Peugeot 3008" } },
        callWS: callWS ?? (() => Promise.resolve({} as never)),
        callService: callService ?? (() => Promise.resolve()),
    };
}
