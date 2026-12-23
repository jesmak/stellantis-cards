/** The little of Home Assistant a card needs, so the unmaintained custom-card-helpers isn't a dependency. */

export interface HassEntity {
    entity_id: string;
    state: string;
    last_changed: string;
    last_updated: string;
    attributes: Record<string, unknown>;
}

/** An entity as the frontend's own registry list has it. Disabled entities aren't in it. */
interface EntityEntry {
    entity_id: string;
    device_id?: string | null;
    platform?: string;
    translation_key?: string;
}

interface DeviceEntry {
    id: string;
    name?: string | null;
    name_by_user?: string | null;
}

export interface HomeAssistant {
    states: Record<string, HassEntity | undefined>;
    entities?: Record<string, EntityEntry | undefined>;
    devices?: Record<string, DeviceEntry | undefined>;
    language?: string;
    /** `time_zone` is the user's choice between the browser's zone and the server's. */
    locale?: { language?: string; time_zone?: "local" | "server"; time_format?: "language" | "system" | "12" | "24" };
    config?: { time_zone?: string; language?: string };
    themes?: { darkMode?: boolean };
    callWS?<T>(message: Record<string, unknown>): Promise<T>;
    /** With `notifyOnError` false a failure isn't also shown as Home Assistant's own notice. */
    callService?(
        domain: string,
        service: string,
        data?: Record<string, unknown>,
        target?: { entity_id: string },
        notifyOnError?: boolean,
    ): Promise<unknown>;
}

export interface LovelaceCardConfig {
    type: string;
    [key: string]: unknown;
}
