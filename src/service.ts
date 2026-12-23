/** When the car is due for a service, and the day one is booked for. */
import { type CarEntities, numberOf, stateOf } from "./car";
import { dateOf } from "./format";
import type { HassEntity, HomeAssistant } from "./hass";
import { carTime } from "./history";
import { toKm } from "./units";

const DAY_MS = 86_400_000;
/** From here on the service is told in words. Before that it is only a mark. */
const SOON_DAYS = 30;
const SOON_KM = 1000;

/** No service is booked once its day has passed, so removing one sets a day long gone. A helper can't be emptied. */
export const NO_DATE = "1970-01-01";

export interface Service {
    kind: "booked" | "late" | "soon" | "calm";
    /** `2026-12-28` */
    booked?: string;
    /** Days left, or below zero the days it is late. */
    days?: number;
    /** The day it is due by. */
    due?: string;
    /** Kilometres left, or below zero those driven since it was due. */
    km?: number;
}

/** An `input_datetime`'s day, when it is today or later. */
function bookedDate(state: Pick<HassEntity, "state"> | undefined, today: string): string | undefined {
    const [date] = /^\d{4}-\d\d-\d\d/.exec(state?.state ?? "") ?? [];
    return date && date >= today ? date : undefined;
}

/** The date so many days after another, or before it. */
const dayAfter = (date: string, days: number) => new Date(Date.parse(date) + days * DAY_MS).toISOString().slice(0, 10);

export function serviceOf(hass: HomeAssistant, car: CarEntities, helper: string | undefined, now: number): Service | undefined {
    const zone = hass.config?.time_zone;
    const today = dateOf(now, zone);
    const booked = bookedDate(helper ? hass.states[helper] : undefined, today);
    // The car counts the days only when it is awake, so they are from the day it told them and not from today.
    const told = stateOf(hass, car, "sensor.days_before_maintenance");
    const count = numberOf(told);
    const due = count === undefined ? undefined : dayAfter(dateOf(carTime(told?.attributes) ?? now, zone), count);
    const days = due === undefined ? undefined : (Date.parse(due) - Date.parse(today)) / DAY_MS;
    const distance = stateOf(hass, car, "sensor.mileage_before_maintenance");
    const left = numberOf(distance);
    const km = left === undefined ? undefined : toKm(left, distance?.attributes.unit_of_measurement);
    if (!booked && days === undefined && km === undefined) {
        return undefined;
    }
    const late = (days ?? 0) < 0 || (km ?? 0) < 0;
    const soon = (days ?? Infinity) <= SOON_DAYS || (km ?? Infinity) <= SOON_KM;
    return {
        kind: booked ? "booked" : late ? "late" : soon ? "soon" : "calm",
        booked,
        days,
        due,
        km,
    };
}
