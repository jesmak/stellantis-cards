import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { HomeAssistant } from "../src/hass";
import "../src/stellantis-trips-card";
import type { StellantisTripsCard } from "../src/stellantis-trips-card";
import type { TripsCardConfig } from "../src/types";
import { type Given, home, idOf } from "./car-home";

const NOW = Date.parse("2026-03-02T16:00:00Z");
const MINUTE = 60_000;
const MORNING = Date.parse("2026-03-02T06:00:00Z");

/** An odometer's rows, a kilometre a minute from each start. */
function odometer(...drives: [start: number, km: number][]) {
    let km = 1000;
    return drives.flatMap(([start, length]) =>
        Array.from({ length }, (_, i) => {
            const at = start + i * MINUTE;
            return { s: String(++km), lu: at / 1000, a: { "Last updated": new Date(at).toISOString() } };
        }),
    );
}

const CAR: NonNullable<Given["car"]> = {
    "sensor.type": "thermic",
    "sensor.mileage": ["1030", { unit_of_measurement: "km" }],
    "device_tracker.vehicle": "home",
    "binary_sensor.engine": "off",
};

/** One reading asks for the history with its attributes, the one without them, and the statistics. */
const READING = 3;

/** Answers the history and the statistics. `more` has the rows of other entities by their keys, `litres` the fuel by day. */
function answers(
    rows: ReturnType<typeof odometer>,
    days: Record<string, number> = {},
    { more = {}, litres = {} }: { more?: Record<string, { s: string; lu: number }[]>; litres?: Record<string, number> } = {},
) {
    const byDay = (changes: Record<string, number>) =>
        Object.entries(changes).map(([date, change]) => ({ start: Date.parse(`${date}T00:00:00+02:00`), change }));
    return vi.fn((message: Record<string, unknown>) =>
        Promise.resolve(
            message.type === "history/history_during_period"
                ? { [idOf("sensor.mileage")]: rows, ...Object.fromEntries(Object.entries(more).map(([key, its]) => [idOf(key), its])) }
                : { [idOf("sensor.mileage")]: byDay(days), [idOf("sensor.fuel_consumption_total")]: byDay(litres) },
        ),
    );
}

const asked = (mock: ReturnType<typeof answers>) => mock as unknown as HomeAssistant["callWS"];

/** The same, but the history can't be had. */
const withoutHistory = (mock: ReturnType<typeof answers>) =>
    ((message: Record<string, unknown>) =>
        message.type === "history/history_during_period"
            ? Promise.reject(new Error("no recorder"))
            : mock(message)) as unknown as HomeAssistant["callWS"];

/** A plug-in hybrid that tells its fuel, and one driven on both. */
const PLUGIN: Given["car"] = {
    "sensor.type": "hybrid",
    "sensor.mileage": ["1030", { unit_of_measurement: "km" }],
    "sensor.battery": "50",
    "sensor.autonomy": ["20", { unit_of_measurement: "km" }],
    "sensor.fuel": "60",
    "sensor.fuel_consumption_total": ["80", { unit_of_measurement: "L" }],
};
const FUELLED = { "2026-02-25": 40, "2026-02-26": 60 };

const twoTrips = () => odometer([MORNING, 20], [MORNING + 9 * 60 * MINUTE, 10]);

async function settle(element: StellantisTripsCard): Promise<ShadowRoot> {
    for (let i = 0; i < 5; i++) {
        await new Promise((resolve) => setTimeout(resolve));
        await element.updateComplete;
    }
    return element.shadowRoot!;
}

async function card(given: Given, config: Partial<TripsCardConfig> = {}): Promise<[StellantisTripsCard, ShadowRoot, HomeAssistant]> {
    const element = document.createElement("stellantis-trips-card");
    const hass = home({ ...given, callWS: given.callWS ?? (answers(twoTrips()) as unknown as HomeAssistant["callWS"]) });
    element.setConfig({ type: "custom:stellantis-trips-card", ...config });
    element.hass = hass;
    document.body.append(element);
    return [element, await settle(element), hass];
}

/** The same home, where one of the car's states has changed. */
function changed(hass: HomeAssistant, key: string, state: string, at: number): HomeAssistant {
    const [id, time] = [idOf(key), new Date(at).toISOString()];
    return { ...hass, states: { ...hass.states, [id]: { ...hass.states[id]!, state, last_changed: time, last_updated: time } } };
}

const text = (element: Element | null | undefined) => (element?.textContent ?? "").replace(/\s+/g, " ").trim();
const texts = (root: ShadowRoot, selector: string) => [...root.querySelectorAll(selector)].map(text);

beforeEach(() => {
    vi.useFakeTimers({ now: NOW, toFake: ["Date"] });
});

afterEach(() => {
    vi.useRealTimers();
    document.body.innerHTML = "";
});

