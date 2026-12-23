/**
 * The charts' tooltips. A point is any element with a `data-tip`, its heading and lines one to a row, inside a `look-points`
 * that takes the keyboard's focus. A pointer over a point or a tap on it shows its tooltip, and the arrow keys go through
 * the points. One box serves the whole card, as only one is ever shown.
 */
import type { ReactiveController, ReactiveControllerHost } from "lit";

const GAP_PX = 6;
const EDGE_PX = 4;

export const tipText = (...lines: (string | undefined)[]): string => lines.filter((line) => line).join("\n");

export class Tips implements ReactiveController {
    private shown?: Element;

    constructor(private readonly host: ReactiveControllerHost & HTMLElement) {
        host.addController(this);
    }

    /** A render may have moved or removed the point. */
    public hostUpdated(): void {
        if (this.shown) {
            if (this.shown.isConnected && this.shown.hasAttribute("data-tip")) {
                this.show(this.shown);
            } else {
                this.hide();
            }
        }
    }

    public hostDisconnected(): void {
        this.shown = undefined;
    }

    readonly over = (event: Event): void => {
        const point = (event.target as Element).closest("[data-tip]");
        if (point) {
            this.show(point);
        } else {
            this.hide();
        }
    };

    readonly hide = (): void => {
        this.shown = undefined;
        this.box()?.setAttribute("hidden", "");
    };

    readonly key = (event: KeyboardEvent): void => {
        const chart = (event.target as Element).closest(".look-points");
        const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
        if (event.key === "Escape") {
            this.hide();
        }
        if (!chart || !step) {
            return;
        }
        event.preventDefault();
        const points = [...chart.querySelectorAll("[data-tip]")];
        const at = this.shown ? points.indexOf(this.shown) : -1;
        const next = at < 0 ? points.length - 1 : Math.min(Math.max(at + step, 0), points.length - 1);
        if (points[next]) {
            this.show(points[next]);
        }
    };

    private box(): HTMLElement | null | undefined {
        return this.host.shadowRoot?.querySelector<HTMLElement>(".look-tip");
    }

    private show(point: Element): void {
        const box = this.box();
        const card = box?.parentElement;
        if (!box || !card) {
            return;
        }
        this.shown = point;
        const [heading, ...lines] = (point.getAttribute("data-tip") ?? "").split("\n");
        const name = document.createElement("b");
        name.textContent = heading;
        box.replaceChildren(
            name,
            ...lines.map((line) => {
                const row = document.createElement("div");
                row.textContent = line;
                return row;
            }),
        );
        box.removeAttribute("hidden");
        const at = point.getBoundingClientRect();
        const frame = card.getBoundingClientRect();
        const left = at.left + at.width / 2 - frame.left - box.offsetWidth / 2;
        box.style.left = `${Math.max(EDGE_PX, Math.min(left, card.clientWidth - box.offsetWidth - EDGE_PX))}px`;
        box.style.top = `${Math.max(at.top - frame.top - box.offsetHeight - GAP_PX, EDGE_PX)}px`;
    }
}
