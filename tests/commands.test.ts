import { describe, expect, it, vi } from "vitest";

import { carEntities } from "../src/car";
import { type SentCommand, commandButtons, commandStatus, controlsOf, readStatusTexts } from "../src/commands";
import type { HomeAssistant } from "../src/hass";
import { CONTROLS } from "../src/types";
import { type Given, home } from "./car-home";

const buttons = (car: Given["car"]) => {
    const hass = home({ car });
    return commandButtons(hass, carEntities(hass, "car"), [...CONTROLS]).map(({ name, service, active, usable }) =>
        [name, service, active ? "active" : "", usable ? "" : "unusable"].filter(Boolean).join(" "),
    );
};

describe("the controls", () => {
    it("are the ones the car has, without those left out", () => {
        const hass = home({ car: { "button.wakeup": "unknown", "button.horn": "unknown", "button.charge_stop": "unknown" } });
        const car = carEntities(hass, "car");
        expect(controlsOf(car)).toEqual(["wakeup", "horn", "charging"]);
        expect(controlsOf(car, ["horn"])).toEqual(["wakeup", "charging"]);
    });
});

describe("a pair that starts and stops", () => {
    const pair = { "button.charge_start": "unknown", "button.charge_stop": "unknown" };

    it("is one button when the car tells which way it is", () => {
        expect(buttons({ ...pair, "binary_sensor.battery_charging": "off" })).toEqual(["charging press"]);
        expect(buttons({ ...pair, "binary_sensor.battery_charging": "on" })).toEqual(["charging_stop press active"]);
    });

    it("is both when the car doesn't tell", () => {
        expect(buttons(pair)).toEqual(["charging press", "charging_stop press"]);
        expect(buttons({ ...pair, "binary_sensor.battery_charging": "unavailable" })).toEqual(["charging press", "charging_stop press"]);
    });

    it("can't be started again when it has no command to stop", () => {
        const only = { "button.charge_start": "unknown", "binary_sensor.battery_charging": "on" };
        expect(buttons(only)).toEqual(["charging press unusable"]);
    });

    it("can't be used while its entity is unavailable", () => {
        expect(buttons({ ...pair, "button.charge_start": "unavailable", "binary_sensor.battery_charging": "off" })).toEqual([
            "charging press unusable",
        ]);
    });
});

it("turns a switch the other way", () => {
    expect(buttons({ "switch.battery_preheating": "off" })).toEqual(["preheating turn_on"]);
    expect(buttons({ "switch.battery_preheating": "on" })).toEqual(["preheating_stop turn_off active"]);
});

describe("the last command", () => {
    const texts = {
        "0": "Suoritettu",
        "300": "Aikakatkaisu",
        "900": "Hyväksytty",
        "902": "Checking state",
        rate_limit: "Käyttöraja ylitetty",
        doors_state_locked: "All doors locked",
        precond_discarded_already_ongoing: "Discarded - already running",
    };
    const status = (text: string, pending = "off") => {
        const hass = home({
            car: {
                "button.wakeup": ["unknown", { friendly_name: "Auto Herätys" }],
                "sensor.command_status": text,
                "binary_sensor.command_pending": pending,
            },
        });
        return commandStatus(hass, carEntities(hass, "car"), texts);
    };

    it.each([
        ["Herätys: Suoritettu", "off", "done"],
        ["Herätys: Hyväksytty", "on", "sent"],
        // The integration gave up waiting without telling so.
        ["Herätys: Hyväksytty", "off", "silent"],
        ["Herätys: Aikakatkaisu", "off", "silent"],
        ["Herätys: Käyttöraja ylitetty", "off", "failed"],
        ["Herätys: Discarded - already running", "off", "failed"],
        // The doors' state is told only of a command that failed.
        ["Herätys: All doors locked", "off", "failed"],
        ["Herätys: Checking state", "off", "told"],
        // A code without a text of its own.
        ["Herätys: 1", "off", "done"],
        ["Herätys: Jotain uutta", "off", "told"],
    ])("%s, pending %s, is %s", (text, pending, kind) => {
        expect(status(text, pending)).toMatchObject({ kind, name: "wakeup", ownName: "Herätys", text: text.split(": ")[1] });
    });

    it("is named as the integration names it when it isn't one of the car's buttons", () => {
        expect(status("Jokin muu: Suoritettu")).toMatchObject({ kind: "done", name: undefined, ownName: "Jokin muu" });
    });

    it("is told by the texts of Home Assistant's own language, whatever the viewer's is", async () => {
        const start = "component.stellantis_vehicles.entity.sensor.command_status.state.";
        const callWS = vi.fn(() =>
            Promise.resolve({
                resources: { [`${start}0`]: "Suoritettu", "component.stellantis_vehicles.entity.sensor.mileage.name": "Mittarilukema" },
            }),
        );
        const read = await readStatusTexts(home({ language: "en", callWS: callWS as unknown as HomeAssistant["callWS"] }));
        expect(read).toEqual({ "0": "Suoritettu" });
        expect(callWS).toHaveBeenCalledWith(expect.objectContaining({ type: "frontend/get_translations", language: "fi" }));
    });

    const told = (text: string, pending: string, changed: Given["changed"], sent?: SentCommand) => {
        const car = { "sensor.type": "hybrid", "sensor.command_status": text, "binary_sensor.command_pending": pending };
        const hass = home({ car, changed });
        return commandStatus(hass, carEntities(hass, "car"), texts, sent);
    };
    const [EARLIER, SENT, LATER] = ["2026-03-02T05:00:00Z", "2026-03-02T06:00:00Z", "2026-03-02T07:00:00Z"];

    it("isn't named after the one before it while the integration has said nothing of it", () => {
        const times = { "sensor.command_status": EARLIER, "binary_sensor.command_pending": SENT };
        expect(told("Valot: Suoritettu", "on", times)).toEqual({ kind: "sent", ownName: "", text: "", at: Date.parse(SENT) });
        expect(told("Valot: Suoritettu", "on", times, { name: "horn", before: EARLIER, at: 0 })).toMatchObject({
            kind: "sent",
            name: "horn",
        });
    });

    it("has the integration's name once it has one, whatever the card sent", () => {
        const times = { "sensor.command_status": LATER, "binary_sensor.command_pending": SENT };
        const status = told("Valot: Hyväksytty", "on", times, { name: "horn", before: EARLIER, at: 0 });
        expect(status).toMatchObject({ kind: "sent", name: undefined, ownName: "Valot", at: Date.parse(LATER) });
    });

    it("was when the wait ended, when it went as the one before it", () => {
        const times = { "sensor.command_status": EARLIER, "binary_sensor.command_pending": LATER };
        expect(told("Valot: Suoritettu", "off", times)?.at).toBe(Date.parse(LATER));
    });

    it("has no time after Home Assistant has started again", () => {
        const times = { "sensor.type": SENT, "sensor.command_status": SENT, "binary_sensor.command_pending": SENT };
        expect(told("Valot: Suoritettu", "off", times)).toMatchObject({ kind: "done", at: undefined });
    });

    it("is nothing before the first one", () => {
        expect(status("unknown")).toBeUndefined();
        expect(status("unknown", "on")).toMatchObject({ kind: "sent" });
    });
});
