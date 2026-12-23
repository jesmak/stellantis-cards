declare const __CARD_VERSION__: string;

export const CARD_VERSION = __CARD_VERSION__;

/** The card's rows of a sections view, whatever it shows, and their height in pixels. */
export const ROWS = 9;
export const HEIGHT_PX = ROWS * 64 - 8;

/** How far back the trips and the tiles' charts are asked for. Home Assistant keeps ten days unless told otherwise. */
export const MOST_DAYS = 14;
/** The line charts' days unless set, as a range that goes up and down every day can't be read over many. */
export const LINE_DAYS = 3;

/** Under this width of card its padding is 12 px, as the look's. */
export const NARROW_PX = 400;