describe("the header", () => {
    it("has the car's own name unless a title is given", async () => {
        expect(text((await card({ car: CAR }))[1].querySelector(".look-title"))).toBe("Peugeot 3008");
        expect(text((await card({ car: CAR }, { title: "Auto" }))[1].querySelector(".look-title"))).toBe("Auto");
    });

    it("tells where the car is and since when, or that it is driving", async () => {
        const [, parked] = await card({ car: CAR });
        expect(text(parked.querySelector(".look-sub"))).toBe("Koti, klo 17.09 alkaen");
        const [, driving] = await card({ car: { ...CAR, "binary_sensor.engine": "on" }, at: "2026-03-02T15:50:00Z" });
        expect(text(driving.querySelector(".look-sub"))).toBe("Ajossa klo 17.50 alkaen");
    });

    it("tells since when only when that isn't since Home Assistant started", async () => {
        const at = "2026-03-02T06:00:00Z";
        const line = async (car: Given["car"], changed?: Given["changed"]) =>
            text((await card({ car, callWS: asked(answers([])), at, changed }))[1].querySelector(".look-sub"));
        expect(await line(CAR)).toBe("Koti, klo 8.00 alkaen");
        expect(await line(CAR, { "sensor.type": "2026-03-02T05:59:57Z" })).toBe("Koti");
        expect(await line({ ...CAR, "binary_sensor.engine": "on" }, { "sensor.type": at })).toBe("Ajossa");
    });

    it("tells the driving by the odometer on a car that has no sensor for it", async () => {
        const bare = { "sensor.type": "thermic", "sensor.mileage": CAR["sensor.mileage"], "device_tracker.vehicle": "home" };
        const callWS = asked(answers(odometer([MORNING, 20], [NOW - 8 * MINUTE, 8])));
        const [element, root] = await card({ car: bare, callWS });
        const line = () => text(root.querySelector(".look-sub"));
        expect(line()).toBe("Ajossa klo 17.51 alkaen");
        // One that has it and tells that it is off is parked, however lately it moved.
        const [, parked] = await card({ car: CAR, callWS });
        expect(text(parked.querySelector(".look-sub"))).toBe("Koti, klo 17.59 alkaen");
        vi.setSystemTime(NOW + 12 * MINUTE);
        element.requestUpdate();
        await settle(element);
        expect(line()).toBe("Koti, klo 17.59 alkaen");
    });

    it("tells an open door and an unlocked car before the place", async () => {
        const [, root] = await card({ car: { ...CAR, "binary_sensor.door_trunk": "on", "binary_sensor.doors": "on" } });
        expect(text(root.querySelector(".look-sub"))).toBe("Takaluukku auki · lukitsematta · Koti");
    });

    it("has the custom icon, and none when it is left empty", async () => {
        const icon = async (config: Partial<TripsCardConfig>) =>
            (await card({ car: CAR }, config))[1].querySelector(".look-disc ha-icon")?.getAttribute("icon");
        expect(await icon({})).toBe("mdi:car");
        expect(await icon({ icon: "mdi:van" })).toBe("mdi:van");
        expect(await icon({ icon_mode: "custom" })).toBeUndefined();
    });

    it("opens the remote control from the picture only when it holds something", async () => {
        const car = { ...CAR, "device_tracker.vehicle": ["home", { entity_picture: "/car.png" }] as [string, Record<string, unknown>] };
        expect((await card({ car }))[1].querySelector(".picture")).not.toBeNull();
        expect((await card({ car }))[1].querySelector(".remote")).toBeNull();
        const commands = { ...car, "button.wakeup": "unknown" };
        expect((await card({ car: commands }))[1].querySelector(".remote .picture")).not.toBeNull();
        expect((await card({ car: commands }, { show_picture: false }))[1].querySelector(".remote.bare")).not.toBeNull();
        expect((await card({ car: commands }, { hide_controls: ["wakeup"] }))[1].querySelector(".remote")).toBeNull();
    });
});

