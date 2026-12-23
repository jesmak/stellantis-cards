import { describe, expect, it } from "vitest";

import { placed, solidPart } from "../src/picture";

describe("the car's picture", () => {
    it("has the car where it isn't clear, without its faint shadow", () => {
        const side = 10;
        const pixels = new Uint8ClampedArray(4 * side * side);
        for (let x = 1; x < 9; x++) {
            for (let y = 3; y < 7; y++) {
                pixels[4 * (y * side + x) + 3] = 255;
            }
            pixels[4 * (8 * side + x) + 3] = 40;
        }
        expect(solidPart(pixels, side)).toEqual({ left: 0.1, top: 0.3, width: 0.8, height: 0.4 });
        expect(solidPart(new Uint8ClampedArray(4 * side * side), side)).toBeUndefined();
    });

    it("fills the frame with a wide car by its width, in the middle", () => {
        const { width, left, top } = placed({ left: 0.1, top: 0.3, width: 0.8, height: 0.2 }, 1, 2);
        expect(width).toBeCloseTo(1.25);
        expect(left).toBeCloseTo(-0.125);
        // The picture is 2.5 frames high, and the car's middle is at 0.4 of it.
        expect(top).toBeCloseTo(-0.5);
    });

    it("fits a high car by its height", () => {
        const { width, left } = placed({ left: 0.1, top: 0, width: 0.8, height: 1 }, 1, 2);
        expect(width).toBeCloseTo(0.5);
        expect(left).toBeCloseTo(0.25);
    });

    it("shows a picture without a clear edge whole", () => {
        expect(placed({ left: 0, top: 0, width: 1, height: 1 }, 2, 2)).toEqual({ width: 1, left: 0, top: 0 });
    });
});
