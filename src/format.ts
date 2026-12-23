/** The card's figures, distances, clocks and dates in the viewer's language, and the distances in the car's own unit. */
import type { HomeAssistant } from "./hass";
import { consumption, fromKm, fromLitres } from "./units";

// The formatters made so far, as making one takes far longer than using it and a redraw has hundreds of figures.
const formatters = new Map<string, unknown>();

function kept<T>(key: string, make: () => T): T {
    if (!formatters.has(key)) {
        formatters.set(key, make());
    }
    return formatters.get(key) as T;
}

/** The date a moment is on in a zone, as `2026-12-21`, which is how it is written in Swedish. */
export const dateOf = (time: number, zone: string | undefined): string =>
    kept(`date ${zone ?? ""}`, () => new Intl.DateTimeFormat("sv-SE", { timeZone: zone })).format(time);

/** A figure and its unit, for a unit set smaller than the figure. */
export type Parts = [value: string, unit: string];

/** A day's middle, so that no zone moves it to another day. */
const noon = (date: string) => Date.parse(`${date}T12:00:00Z`);

export class Format {
    /** The viewer's zone, the browser's own when it is undefined, and the zone of Home Assistant. */
    private readonly zone?: string;
    private readonly homeZone?: string;
    private readonly hour12?: boolean;

    constructor(
        hass: HomeAssistant,
        private readonly language: string,
        /** The units the car's distances and its fuel are in. */
        readonly distanceUnit: string,
        readonly volumeUnit: string,
    ) {
        this.homeZone = hass.config?.time_zone;
        this.zone = hass.locale?.time_zone === "server" ? this.homeZone : undefined;
        const format = hass.locale?.time_format;
        this.hour12 = format === "12" ? true : format === "24" ? false : undefined;
    }

    number(value: number, digits = 0): string {
        const options = { minimumFractionDigits: digits, maximumFractionDigits: digits };
        // What rounds to nothing has no sign.
        const plain = Number(value.toFixed(digits)) === 0 ? 0 : value;
        return kept(`${digits} ${this.language}`, () => new Intl.NumberFormat(this.language, options)).format(plain);
    }

    distanceParts(km: number, digits = 0): Parts {
        return [this.number(fromKm(km, this.distanceUnit), digits), this.distanceUnit];
    }

    distance(km: number, digits = 0): string {
        return this.distanceParts(km, digits).join(" ");
    }

    volumeParts(litres: number, digits = 1): Parts {
        return [this.number(fromLitres(litres, this.volumeUnit), digits), this.volumeUnit === "L" ? "l" : this.volumeUnit];
    }

    volume(litres: number, digits = 1): string {
        return this.volumeParts(litres, digits).join(" ");
    }

    /** Fuel by distance. Without any fuel there are no miles per gallon, so that has no figure. */
    useParts(litres: number, km: number): Parts | undefined {
        const amount = consumption(litres, km, this.distanceUnit, this.volumeUnit);
        return amount && [this.number(amount.value, 1), amount.unit];
    }

    use(litres: number, km: number): string | undefined {
        return this.useParts(litres, km)?.join(" ");
    }

    energyUseParts(kwh: number, km: number): Parts {
        return [this.number((kwh / fromKm(km, this.distanceUnit)) * 100, 1), `kWh/100 ${this.distanceUnit}`];
    }

    speed(kmh: number, step = 1): string {
        const unit = this.distanceUnit === "mi" ? "mph" : "km/h";
        return `${this.number(Math.round(fromKm(kmh, this.distanceUnit) / step) * step)} ${unit}`;
    }

    private time(at: number, options: Intl.DateTimeFormatOptions, zone = this.zone): string {
        const key = `${JSON.stringify(options)} ${this.language} ${zone ?? ""}`;
        return kept(key, () => new Intl.DateTimeFormat(this.language, { timeZone: zone, ...options })).format(at);
    }

    clock(at: number): string {
        return this.time(at, { hour: "numeric", minute: "2-digit", hour12: this.hour12 });
    }

    /** `ma 21.12. 14.00`, for a moment in a chart. */
    moment(at: number): string {
        return `${this.time(at, { weekday: "short", day: "numeric", month: "numeric" })} ${this.clock(at)}`;
    }

    /** `21.12.`, of a moment. */
    dayOf(at: number): string {
        return this.time(at, { day: "numeric", month: "numeric" });
    }

    /** The date a moment is on where the card's clock is, as `2026-12-21`. */
    dateAt(at: number): string {
        return dateOf(at, this.zone);
    }

    /** The date a moment is on in Home Assistant, whose days the statistics are of. */
    homeDateAt(at: number): string {
        return dateOf(at, this.homeZone);
    }

    /** When a date began in Home Assistant. Its offset is read near it, so on the day the clocks change it may be an hour off. */
    midnight(date: string): number {
        const near = Date.parse(`${date}T00:00:00Z`);
        const wall = kept(
            `wall ${this.homeZone ?? ""}`,
            () => new Intl.DateTimeFormat("sv-SE", { timeZone: this.homeZone, dateStyle: "short", timeStyle: "medium" }),
        ).format(near);
        return 2 * near - Date.parse(`${wall.replace(" ", "T")}Z`);
    }

    private date(date: string, options: Intl.DateTimeFormatOptions): string {
        return this.time(noon(date), options, "UTC");
    }

    day(date: string): string {
        return this.date(date, { day: "numeric", month: "numeric" });
    }

    weekday(date: string): string {
        return this.date(date, { weekday: "short", day: "numeric", month: "numeric" });
    }

    fullDate(date: string): string {
        return this.date(date, { day: "numeric", month: "numeric", year: "numeric" });
    }

    /** `28.6.–5.7.2026` */
    span(from: string, to: string): string {
        const options: Intl.DateTimeFormatOptions = { timeZone: "UTC", day: "numeric", month: "numeric", year: "numeric" };
        return kept(`span ${this.language}`, () => new Intl.DateTimeFormat(this.language, options)).formatRange(noon(from), noon(to));
    }

    /** A month's name, `joulukuu`, its first letter, or with its year, `joulukuu 2026`. The month is `2026-12`. */
    month(month: string, how: "long" | "narrow" | "year" = "long"): string {
        return this.date(`${month}-15`, how === "year" ? { month: "long", year: "numeric" } : { month: how });
    }
}

export const capital = (text: string): string => text.charAt(0).toUpperCase() + text.slice(1);