describe("the tiles", () => {
    const tiles = (root: ShadowRoot) => [...root.querySelectorAll(".mini")];

    it("have bars of two weeks and lines of three days, or of the days set for each", async () => {
        const bars = async (config?: Partial<TripsCardConfig>) =>
            tiles((await card({ car: CAR }, config))[1]).map((tile) => tile.querySelectorAll(".mini-bars > div").length);
        expect(await bars()).toEqual([0, 0, 14, 14]);
        expect(await bars({ bar_days: 3 })).toEqual([0, 0, 3, 3]);
        expect(await bars({ line_days: 5 })).toEqual([0, 0, 14, 14]);
        const month = odometer([NOW - 20 * 24 * 60 * MINUTE, 5], [MORNING, 20]);
        const [, few] = await card({ car: CAR, callWS: asked(answers(month)) }, { bar_days: 3 });
        expect(text(tile(few, "trips")?.querySelector(".sub"))).toBe("3 pv");
        const lines = async (config?: Partial<TripsCardConfig>) =>
            tiles((await card({ car: PLUGIN }, config))[1])[0]
                .querySelector("[data-tip]")
                ?.getAttribute("data-tip");
        expect(await lines()).toContain("pe 27.2.");
        expect(await lines({ line_days: 5, bar_days: 3 })).toContain("ke 25.2.");
    });

    it("have lines at the quarters, and at the midnights of a curve", async () => {
        const full = [{ s: "80", lu: (NOW - 100 * 60 * MINUTE) / 1000 }];
        const more = { "sensor.autonomy": full, "sensor.fuel": full, "sensor.battery": full };
        const [, root] = await card({ car: PLUGIN, callWS: asked(answers(twoTrips(), {}, { more })) }, { line_days: 3 });
        for (const tile of tiles(root)) {
            expect(tile.querySelectorAll(".line")).toHaveLength(4);
        }
        // From 18.00 on Friday to 18.00 on Monday, in Finland.
        const nights = [...tiles(root)[0].querySelectorAll<HTMLElement>(".night")].map((night) => parseFloat(night.style.left));
        expect(nights).toEqual([8.3, 41.7, 75]);
    });

    const tile = (root: ShadowRoot, key: string) => root.querySelector(`.tile[data-tile="${key}"]`);

    it("start a curve from what was in force when the days began", async () => {
        const hoursAgo = (hours: number, s: string) => ({ s, lu: (NOW - hours * 60 * MINUTE) / 1000 });
        const range = [hoursAgo(100, "10"), hoursAgo(80, "30"), hoursAgo(36, "20")];
        const callWS = asked(answers(twoTrips(), {}, { more: { "sensor.autonomy": range } }));
        const [, root] = await card({ car: PLUGIN, callWS }, { line_days: 3 });
        // The last value from before the three days, over the whole height, and then the one halfway.
        expect(tile(root, "range")!.querySelector("path[stroke]")?.getAttribute("d")).toBe("M0.0 0.0H500.0V33.3H1000");
    });

    it("correct the battery's level by the electric range in the figure too", async () => {
        const car = { ...PLUGIN, "sensor.battery": "67", "sensor.autonomy": "0", "sensor.battery_residual": "8" };
        const battery = tile((await card({ car }))[1], "battery");
        expect(text(battery?.querySelector(".value"))).toBe("0 %");
        expect(text(battery?.querySelector(".sub"))).toBe("");
    });

    it("keep the range known before a zero until that has lasted", async () => {
        const [KM, zeroAt] = [{ unit_of_measurement: "km" }, NOW - MINUTE];
        const car: Given["car"] = { ...PLUGIN, "sensor.autonomy": ["0", KM], "sensor.fuel_autonomy": ["180", KM] };
        const range = [
            { s: "30", lu: (NOW - 60 * MINUTE) / 1000 },
            { s: "0", lu: zeroAt / 1000 },
        ];
        const callWS = asked(answers(twoTrips(), {}, { more: { "sensor.autonomy": range } }));
        const [element, root] = await card({ car, callWS, changed: { "sensor.autonomy": new Date(zeroAt).toISOString() } });
        const shown = () => [".value", ".sub"].map((part) => text(tile(root, "range")?.querySelector(part)));
        expect(shown()).toEqual(["210 km", "sähköllä 30 km"]);
        vi.setSystemTime(NOW + 2 * MINUTE);
        element.requestUpdate();
        await settle(element);
        expect(shown()).toEqual(["180 km", "sähköllä 0 km"]);
    });

    it("keep the last range seen before a zero, though the history was read before it", async () => {
        const KM = { unit_of_measurement: "km" };
        const car: Given["car"] = { ...PLUGIN, "sensor.autonomy": ["5", KM], "sensor.fuel_autonomy": ["180", KM] };
        const range = [{ s: "5", lu: (NOW - 60 * MINUTE) / 1000 }];
        const callWS = asked(answers(twoTrips(), {}, { more: { "sensor.autonomy": range } }));
        const [element, root, hass] = await card({ car, callWS });
        element.hass = changed(hass, "sensor.autonomy", "40", NOW);
        await settle(element);
        element.hass = changed(hass, "sensor.autonomy", "0", NOW);
        await settle(element);
        expect(text(tile(root, "range")?.querySelector(".sub"))).toBe("sähköllä 40 km");
    });

    it("draw a zero that has lasted without waiting for something else to change", async () => {
        const KM = { unit_of_measurement: "km" };
        const zeroAt = NOW - MINUTE;
        const range = [
            { s: "20", lu: (NOW - 60 * MINUTE) / 1000 },
            { s: "0", lu: zeroAt / 1000 },
        ];
        const callWS = asked(answers(twoTrips(), {}, { more: { "sensor.autonomy": range } }));
        const times = { "sensor.autonomy": new Date(zeroAt).toISOString() };
        const [element, root] = await card({ car: { ...PLUGIN, "sensor.autonomy": ["0", KM] }, callWS, changed: times }, { line_days: 1 });
        const last = () => [...tile(root, "range")!.querySelectorAll("[data-tip]")].at(-1)?.getAttribute("data-tip");
        expect(last()).toContain("sähköllä 20 km");
        vi.setSystemTime(NOW + 10 * MINUTE);
        element.requestUpdate();
        await settle(element);
        expect(last()).toContain("sähköllä 0 km");
    });

    it("tell a plug-in hybrid's range only when both the battery's and the tank's are known", async () => {
        const range = async (car: Given["car"]) => text(tile((await card({ car }))[1], "range")?.querySelector(".value"));
        expect(await range({ ...PLUGIN, "sensor.fuel_autonomy": ["400", { unit_of_measurement: "km" }] })).toBe("420 km");
        expect(await range({ ...PLUGIN, "sensor.fuel_autonomy": "unavailable" })).toBe("–");
    });

    it("say nothing in place of a history that can't be read, and that the charts have no data", async () => {
        const fuelled = answers([], FUELLED, { litres: { "2026-02-25": 2, "2026-02-26": 3 } });
        const free = tile((await card({ car: PLUGIN, callWS: withoutHistory(fuelled) }))[1], "free");
        expect([text(free?.querySelector(".value")), text(free?.querySelector(".sub"))]).toEqual(["–", ""]);
        expect(text(free?.querySelector(".look-message"))).toBe("Ei tietoja");
        expect(free?.querySelector("[data-tip]")?.getAttribute("data-tip")).toContain("ei tietoja");

        const trips = tile((await card({ car: CAR, callWS: withoutHistory(answers([], FUELLED)) }))[1], "trips");
        expect([text(trips?.querySelector(".value")), text(trips?.querySelector(".sub"))]).toEqual(["–", ""]);
    });

    it("count a trip on the day it was in Home Assistant, whatever the viewer's zone is", async () => {
        const noon = Date.parse("2026-03-02T12:00:00Z");
        const hass = home({ car: CAR, callWS: asked(answers(odometer([noon, 10]))) });
        const element = document.createElement("stellantis-trips-card");
        element.setConfig({ type: "custom:stellantis-trips-card" });
        // It is already the 3rd in Auckland.
        element.hass = { ...hass, locale: { ...hass.locale, time_zone: "local" }, config: { time_zone: "Pacific/Auckland" } };
        document.body.append(element);
        const bars = [...tile(await settle(element), "trips")!.querySelectorAll("[data-tip]")].map((bar) => bar.getAttribute("data-tip"));
        expect(bars.at(-1)).toBe("ti 3.3.\n1 matka\n9,0 km");
    });

    it("take only a whole number of days from 1 to 14", () => {
        const element = document.createElement("stellantis-trips-card");
        for (const key of ["line_days", "bar_days"]) {
            for (const days of [0, 15, 2.5, "7"]) {
                expect(() => element.setConfig({ type: "custom:stellantis-trips-card", [key]: days })).toThrow(key);
            }
        }
    });
});

