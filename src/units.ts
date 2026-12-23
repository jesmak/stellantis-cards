/** The card counts in kilometres and litres, and the entities' own units come in and go out here. */

const KM: Record<string, number> = { km: 1, mi: 1.609344, m: 0.001 };
const LITRES: Record<string, number> = { L: 1, l: 1, mL: 0.001, gal: 3.785411784 };
const IMPERIAL_GALLON = 4.54609;

export function toKm(value: number, unit: unknown): number {
    return value * (KM[String(unit)] ?? 1);
}

export function fromKm(km: number, unit: unknown): number {
    return km / (KM[String(unit)] ?? 1);
}

export function toLitres(value: number, unit: unknown): number {
    return value * (LITRES[String(unit)] ?? 1);
}

export function fromLitres(litres: number, unit: unknown): number {
    return litres / (LITRES[String(unit)] ?? 1);
}

export interface Amount {
    value: number;
    unit: string;
}

/**
 * Litres per 100 km, or miles per gallon for a car whose distances are in miles. The gallon is the American one where the
 * fuel is in gallons, and otherwise the British one. Without any fuel there are no miles per gallon.
 */
export function consumption(litres: number, km: number, distanceUnit: unknown, volumeUnit: unknown): Amount | undefined {
    if (km <= 0) {
        return undefined;
    }
    if (distanceUnit !== "mi") {
        return { value: (litres / km) * 100, unit: "l/100 km" };
    }
    if (litres <= 0) {
        return undefined;
    }
    return { value: km / KM.mi / (litres / (volumeUnit === "gal" ? LITRES.gal : IMPERIAL_GALLON)), unit: "mpg" };
}
