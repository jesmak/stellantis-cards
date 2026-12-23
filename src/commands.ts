/** The car's remote commands: which ones there are, what each button does now, and how the last one went. */
import { type CarEntities, changedAt, stateOf } from "./car";
import type { HomeAssistant } from "./hass";
import { CONTROLS, type Control } from "./types";

/** The entities of each control. A car has the control when any of them is there, as a disabled one isn't. */
const ENTITIES: Record<Control, string[]> = {
    wakeup: ["button.wakeup"],
    lock: ["button.doors_lock"],
    unlock: ["button.doors_unlock"],
    horn: ["button.horn"],
    lights: ["button.lights"],
    preconditioning: ["button.preconditioning_start", "button.preconditioning_stop"],
    charging: ["button.charge_start", "button.charge_stop"],
    preheating: ["switch.battery_preheating"],
    car_limit: ["button.charge_limit_on", "button.charge_limit_off"],
    limit: ["number.battery_charging_limit"],
    schedule: ["time.battery_charging_start"],
};

export function controlsOf(car: CarEntities, hidden: readonly string[] = []): Control[] {
    return CONTROLS.filter((control) => !hidden.includes(control) && ENTITIES[control].some((key) => car[key]));
}

export interface CommandButton {
    /** Its texts are `command.<name>` on the button and `command.<name>_name` for the command itself. */
    name: string;
    icon: string;
    entity: string;
    service: "press" | "turn_on" | "turn_off";
    /** What it ends is going on. */
    active: boolean;
    usable: boolean;
}

/** Whether something is on, or nothing when the car doesn't tell. */
function isOn(hass: HomeAssistant, car: CarEntities, key: string): boolean | undefined {
    const state = stateOf(hass, car, key)?.state;
    return state === "on" ? true : state === "off" ? false : undefined;
}

export function commandButtons(hass: HomeAssistant, car: CarEntities, controls: Control[]): CommandButton[] {
    const button = (name: string, icon: string, key: string, active = false, usable = true): CommandButton[] => {
        const entity = car[key];
        if (!entity) {
            return [];
        }
        const state = hass.states[entity]?.state;
        const service = key.startsWith("switch.") ? (active ? "turn_off" : "turn_on") : "press";
        return [{ name, icon, entity, service, active, usable: usable && state !== undefined && state !== "unavailable" }];
    };
    // One button where the car tells which way it is, and both where it doesn't. A car may have no command to stop.
    const pair = (name: string, icons: [string, string], keys: [string, string], state: string): CommandButton[] => {
        const on = isOn(hass, car, state);
        const start = (usable = true) => button(name, icons[0], keys[0], false, usable);
        const stop = (usable = true) => button(`${name}_stop`, icons[1], keys[1], on === true, usable);
        if (on === undefined) {
            return [...start(), ...stop()];
        }
        const [wanted, other] = on ? [stop, start] : [start, stop];
        return wanted().length ? wanted() : other(false);
    };
    const made: Partial<Record<Control, () => CommandButton[]>> = {
        wakeup: () => button("wakeup", "mdi:car-connected", "button.wakeup"),
        lock: () => button("lock", "mdi:car-door-lock", "button.doors_lock"),
        unlock: () => button("unlock", "mdi:car-door-lock-open", "button.doors_unlock"),
        horn: () => button("horn", "mdi:bullhorn", "button.horn"),
        lights: () => button("lights", "mdi:car-parking-lights", "button.lights"),
        preconditioning: () =>
            pair(
                "preconditioning",
                ["mdi:fan", "mdi:fan-off"],
                ["button.preconditioning_start", "button.preconditioning_stop"],
                "binary_sensor.preconditioning",
            ),
        charging: () =>
            pair(
                "charging",
                ["mdi:battery-charging", "mdi:battery-off"],
                ["button.charge_start", "button.charge_stop"],
                "binary_sensor.battery_charging",
            ),
        preheating: () => {
            const on = isOn(hass, car, "switch.battery_preheating") === true;
            return button(on ? "preheating_stop" : "preheating", "mdi:heat-wave", "switch.battery_preheating", on);
        },
    };
    return controls.flatMap((control) => made[control]?.() ?? []);
}