describe("the trips", () => {
    it("are under their day, the last first", async () => {
        const [, root] = await card({ car: CAR });
        expect(text(root.querySelector(".day-head"))).toContain("Tänään");
        expect(texts(root, ".trip .times")).toEqual(["16.59–17.09", "8.00–8.19"]);
    });

    it("leave the one going on out of the list, on a row of its own", async () => {
        const rows = odometer([MORNING, 20], [NOW - 8 * MINUTE, 8]);
        const [, root] = await card({
            car: { ...CAR, "binary_sensor.engine": "on" },
            callWS: answers(rows) as unknown as HomeAssistant["callWS"],
        });
        expect(text(root.querySelector(".trip-row.now"))).toContain("Ajossa");
        expect(texts(root, ".trip .times")).toEqual(["8.00–8.19"]);
    });

    it("open and close a trip's profile", async () => {
        const [element, root] = await card({ car: CAR });
        const trip = () => root.querySelector<HTMLElement>(".trip")!;
        trip().click();
        await settle(element);
        expect(trip().getAttribute("aria-expanded")).toBe("true");
        expect(root.querySelector(".profile")).not.toBeNull();
        trip().click();
        await settle(element);
        expect(trip().getAttribute("aria-expanded")).toBe("false");
    });

    it("are on electricity when no fuel was used, and otherwise have their consumption", async () => {
        const fuel = [
            { s: "80", lu: (MORNING - MINUTE) / 1000 },
            { s: "80.9", lu: (MORNING + 9.1 * 60 * MINUTE) / 1000 },
        ];
        const statistics = answers(twoTrips(), FUELLED, {
            more: { "sensor.fuel_consumption_total": fuel },
            litres: { "2026-02-25": 2, "2026-02-26": 3 },
        });
        const [, root] = await card({ car: PLUGIN, callWS: asked(statistics) });
        expect(texts(root, ".trip .use")).toEqual(["9,0 l/100 km", "sähköllä"]);
        expect(root.querySelector(".day-head span")?.getAttribute("title")).toBe("29,0 km · 3,1 l/100 km");
        // An engine that ran for a second is 0.0 l/100 km, which is no fuel either.
        fuel[1] = { s: "80.004", lu: fuel[1].lu };
        const [, barely] = await card({ car: PLUGIN, callWS: asked(statistics) });
        expect(texts(barely, ".trip .use")).toEqual(["sähköllä", "sähköllä"]);
    });

    it("say when there are none", async () => {
        const [, none] = await card({ car: CAR, callWS: asked(answers([])) });
        expect(text(none.querySelector(".tab-body"))).toBe("Ei matkoja viime päiviltä");
    });
});

it("says on every tab when its data can't be had", async () => {
    for (const tab of ["trips", "distance", "records"] as const) {
        const [, root] = await card({ car: CAR, callWS: () => Promise.reject(new Error("no recorder")) }, { default_tab: tab });
        expect(text(root.querySelector(".tab-body"))).toBe("Auton tiedot eivät ole juuri nyt saatavilla");
    }
});

it("says so only on the tabs whose data can't be had", async () => {
    const failed = "Auton tiedot eivät ole juuri nyt saatavilla";
    const body = async (tab: "trips" | "distance") => {
        const callWS = withoutHistory(answers([], FUELLED));
        return text((await card({ car: CAR, callWS }, { default_tab: tab }))[1].querySelector(".tab-body"));
    };
    expect(await body("trips")).toBe(failed);
    expect(await body("distance")).toContain("Ajettu");
});

it("makes no new formatters for a redraw, as each takes long to make", async () => {
    const [element] = await card({ car: CAR });
    const made = [
        vi.spyOn(Intl, "DateTimeFormat"),
        vi.spyOn(Intl, "NumberFormat"),
        vi.spyOn(Date.prototype, "toLocaleDateString"),
        vi.spyOn(Date.prototype, "toLocaleString"),
    ];
    element.requestUpdate();
    await element.updateComplete;
    expect(made.map((spy) => spy.mock.calls.length)).toEqual([0, 0, 0, 0]);
    vi.restoreAllMocks();
});

