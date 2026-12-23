import { afterEach, describe, expect, it, vi } from "vitest";

import { configFromForm } from "../src/editor";
import type { Control, TripsCardConfig } from "../src/types";
import { home } from "./car-home";

const TYPE = "custom:stellantis-trips-card";
const CAR = { "sensor.mileage": "1000", "button.wakeup": "unknown", "button.horn": "unknown" };
const OFFERED: Control[] = ["wakeup", "horn"];

interface Form extends HTMLElement {
    data: Record<string, unknown>;
    schema: { name: string }[];
    computeLabel(field: { name: string }): string;
    computeHelper(field: { name: string }): string | undefined;
}

async function editor(config: Partial<TripsCardConfig> = {}) {
    const element = document.createElement("stellantis-trips-card-editor") as HTMLElement & {
        hass: unknown;
        updateComplete: Promise<boolean>;
        setConfig(config: TripsCardConfig): void;
    };
    const sent = vi.fn<(config: TripsCardConfig) => void>();
    element.addEventListener("config-changed", (event) => sent((event as CustomEvent).detail.config));
    element.hass = home({
        car: CAR,
        states: { "input_datetime.day": ["2026-01-01", { has_date: true }], "input_datetime.hour": ["12:00", {}] },
    });
    element.setConfig({ type: TYPE, ...config });
    document.body.append(element);
    await element.updateComplete;
    const form = element.shadowRoot!.querySelector("ha-form") as Form;
    const change = (value: Record<string, unknown>) =>
        form.dispatchEvent(new CustomEvent("value-changed", { detail: { value: { ...form.data, ...value } } }));
    return { form, sent, change };
}

afterEach(() => {
    document.body.innerHTML = "";
});

describe("the editor", () => {
    it("shows the defaults, and sends a configuration without them", async () => {
        const { form, sent, change } = await editor();
        expect(form.data).toMatchObject({
            icon_mode: "auto",
            show_picture: true,
            line_days: 3,
            bar_days: 14,
            default_tab: "trips",
            device: "car",
            shown: OFFERED,
        });
        change({ show_picture: false });
        expect(sent).toHaveBeenLastCalledWith({ type: TYPE, show_picture: false });
    });

    it("has a label for every field", async () => {
        const { form } = await editor({ icon_mode: "custom", icon: "mdi:van" });
        for (const field of form.schema) {
            expect(form.computeLabel(field)).not.toContain("editor.");
        }
        expect(form.computeHelper({ name: "device" })).toBeUndefined();
        expect(form.computeHelper({ name: "title" })).toContain("auton nimi");
    });

    it("offers the car's own controls and the helpers that hold a date", async () => {
        const { form } = await editor();
        const fields = JSON.stringify(form.schema);
        expect(fields).toContain('"horn"');
        expect(fields).not.toContain('"charging"');
        expect(fields).toContain("input_datetime.day");
        expect(fields).not.toContain("input_datetime.hour");
    });

    it("waits for typing to pause", async () => {
        const { sent, change } = await editor();
        change({ title: "Au" });
        expect(sent).not.toHaveBeenCalled();
        change({ title: "Auto", default_tab: "records" });
        expect(sent).toHaveBeenCalledExactlyOnceWith({ type: TYPE, title: "Auto", default_tab: "records" });
    });
});

describe("the configuration from the form", () => {
    const from = (value: Record<string, unknown>, before: Partial<TripsCardConfig> = {}) =>
        configFromForm({ type: TYPE, ...value }, { type: TYPE, ...before }, OFFERED);

    it("names the controls left out, and keeps those hidden that this car doesn't have", () => {
        expect(from({ shown: ["wakeup"] }).hide_controls).toEqual(["horn"]);
        expect(from({ shown: OFFERED }).hide_controls).toBeUndefined();
        expect(from({ shown: OFFERED }, { hide_controls: ["horn", "charging"] }).hide_controls).toEqual(["charging"]);
    });

    it("keeps a custom icon left empty, and drops the icon of an automatic one", () => {
        expect(from({ icon_mode: "custom", icon: "" })).toEqual({ type: TYPE, icon_mode: "custom" });
        expect(from({ icon_mode: "auto", icon: "mdi:van" })).toEqual({ type: TYPE });
    });

    it("keeps a title of a space, which hides it", () => {
        expect(from({ title: " " }).title).toBe(" ");
        expect(from({ title: "" })).toEqual({ type: TYPE });
    });
});
