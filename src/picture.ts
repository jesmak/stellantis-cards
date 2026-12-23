/**
 * Frames the car in its picture. The integration pads every picture into a square, and the brands' own ones have a clear
 * edge around the car, as wide as each brand has it.
 */
export interface Box {
    // In shares of the picture's sides.
    left: number;
    top: number;
    width: number;
    height: number;
}

/** The side of the small copy the car is looked for in. */
const SIDE = 100;
/** A pixel fainter than this is a shadow on the ground. */
const SOLID = 128;

/** The part that isn't clear, of a square of pixels in red, green, blue and alpha. */
export function solidPart(pixels: ArrayLike<number>, side: number): Box | undefined {
    let [left, top, right, bottom] = [side, side, -1, -1];
    for (let i = 0; i < side * side; i++) {
        if (pixels[4 * i + 3] >= SOLID) {
            const [x, y] = [i % side, Math.floor(i / side)];
            [left, top, right, bottom] = [Math.min(left, x), Math.min(top, y), Math.max(right, x), Math.max(bottom, y)];
        }
    }
    return right < 0
        ? undefined
        : { left: left / side, top: top / side, width: (right + 1 - left) / side, height: (bottom + 1 - top) / side };
}

/**
 * Where a picture goes for its part to fill a frame, in the middle of it. The ratios are widths by heights. The width and
 * the left are in shares of the frame's width, and the top in shares of its height.
 */
export function placed(part: Box, pictureRatio: number, frameRatio: number): { width: number; left: number; top: number } {
    const width = Math.min(1 / part.width, pictureRatio / part.height / frameRatio);
    const height = (width / pictureRatio) * frameRatio;
    return { width, left: 0.5 - (part.left + part.width / 2) * width, top: 0.5 - (part.top + part.height / 2) * height };
}

/** Frames the car in a loaded picture. One from another site can't be read, and is left as it is, shown whole. */
export function frameCar(img: HTMLImageElement): void {
    img.removeAttribute("style");
    const frame = img.parentElement!;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = SIDE;
    const context = canvas.getContext("2d");
    if (!context || !frame.clientHeight) {
        return;
    }
    let part: Box | undefined;
    try {
        context.drawImage(img, 0, 0, SIDE, SIDE);
        part = solidPart(context.getImageData(0, 0, SIDE, SIDE).data, SIDE);
    } catch {
        return;
    }
    if (part) {
        const { width, left, top } = placed(part, img.naturalWidth / img.naturalHeight, frame.clientWidth / frame.clientHeight);
        const percent = (share: number) => `${(share * 100).toFixed(1)}%`;
        Object.assign(img.style, { position: "absolute", width: percent(width), height: "auto", left: percent(left), top: percent(top) });
    }
}