describe("reading the history", () => {
    it("waits until the recorder has written what changed", async () => {
        const callWS = answers(twoTrips());
        const [element, , hass] = await card({ car: CAR, callWS: asked(callWS) });
        const at = NOW + 5 * MINUTE;
        vi.setSystemTime(at + 1000);
        element.hass = changed(hass, "device_tracker.vehicle", "Kauppa", at);
        await settle(element);
        expect(callWS).toHaveBeenCalledTimes(READING);
        vi.setSystemTime(at + 11_000);
        element.requestUpdate();
        await settle(element);
        expect(callWS.mock.calls.length).toBeGreaterThan(READING);
    });

    it("happens again after a change that came just before the first time", async () => {
        const callWS = answers(twoTrips());
        const times = { "device_tracker.vehicle": new Date(NOW - 2000).toISOString() };
        const [element] = await card({ car: CAR, callWS: asked(callWS), changed: times });
        expect(callWS).toHaveBeenCalledTimes(READING);
        vi.setSystemTime(NOW + 3 * MINUTE);
        element.requestUpdate();
        await settle(element);
        expect(callWS.mock.calls.length).toBeGreaterThan(READING);
    });

    it("has today's fuel when it comes after the kilometres, within the same hour", async () => {
        const litres = (s: string, at: number) => ({ s, lu: at / 1000 });
        const fuel = [litres("80", MORNING - 60 * MINUTE)];
        const more = { "sensor.fuel_consumption_total": fuel };
        const callWS = asked(answers(odometer([MORNING, 20], [NOW - 14 * MINUTE, 10]), {}, { more }));
        vi.setSystemTime(NOW + 5 * MINUTE);
        const [element, root, hass] = await card({ car: PLUGIN, callWS }, { default_tab: "distance" });
        const today = () =>
            [...root.querySelectorAll(".bar[data-tip]")].map((bar) => bar.getAttribute("data-tip")).find((tip) => tip?.includes("2.3."));
        expect(today()).toContain("sähköllä");
        fuel.push(litres("81.5", NOW - 4 * MINUTE));
        vi.setSystemTime(NOW + 9 * MINUTE);
        element.hass = changed(hass, "sensor.mileage", "1030", NOW + 8 * MINUTE);
        await settle(element);
        expect(today()).toContain("l/100 km");
    });

    const newer = (hass: HomeAssistant, updated: string): HomeAssistant => {
        const id = idOf("sensor.mileage");
        return { ...hass, states: { ...hass.states, [id]: { ...hass.states[id]!, last_updated: updated } } };
    };

    it("asks for the statistics only once Home Assistant has made new ones", async () => {
        const callWS = answers(twoTrips());
        const asks = () => {
            const days = callWS.mock.calls.filter(([message]) => message.type === "recorder/statistics_during_period").length;
            return [callWS.mock.calls.length - days, days];
        };
        vi.setSystemTime(NOW + 5 * MINUTE);
        const [element, , hass] = await card({ car: CAR, callWS: asked(callWS) });
        expect(asks()).toEqual([2, 1]);
        for (const [after, expected] of [
            [10, [4, 1]],
            [60.5, [6, 1]],
            [63, [8, 2]],
        ] as [number, number[]][]) {
            vi.setSystemTime(NOW + after * MINUTE);
            element.hass = newer(hass, new Date(NOW + (after - 0.25) * MINUTE).toISOString());
            await settle(element);
            expect(asks()).toEqual(expected);
        }
    });

    it("asks again for the statistics alone when only they failed", async () => {
        const callWS = answers(twoTrips());
        const working = callWS.getMockImplementation()!;
        const statistics = (message: Record<string, unknown>) => message.type === "recorder/statistics_during_period";
        callWS.mockImplementation((message) => (statistics(message) ? Promise.reject(new Error("starting")) : working(message)));
        vi.setSystemTime(NOW + 5 * MINUTE);
        const [element] = await card({ car: CAR, callWS: asked(callWS) });
        const asks = () => callWS.mock.calls.filter(([message]) => statistics(message)).length;
        expect(asks()).toBe(1);
        vi.setSystemTime(NOW + 8 * MINUTE);
        element.requestUpdate();
        await settle(element);
        expect(asks()).toBe(2);
    });

    it("is tried again soon after it failed, though the car has nothing new", async () => {
        const callWS = answers(twoTrips());
        for (let i = 0; i < READING; i++) {
            callWS.mockRejectedValueOnce(new Error("starting"));
        }
        const [element, root] = await card({ car: CAR, callWS: asked(callWS) });
        expect(texts(root, ".trip .times")).toHaveLength(0);
        vi.setSystemTime(NOW + MINUTE);
        element.requestUpdate();
        await settle(element);
        expect(callWS).toHaveBeenCalledTimes(READING);
        vi.setSystemTime(NOW + 3 * MINUTE);
        element.requestUpdate();
        await settle(element);
        expect(texts(root, ".trip .times")).toHaveLength(2);
    });

    it("happens again when the car has something new, but not right away, and keeps what it has when it fails", async () => {
        const callWS = answers(twoTrips());
        const [element, root, hass] = await card({ car: CAR, callWS: callWS as unknown as HomeAssistant["callWS"] });
        expect(callWS).toHaveBeenCalledTimes(READING);
        element.hass = newer(hass, "2026-03-02T16:00:30Z");
        await settle(element);
        expect(callWS).toHaveBeenCalledTimes(READING);

        callWS.mockRejectedValue(new Error("restarting"));
        vi.setSystemTime(NOW + 3 * MINUTE);
        element.hass = newer(hass, "2026-03-02T16:02:45Z");
        await settle(element);
        expect(callWS).toHaveBeenCalledTimes(2 * READING);
        expect(texts(root, ".trip .times")).toHaveLength(2);
    });

    it("starts over for another car", async () => {
        const [element, root, hass] = await card({ car: CAR });
        expect(root.querySelector(".trip")).not.toBeNull();
        const id = "sensor.toinen_mittarilukema";
        element.hass = {
            ...hass,
            states: { ...hass.states, [id]: { ...hass.states[idOf("sensor.mileage")]!, entity_id: id } },
            entities: { ...hass.entities, [id]: { ...hass.entities![idOf("sensor.mileage")]!, entity_id: id, device_id: "other" } },
            callWS: () => new Promise(() => {}),
        };
        element.setConfig({ type: "custom:stellantis-trips-card", device: "other" });
        await settle(element);
        expect(root.querySelector(".tabs")).not.toBeNull();
        expect(root.querySelector(".trip")).toBeNull();
    });
});

