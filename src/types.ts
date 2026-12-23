import type { LovelaceCardConfig } from "./hass";

export const TABS = ["trips", "distance", "records"] as const;
export type Tab = (typeof TABS)[number];

export const ICON_MODES = ["auto", "custom"] as const;
export type IconMode = (typeof ICON_MODES)[number];

/** What the remote control can hold, in the order it shows them. */
export const CONTROLS = [
    "wakeup",
    "lock",
    "unlock",
    "horn",
    "lights",
    "preconditioning",
    "charging",
    "preheating",
    "car_limit",
    "limit",
    "schedule",
] as const;
export type Control = (typeof CONTROLS)[number];

export interface TripsCardConfig extends LovelaceCardConfig {
    /** The car's device. Left out, it is the first car there is. */
    device?: string;
    /** Left out, the car's name. A space is no title. */
    title?: string;
    icon_mode?: IconMode;
    icon?: string;
    /** Whether the icon takes the colour of driving and charging. */
    icon_color?: boolean;
    show_picture?: boolean;
    /** How many days the tiles' line charts are of. */
    line_days?: number;
    /** How many days the tiles' bar charts are of, and the last tile's figure with its bars. */
    bar_days?: number;
    /** An `input_datetime` for the day the service is booked for. */
    service_entity?: string;
    default_tab?: Tab;
    /** What is left out of the remote control. */
    hide_controls?: Control[];
}

export function iconModeOf(config: Pick<TripsCardConfig, "icon_mode" | "icon">): IconMode {
    return config.icon_mode ?? (config.icon ? "custom" : "auto");
}
