/**
 * What the tabs and the service's pill beside them show, by the room there is: a tab's padding on both sides, its icon with
 * the gap after it, and the gap between tabs.
 */
export const TAB_PAD_PX = 20;
export const TAB_ICON_PX = 18;
export const TAB_ICON_GAP_PX = 6;
export const TAB_GAP_PX = 4;
/** The pill around its text, the pill as a mark, and the gap between it and the last tab, which has its own padding. */
const PILL_AROUND_PX = 41;
export const PILL_MARK_PX = 24;
export const PILL_GAP_PX = 4;
/** Room for a measure read in fractions of a pixel. */
const SLACK_PX = 0.01;

type TabsShow = "both" | "names" | "icons";

export interface TabRowFit {
    tabs: TabsShow;
    /** Whether the pill has its text. Without one it is a mark. */
    words: boolean;
}

/**
 * Icons and names where both fit, then the names alone, then the icons alone. The pill keeps its words for as long as the
 * tabs have their names beside them, as a mark tells by its colour that something is due.
 */
export function fitRow(room: number, names: number[], pill: { words?: number } | undefined): TabRowFit {
    const tabsWidth = (each: (name: number) => number) =>
        names.reduce((sum, name) => sum + TAB_PAD_PX + each(name), 0) + (names.length - 1) * TAB_GAP_PX;
    const icon = TAB_ICON_PX;
    const widths: Record<TabsShow, number> = {
        both: tabsWidth((name) => icon + TAB_ICON_GAP_PX + name),
        names: tabsWidth((name) => name),
        icons: tabsWidth(() => icon),
    };
    const pillWidth = (words: boolean) =>
        pill ? PILL_GAP_PX + (words && pill.words !== undefined ? pill.words + PILL_AROUND_PX : PILL_MARK_PX) : 0;
    const choices: TabRowFit[] = [
        { tabs: "both", words: true },
        { tabs: "names", words: true },
        { tabs: "both", words: false },
        { tabs: "names", words: false },
        { tabs: "icons", words: true },
    ];
    return choices.find(({ tabs, words }) => widths[tabs] + pillWidth(words) <= room + SLACK_PX) ?? { tabs: "icons", words: false };
}

/** Fits the row, from texts that are measurable whatever it shows. Set on the row itself, so a change needs no render. */
export function fitTabs(row: HTMLElement): void {
    const buttons = [...row.querySelectorAll<HTMLElement>(".tabs button")];
    const width = (part: Element | null | undefined) => part?.getBoundingClientRect().width ?? 0;
    const text = row.querySelector(".service-text");
    const { tabs, words } = fitRow(
        row.clientWidth,
        buttons.map((button) => width(button.querySelector(".tab-name"))),
        row.querySelector(".service") ? { words: text ? width(text) : undefined } : undefined,
    );
    row.dataset.tabs = tabs;
    row.dataset.pill = words && text ? "words" : "mark";
    for (const button of buttons) {
        // The name is the button's label either way, and a tooltip only where it isn't seen.
        if (tabs === "icons") {
            button.title = button.getAttribute("aria-label") ?? "";
        } else {
            button.removeAttribute("title");
        }
    }
}