describe("the tabs", () => {
    it("start from the one set and change with a click", async () => {
        const days = { "2026-02-27": 40, "2026-02-28": 60, "2026-03-01": 0 };
        const [element, root] = await card(
            { car: CAR, callWS: answers(twoTrips(), days) as unknown as HomeAssistant["callWS"] },
            { default_tab: "records" },
        );
        expect(text(root.querySelector(".records"))).toContain("Pisin ajopäivä 60 km 28.2.2026");
        root.querySelector<HTMLElement>(".tabs button:nth-child(2)")!.click();
        await settle(element);
        expect(root.querySelector(".tabs button.on")?.getAttribute("aria-label")).toBe("Kilometrit");
        // The day's statistics aren't there yet, so today is from its trips.
        expect(text(root.querySelector(".three .tile"))).toBe("Ajettu 29 km");
    });
});

it("tells no kilometres when not a single day is known", async () => {
    const [element, root] = await card({ car: CAR, callWS: asked(answers([])) }, { default_tab: "distance" });
    const values = () => texts(root, ".three .value");
    expect(values()).toEqual(["–", "–", "–"]);
    expect(text(root.querySelector(".plot .look-message"))).toBe("Ei tietoja");
    root.querySelector<HTMLElement>(".look-pill:nth-child(3)")!.click();
    await settle(element);
    expect(values()).toEqual(["–", "–", "–"]);
});

it("counts the share on electricity from the days whose fuel is known", async () => {
    const days = { "2026-02-24": 30, "2026-02-25": 40, "2026-02-26": 60, "2026-02-27": 50 };
    const callWS = asked(answers([], days, { litres: { "2026-02-24": 1, "2026-02-25": 2, "2026-02-26": 0 } }));
    const [element, root] = await card({ car: PLUGIN, callWS }, { default_tab: "distance" });
    root.querySelector<HTMLElement>(".look-pill:nth-child(3)")!.click();
    await settle(element);
    expect(texts(root, ".three .value")).toEqual(["1 päivää", "3", "50 %"]);
});

it("has the green of electricity in words where no fuel has no figure", async () => {
    const car: Given["car"] = {
        ...PLUGIN,
        "sensor.mileage": ["1030", { unit_of_measurement: "mi" }],
        "sensor.fuel_consumption_total": ["80", { unit_of_measurement: "gal" }],
    };
    const callWS = asked(answers([], FUELLED, { litres: { "2026-02-25": 2, "2026-02-26": 3 } }));
    const [, root] = await card({ car, callWS }, { default_tab: "distance" });
    expect(text(root.querySelector(".look-legend"))).toBe("sähköllä29,4 mpg");
});

it("doesn't take a gap's kilometres for one day's", async () => {
    // Nothing is known from the 2nd to the 9th.
    const days = { "2026-02-27": 10, "2026-02-28": 20, "2026-03-01": 30, "2026-03-10": 400, "2026-03-11": 50 };
    vi.setSystemTime(Date.parse("2026-03-11T16:00:00Z"));
    const [, root] = await card({ car: CAR, callWS: asked(answers([], days)) }, { default_tab: "distance" });
    expect(texts(root, ".three .tile")).toEqual(["Ajettu 480 km", "Päivässä 40 km", "Pisin ajopäivä 50 km"]);
    const gap = [...root.querySelectorAll(".bar[data-tip]")].map((bar) => bar.getAttribute("data-tip")).find((tip) => tip?.includes("400"));
    expect(gap).toContain("400,0 km katkon jälkeen");
});

