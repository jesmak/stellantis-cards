/** Made-up histories of a made-up car, in the shapes Home Assistant answers with. */
import type { CarHistory } from "../src/history";

const MORNING = Date.parse("2026-03-02T06:00:00Z");
export const minutes = (count: number) => MORNING + count * 60_000;

/** An odometer that stood at 1,000 km and then went on by each number of kilometres, a minute apart from `start`. */
export function driven(steps: number[], start = 0, from = 1000): CarHistory["odometer"] {
    let km = from;
    return steps.map((step, i) => {
        km = Math.round((km + step) * 10) / 10;
        return { at: minutes(start + i) + 20_000, time: minutes(start + i), value: km };
    });
}

export function history(parts: Partial<CarHistory>): CarHistory {
    return { odometer: [], fuel: [], battery: [], range: [], fuelRange: [], tank: [], temperature: [], places: [], logged: [], ...parts };
}