/** The commands by their buttons' keys, for naming the last one in the viewer's language. */
const NAMES: Record<string, string> = {
    "button.wakeup": "wakeup",
    "button.doors_lock": "lock",
    "button.doors_unlock": "unlock",
    "button.horn": "horn",
    "button.lights": "lights",
    "button.preconditioning_start": "preconditioning",
    "button.preconditioning_stop": "preconditioning_stop",
    "button.charge_start": "charging",
    "button.charge_stop": "charging_stop",
    "button.charge_limit_on": "car_limit",
    "button.charge_limit_off": "car_limit_off",
    "number.battery_charging_limit": "limit",
    "time.battery_charging_start": "schedule",
    "switch.battery_preheating": "preheating",
    "switch.battery_charging_schedule": "schedule",
};

export interface CommandStatus {
    /** `told` is the integration's own text, when it can't be told what it means. */
    kind: "sent" | "done" | "silent" | "failed" | "told";
    /** The command's text key, when it is one of the car's buttons. */
    name?: string;
    /** The command as the integration names it. Empty when it has said nothing of it yet. */
    ownName: string;
    /** The integration's own text of how it went. */
    text: string;
    /** When that was, when it is known. */
    at?: number;
}

/** The command the card itself sent last, and when the status had last been updated by then. */
export interface SentCommand {
    name: string;
    before?: string;
    at: number;
    /** Whether the integration has begun to wait for the car's answer to it. */
    waited?: boolean;
}

/** A setting that the integration keeps to itself is sent like a command, but no wait begins within this time. */
const WAIT_BEGINS_MS = 120_000;

/** The sent command for as long as it is the one waited for, as the next can be sent by something else. */
export function stillSent(sent: SentCommand, pending: boolean, now: number): SentCommand | undefined {
    if (sent.waited ? !pending : now - sent.at > WAIT_BEGINS_MS) {
        return undefined;
    }
    return pending ? { ...sent, waited: true } : sent;
}

/**
 * The integration's codes that aren't failures. Every other one it has a text for is, the doors' state too, as it tells
 * the reason only of a command that failed. One under way (900, 901, 903) was never answered once nothing is pending.
 */
const CODES: Record<string, CommandStatus["kind"]> = {
    "0": "done",
    "1": "done",
    "300": "silent",
    "900": "silent",
    "901": "silent",
    "902": "told",
    "903": "silent",
};

/** The integration's texts of how a command went, by their codes. */
export type StatusTexts = Record<string, string>;

/** Read in the language of Home Assistant, as the integration writes the status in it whatever the viewer's is. */
export async function readStatusTexts(hass: HomeAssistant): Promise<StatusTexts> {
    const { resources } = await hass.callWS!<{ resources: Record<string, string> }>({
        type: "frontend/get_translations",
        language: hass.config?.language ?? "en",
        category: "entity",
        integration: ["stellantis_vehicles"],
    });
    const start = "component.stellantis_vehicles.entity.sensor.command_status.state.";
    return Object.fromEntries(
        Object.entries(resources).flatMap(([key, text]) => (key.startsWith(start) ? [[key.slice(start.length), text]] : [])),
    );
}

/**
 * How the last command went. The integration tells it as one text, "Name: Status", so the command is found by its entity's
 * name and the status by the integration's own texts. A code without a text stands there as it is.
 */
export function commandStatus(
    hass: HomeAssistant,
    car: CarEntities,
    texts: StatusTexts = {},
    sent?: SentCommand,
): CommandStatus | undefined {
    const waiting = stateOf(hass, car, "binary_sensor.command_pending");
    const pending = waiting?.state === "on";
    const state = stateOf(hass, car, "sensor.command_status");
    const [, ownName, text] = /^(.+?): (.+)$/.exec(state?.state ?? "") ?? [];
    // Two alike in a row leave the status as it was, and then only the end of the wait tells when the later one was.
    const times = ["sensor.command_status", "binary_sensor.command_pending"].flatMap((key) => changedAt(hass, car, key) ?? []);
    const at = times.length ? Math.max(...times) : undefined;
    // The status is still the last command's until the integration has something to say of the new one.
    if (pending && sent && sent.before === state?.last_updated) {
        return { kind: "sent", name: sent.name, ownName: "", text: "", at };
    }
    if (pending && (!state || !ownName || Date.parse(state.last_changed) < Date.parse(waiting.last_changed))) {
        return { kind: "sent", ownName: "", text: "", at };
    }
    if (!state || !ownName) {
        return undefined;
    }
    const key = Object.keys(NAMES).find((entry) => String(stateOf(hass, car, entry)?.attributes.friendly_name ?? "").endsWith(ownName));
    const known = Object.keys(texts).find((code) => texts[code] === text);
    const kind = pending ? "sent" : (CODES[known ?? text] ?? (known === undefined ? "told" : "failed"));
    return { kind, name: key && NAMES[key], ownName, text, at };
}