describe("the service", () => {
    const due = { ...CAR, "sensor.days_before_maintenance": "-22" };

    it("is a pill in words when it is late or booked, and a mark when it isn't soon", async () => {
        expect(text((await card({ car: due }))[1].querySelector(".service"))).toBe("22 pv myöhässä");
        const today = { ...CAR, "sensor.days_before_maintenance": "0" };
        expect(text((await card({ car: today }))[1].querySelector(".service"))).toBe("tänään");
        const calm = (await card({ car: { ...CAR, "sensor.days_before_maintenance": "200" } }))[1].querySelector(".service");
        expect(text(calm)).toBe("");
        expect(calm?.getAttribute("aria-label")).toBe("Huolto");
        expect((await card({ car: CAR }))[1].querySelector(".service")).toBeNull();
    });

    it("saves the day chosen on the card, and removes it", async () => {
        const callService = vi.fn(() => Promise.resolve());
        const states: Given["states"] = { "input_datetime.service": ["2026-03-09", { has_date: true }] };
        const [, root] = await card({ car: due, states, callService }, { service_entity: "input_datetime.service" });
        expect(text(root.querySelector(".service"))).toBe("ma 9.3.");
        const input = root.querySelector<HTMLInputElement>(".popup input")!;
        expect(input.value).toBe("2026-03-09");
        input.value = "2026-03-12";
        root.querySelector<HTMLElement>(".popup .filled")!.click();
        root.querySelector<HTMLElement>(".popup .plain")!.click();
        const target = { entity_id: "input_datetime.service" };
        expect(callService.mock.calls).toEqual([
            ["input_datetime", "set_datetime", { date: "2026-03-12" }, target],
            ["input_datetime", "set_datetime", { date: "1970-01-01" }, target],
        ]);
    });

    it("has no date to set without a helper that holds one", async () => {
        expect((await card({ car: due }))[1].querySelector(".popup input")).toBeNull();
        const states: Given["states"] = { "input_datetime.service": ["12:00:00", { has_date: false }] };
        expect(
            (await card({ car: due, states }, { service_entity: "input_datetime.service" }))[1].querySelector(".popup input"),
        ).toBeNull();
    });
});

