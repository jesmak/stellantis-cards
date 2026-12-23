import { describe, expect, it } from "vitest";

import { fitRow } from "../src/tabs";

// Three names of 40, 60 and 70 px. The tabs are then 310 px with icons and names, 238 with names and 122 with icons.
const NAMES = [40, 60, 70];
const shown = (room: number, pill?: { words?: number }) => {
    const { tabs, words } = fitRow(room, NAMES, pill);
    return `${tabs} ${words ? "words" : "mark"}`;
};

describe("the tab row", () => {
    it("has icons and names, then the names alone, then the icons alone", () => {
        expect(shown(310)).toBe("both words");
        expect(shown(309)).toBe("names words");
        expect(shown(238)).toBe("names words");
        expect(shown(237)).toBe("icons words");
        expect(shown(50)).toBe("icons mark");
    });

    // The pill in words takes 4 + 41 + 40 px, and as a mark 4 + 24.
    it("keeps the service's words before the tabs' icons, and the names before its words", () => {
        const pill = { words: 40 };
        expect(shown(395, pill)).toBe("both words");
        expect(shown(394, pill)).toBe("names words");
        expect(shown(323, pill)).toBe("names words");
        expect(shown(322, pill)).toBe("names mark");
        expect(shown(266, pill)).toBe("names mark");
        expect(shown(265, pill)).toBe("icons words");
        expect(shown(206, pill)).toBe("icons mark");
    });

    it("has the tabs' icons again beside a mark when the service's words are long", () => {
        expect(shown(345, { words: 100 })).toBe("both mark");
    });

    it("counts a service with no words as a mark", () => {
        expect(shown(338, {})).toBe("both words");
        expect(shown(337, {})).toBe("names words");
    });
});