describe("the remote control", () => {
    const commands = { ...CAR, "button.wakeup": "unknown", "button.doors_unlock": "unknown" };

    async function open(car: Given["car"], callService: Given["callService"] = () => Promise.resolve()) {
        const [element, root, hass] = await card({ car, callService });
        root.querySelector<HTMLElement>(".remote")!.click();
        await settle(element);
        const button = (at: number) => root.querySelectorAll<HTMLButtonElement>(".command")[at];
        return { element, root, hass, button };
    }

    it("sends a command", async () => {
        const callService = vi.fn(() => Promise.resolve());
        const { button } = await open(commands, callService);
        button(0).click();
        expect(callService).toHaveBeenCalledWith("button", "press", {}, { entity_id: idOf("button.wakeup") }, false);
    });

    it("asks before unlocking", async () => {
        const callService = vi.fn(() => Promise.resolve());
        const { element, button } = await open(commands, callService);
        button(1).click();
        await settle(element);
        expect(callService).not.toHaveBeenCalled();
        expect(text(button(1))).toBe("Varmista");
        button(1).click();
        expect(callService).toHaveBeenCalledWith("button", "press", {}, { entity_id: idOf("button.doors_unlock") }, false);
    });

    it("keeps an unsaved charging time when a press in its field ends beside the dialog", async () => {
        const { element, root } = await open({ ...CAR, "time.battery_charging_start": "22:00:00" });
        const dialog = root.querySelector("dialog")!;
        const field = root.querySelector<HTMLInputElement>("dialog input[type=time]")!;
        field.value = "06:30";
        field.dispatchEvent(new Event("input"));
        const press = (target: HTMLElement, clientX: number) =>
            target.dispatchEvent(new PointerEvent("pointerdown", { clientX, bubbles: true }));
        press(field, 0);
        dialog.dispatchEvent(new MouseEvent("click", { clientX: 50 }));
        await settle(element);
        expect(dialog.open).toBe(true);
        expect(field.value).toBe("06:30");
        press(dialog, 50);
        dialog.dispatchEvent(new MouseEvent("click", { clientX: 50 }));
        expect(dialog.open).toBe(false);
    });

    it("tells why a command wasn't taken", async () => {
        const { element, root, button } = await open(commands, () => Promise.reject(new Error("Toinen komento on kesken")));
        button(0).click();
        await settle(element);
        expect(text(root.querySelector(".status"))).toContain("Toinen komento on kesken");
        expect(button(0).disabled).toBe(false);
    });

    it("tells the command it sent and not the one before it", async () => {
        const car = { ...commands, "sensor.command_status": "Valot: Suoritettu", "binary_sensor.command_pending": "off" };
        const { element, root, hass, button } = await open(car);
        button(0).click();
        await settle(element);
        const id = idOf("binary_sensor.command_pending");
        const pending = { ...hass.states[id]!, state: "on", last_changed: "2026-03-02T16:00:00Z" };
        element.hass = { ...hass, states: { ...hass.states, [id]: pending } };
        await settle(element);
        expect(text(root.querySelector(".status span"))).toBe("Herätys, yhdistetään autoon");
    });

    it("doesn't tell a setting sent long ago as another's command", async () => {
        const car = { ...commands, "sensor.command_status": "Valot: Suoritettu", "binary_sensor.command_pending": "off" };
        const { element, root, hass, button } = await open(car);
        button(0).click();
        await settle(element);
        vi.setSystemTime(NOW + 60 * MINUTE);
        element.hass = changed(hass, "binary_sensor.command_pending", "on", NOW + 60 * MINUTE);
        await settle(element);
        expect(text(root.querySelector(".status span"))).toBe("Yhdistetään autoon");
    });

    it("forgets the command it sent once the wait for it is over", async () => {
        const car = { ...commands, "sensor.command_status": "Valot: Suoritettu", "binary_sensor.command_pending": "off" };
        const { element, root, hass, button } = await open(car);
        button(0).click();
        for (const [state, minute] of [
            ["on", 0],
            ["off", 1],
            ["on", 1.5],
        ] as [string, number][]) {
            await settle(element);
            element.hass = changed(hass, "binary_sensor.command_pending", state, NOW + minute * MINUTE);
        }
        await settle(element);
        expect(text(root.querySelector(".status span"))).toBe("Yhdistetään autoon");
    });

    it("takes no other command while one is on its way", async () => {
        const { root, button } = await open({ ...commands, "binary_sensor.command_pending": "on" });
        expect(button(0).disabled).toBe(true);
        expect(root.querySelector(".status.sent")).not.toBeNull();
    });

    it("sends the charging's start only when it is saved, as each change would be a command to the car", async () => {
        const callService = vi.fn(() => Promise.resolve());
        const { element, root } = await open({ ...CAR, "time.battery_charging_start": "22:00:00" }, callService);
        const input = root.querySelector<HTMLInputElement>('input[type="time"]')!;
        expect(input.value).toBe("22:00");
        input.value = "23:30";
        input.dispatchEvent(new Event("input"));
        await settle(element);
        expect(callService).not.toHaveBeenCalled();
        root.querySelector<HTMLElement>(".setting .filled")!.click();
        const target = { entity_id: idOf("time.battery_charging_start") };
        expect(callService).toHaveBeenCalledWith("time", "set_value", { time: "23:30:00" }, target, false);
    });

    describe("the limit's slider", () => {
        const limited = { ...CAR, "number.battery_charging_limit": ["80", { min: 50, max: 100, step: 5 }] } as Given["car"];

        /** A press at 100 px of a slider of 216, whose thumb has 200 px to go, and then what the pointer does. */
        async function drag(pointerType: string, ...moves: [type: string, x: number][]) {
            const callService = vi.fn(() => Promise.resolve());
            const { element, root } = await open(limited, callService);
            const slider = root.querySelector<HTMLElement>(".slider")!;
            const input = slider.querySelector("input")!;
            slider.setPointerCapture = () => {};
            input.getBoundingClientRect = () => ({ left: 0, width: 216 }) as DOMRect;
            const move = (type: string, clientX: number) =>
                slider.dispatchEvent(new PointerEvent(type, { clientX, pointerType, bubbles: true }));
            for (const [type, clientX] of [["pointerdown", 100], ...moves] as [string, number][]) {
                move(type, clientX);
            }
            await settle(element);
            return { shown: text(root.querySelector(".setting-value")), callService, move };
        }

        it("goes where the mouse presses or drags it", async () => {
            expect((await drag("mouse")).shown).toBe("75 %");
            expect((await drag("mouse", ["pointermove", 170], ["pointerup", 170])).shown).toBe("90 %");
            expect((await drag("mouse", ["pointermove", 900])).shown).toBe("100 %");
        });

        it("is sent once it stands still, and only once", async () => {
            const { callService, move } = await drag("mouse", ["pointermove", 130], ["pointermove", 170]);
            vi.useFakeTimers({ now: NOW, toFake: ["Date", "setTimeout", "clearTimeout"] });
            move("pointerup", 170);
            vi.advanceTimersByTime(500);
            expect(callService).not.toHaveBeenCalled();
            vi.advanceTimersByTime(5000);
            const target = { entity_id: idOf("number.battery_charging_limit") };
            expect(callService.mock.calls).toEqual([["number", "set_value", { value: 90 }, target, false]]);
        });

        it("doesn't follow a touch that scrolls the page", async () => {
            expect((await drag("touch", ["pointermove", 104], ["pointerup", 104])).shown).toBe("80 %");
            expect((await drag("touch", ["pointermove", 170])).shown).toBe("90 %");
            expect((await drag("touch", ["pointermove", 170], ["pointercancel", 170])).shown).toBe("80 %");
        });
    });
});

it("says when there is no car, under the title and the icon the user gave", async () => {
    const shown = async (config: Partial<TripsCardConfig>) => {
        const [, root] = await card({}, config);
        return [text(root.querySelector("ha-card")), root.querySelector(".look-disc ha-icon")?.getAttribute("icon")];
    };
    expect(await shown({})).toEqual(["Stellantis Vehicles -integraatiossa ei ole autoa", "mdi:car"]);
    expect(await shown({ device: "gone", title: "Auto", icon: "mdi:van" })).toEqual(["Auto Autoa ei löydy", "mdi:van"]);
    expect(await shown({ icon_mode: "custom" })).toEqual(["Stellantis Vehicles -integraatiossa ei ole autoa", undefined]);
});

it.each([
    ["device", 5],
    ["title", 5],
    ["icon_mode", "big"],
    ["icon_color", "yes"],
    ["default_tab", "fuel"],
    ["hide_controls", ["windows"]],
    ["hide_controls", "horn"],
    ["service_entity", "sensor.next_service"],
])("refuses %s: %s", (key, value) => {
    const element = document.createElement("stellantis-trips-card");
    expect(() => element.setConfig({ type: "custom:stellantis-trips-card", [key]: value })).toThrow(key);
});
