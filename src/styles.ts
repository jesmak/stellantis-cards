/** The card's own styles, after the look the cards share. */
import { css, unsafeCSS } from "lit";

import { fadeStyles } from "./fade";
import { lookDialog, lookHeader, lookMessage, lookPills, lookPlot, lookScroll, lookTip } from "./look";
import { PILL_GAP_PX, PILL_MARK_PX, TAB_GAP_PX, TAB_ICON_GAP_PX, TAB_ICON_PX, TAB_PAD_PX } from "./tabs";

const px = (value: number) => unsafeCSS(`${value}px`);

export const styles = [
    lookHeader,
    lookScroll,
    lookPills,
    lookPlot,
    lookTip,
    lookMessage,
    lookDialog,
    fadeStyles,
    css`
        :host {
            --trips-tint: color-mix(in srgb, var(--secondary-text-color) 6%, transparent);
            --trips-lit: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
            --trips-good: var(--success-color, #43a047);
            --trips-bad: var(--error-color, #db4437);
            --trips-warn: var(--warning-color, #ffa600);
            --trips-info: var(--info-color, #039be5);
        }

        ha-card {
            /* ha-card's own transition covers every property. */
            transition: none;
            position: relative;
            box-sizing: border-box;
            display: flex;
            flex-direction: column;
            gap: 12px;
            padding: 16px;
            font-size: 14px;
            line-height: 20px;
            color: var(--primary-text-color);
        }

        ha-card.narrow {
            padding: 12px;
            --look-pad: 12px;
        }

        .narrow .look-scroll {
            --look-before-bar: 5px;
        }

        ha-icon {
            display: inline-flex;
            flex: none;
            line-height: 0;
        }

        button {
            margin: 0;
            padding: 0;
            border: 0;
            background: none;
            color: inherit;
            font: inherit;
            text-align: start;
            cursor: pointer;
            -webkit-tap-highlight-color: transparent;
        }

        button:disabled {
            cursor: default;
        }

        button:focus-visible,
        input:focus-visible,
        .look-points:focus-visible {
            outline: 2px solid var(--primary-color);
            outline-offset: 1px;
        }

        /* The header, with the car at its right. */
        .top {
            flex: none;
            position: relative;
            --beside: 0px;
        }

        .top.pictured {
            --beside: 116px;
        }

        .top.remoted {
            --beside: 40px;
        }

        .narrow .top.pictured {
            --beside: 88px;
        }

        .top .look-header {
            padding-inline-end: var(--beside);
        }

        /* Its line is there without a word on it too, so that nothing under it moves. */
        .top .look-sub {
            min-height: 16px;
            padding-inline-end: var(--beside);
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }

        /* On a narrow card the line goes under the car, which is smaller for it. */
        .narrow .top .look-sub {
            padding-inline-end: 0;
        }

        .top .look-sub ha-icon {
            --mdc-icon-size: 13px;
            vertical-align: -1px;
        }

        .warns {
            color: var(--trips-warn);
        }

        .lit {
            color: var(--trips-info);
        }

        .picture {
            position: absolute;
            inset-inline-end: 0;
            top: -8px;
            width: 104px;
            height: 53px;
            overflow: hidden;
        }

        .narrow .picture {
            top: -9px;
            width: 80px;
            height: 41px;
        }

        .picture img {
            display: block;
            width: 100%;
            height: 100%;
            object-fit: contain;
        }

        .remote {
            position: absolute;
            inset-inline-end: 0;
            top: 0;
            width: 104px;
            height: 45px;
            border-radius: 8px;
        }

        .narrow .remote {
            width: 80px;
            height: 32px;
        }

        .remote.bare {
            width: 32px;
            height: 32px;
            border-radius: 50%;
        }

        .remote .mark {
            --mdc-icon-size: 15px;
            position: absolute;
            inset-inline-end: 0;
            bottom: -3px;
            display: grid;
            place-items: center;
            width: 24px;
            height: 24px;
            border-radius: 50%;
            color: var(--secondary-text-color);
            background: color-mix(in srgb, var(--secondary-text-color) 24%, var(--card-background-color, #fff));
        }

        .remote.bare .mark {
            --mdc-icon-size: 20px;
            inset: 0;
            width: 32px;
            height: 32px;
            background: none;
        }

        /* The tiles. */
        .tiles {
            flex: none;
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 8px;
        }

        .tiles.three {
            grid-template-columns: repeat(3, minmax(0, 1fr));
        }

        .tile {
            position: relative;
            min-width: 0;
            box-sizing: border-box;
            padding: 8px 10px;
            border-radius: 12px;
            background: var(--trips-tint);
        }

        .narrow .tile {
            padding: 8px;
        }

        .tile .name,
        .tile .sub {
            display: block;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            font-size: 12px;
            line-height: 16px;
            min-height: 16px;
            color: var(--secondary-text-color);
        }

        .tile .value {
            display: block;
            overflow: hidden;
            text-overflow: ellipsis;
            height: 30px;
            white-space: nowrap;
            font-size: 24px;
            line-height: 30px;
        }

        .tile .value small {
            font-size: 14px;
            line-height: 1;
        }

        .narrow .tile .value {
            font-size: 20px;
        }

        .tile.middle .value {
            height: 24px;
            font-size: 18px;
            line-height: 24px;
        }

        .narrow .tile.middle .value {
            font-size: 16px;
        }

        .narrow .tile.middle .value small {
            font-size: 12px;
        }

        .charted {
            display: flex;
            justify-content: space-between;
            gap: 8px;
        }

        .narrow .charted {
            gap: 4px;
        }

        /* Over the tile's whole area but under its chart, which has tooltips of its own. */
        .cover {
            position: absolute;
            inset: 0;
            border-radius: inherit;
        }

        .tile-text {
            flex: 0 0 100px;
            min-width: 0;
            pointer-events: none;
        }

        .narrow .tile-text {
            flex-basis: 87px;
        }

        .tile .sub em {
            display: inline-block;
            width: 7px;
            height: 7px;
            margin-inline-end: 4px;
            border-radius: 50%;
            background: var(--trips-good);
            vertical-align: 1px;
        }

        ha-card:not(.narrow) .charted:not(.long-unit) .slim,
        .long-unit .wide,
        .long-unit .unit,
        .narrow .wide,
        .narrow [data-tile="odometer"] .unit,
        .narrow .unit-below .unit {
            display: none !important;
        }

        .mini {
            flex: 1 1 0;
            min-width: 0;
            height: 62px;
        }

        /* The greatest value is 4 px under the top, in the curves, the bars and the lines alike. */
        .mini svg {
            position: absolute;
            inset: 4px 0 0;
            width: 100%;
            height: calc(100% - 4px);
            overflow: visible;
        }

        /* The plot is low and at its narrowest has room only for the icon. */
        .mini .look-message.look-middle {
            gap: 4px;
            padding: 0 4px;
            font-size: 11px;
            --mdc-icon-size: 16px;
        }

        .narrow .mini .look-message-text {
            display: none;
        }

        .mini .line {
            bottom: calc((100% - 4px) * var(--at));
        }

        .night {
            position: absolute;
            top: 0;
            bottom: 0;
            width: 1px;
            background: color-mix(in srgb, var(--secondary-text-color) 14%, transparent);
            pointer-events: none;
        }

        .slots,
        .mini-bars {
            position: absolute;
            inset: 0;
            display: flex;
        }

        .slots i {
            flex: 1;
        }

        .mini-bars {
            gap: 1px;
            padding: 4px 4px 0;
        }

        .mini-bars div {
            flex: 1;
            min-width: 0;
            display: flex;
            align-items: flex-end;
        }

        .mini-bars i {
            width: 100%;
            border-radius: 2px 2px 0 0;
        }

        /* The tabs, with the service at the end of their row. */
        .tab-row {
            flex: none;
            display: flex;
            align-items: center;
            gap: ${px(PILL_GAP_PX)};
            min-width: 0;
        }

        .tabs {
            flex: 1 1 0;
            min-width: 0;
            display: flex;
            gap: ${px(TAB_GAP_PX)};
            box-shadow: inset 0 -1px var(--divider-color);
        }

        /* The tabs share the room, so the line under them is always some tab's. */
        .tabs button {
            position: relative;
            flex: 1 0 auto;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: ${px(TAB_ICON_GAP_PX)};
            padding: 6px ${px(TAB_PAD_PX / 2)};
            border-bottom: 2px solid transparent;
            font-size: 13px;
            line-height: 20px;
            white-space: nowrap;
            color: var(--secondary-text-color);
        }

        .tabs button.on {
            border-color: var(--primary-color);
            color: var(--primary-color);
            font-weight: 500;
        }

        /* Every name has the chosen one's bolder width, so nothing moves and the row fits the same whichever is chosen. */
        .tab-name::after {
            content: attr(data-name) / "";
            display: block;
            height: 0;
            overflow: hidden;
            visibility: hidden;
            font-weight: 500;
        }

        .tabs ha-icon {
            --mdc-icon-size: ${px(TAB_ICON_PX)};
        }

        .tab-row[data-tabs="names"] .tabs ha-icon {
            display: none;
        }

        /* Hidden, a text keeps its width to be measured by. */
        .tab-row[data-tabs="icons"] .tab-name,
        .tab-row[data-pill="mark"] .service-text {
            position: absolute;
            visibility: hidden;
            pointer-events: none;
        }

        .service {
            --kind: var(--secondary-text-color);
            --mdc-icon-size: 16px;
            position: relative;
            flex: none;
            box-sizing: border-box;
            display: inline-flex;
            align-items: center;
            gap: 5px;
            padding: 3px 10px 3px 8px;
            border: 1px solid transparent;
            border-radius: 99px;
            font-size: 12px;
            line-height: 18px;
            white-space: nowrap;
            background: color-mix(in srgb, var(--kind) 15%, transparent);
        }

        .service.late {
            --kind: var(--trips-warn);
        }

        .service.soon,
        .service.booked {
            --kind: var(--trips-info);
        }

        .service.calm {
            background: var(--trips-lit);
        }

        .service ha-icon {
            color: var(--kind);
        }

        .service.pinned {
            border-color: var(--kind);
        }

        .tab-row[data-pill="mark"] .service {
            justify-content: center;
            width: ${px(PILL_MARK_PX)};
            height: ${px(PILL_MARK_PX)};
            padding: 0;
        }

        .popup {
            position: fixed;
            inset: auto;
            box-sizing: border-box;
            width: 236px;
            max-width: calc(100vw - 16px);
            margin: 0;
            padding: 8px;
            border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
            border-radius: 8px;
            background:
                linear-gradient(var(--card-background-color, #fff), var(--card-background-color, #fff)),
                var(--primary-background-color, #fff);
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
            color: var(--primary-text-color);
            font-size: 11px;
            line-height: 15px;
        }

        /* Opened by hover it goes as the pointer leaves the pill, so only a pinned one is used. */
        .service:not(.pinned) + .popup {
            pointer-events: none;
        }

        .popup b {
            display: flex;
            align-items: center;
            gap: 4px;
            margin-bottom: 2px;
            --mdc-icon-size: 13px;
        }

        .field {
            display: block;
            margin-top: 8px;
        }

        .field span {
            display: block;
            margin-bottom: 3px;
            color: var(--secondary-text-color);
        }

        input[type="date"],
        input[type="time"] {
            box-sizing: border-box;
            padding: 5px 8px;
            border: 1px solid var(--divider-color);
            border-radius: 8px;
            background: var(--trips-tint);
            color: var(--primary-text-color);
            color-scheme: light;
            font: inherit;
            font-size: 13px;
            line-height: 20px;
        }

        input[type="date"] {
            width: 100%;
        }

        input[type="time"] {
            padding: 1px 8px;
        }

        input.dark {
            color-scheme: dark;
        }

        .actions {
            display: flex;
            align-items: center;
            justify-content: flex-end;
            gap: 10px;
            margin-top: 8px;
        }

        .filled {
            padding: 4px 12px;
            border-radius: 99px;
            background: var(--primary-color);
            color: var(--text-primary-color, #fff);
            font-size: 12px;
            font-weight: 500;
            line-height: 18px;
        }

        .plain {
            color: var(--trips-bad);
            font-size: 12px;
            line-height: 18px;
        }

        .tab-body {
            flex: 1 1 0;
            min-height: 0;
            display: flex;
            flex-direction: column;
            gap: 12px;
        }

        /* Trips by day. */
        .list {
            flex: 1 1 0;
            min-height: 0;
            display: flex;
            flex-direction: column;
            gap: 10px;
        }

        .day {
            flex: none;
            padding: 8px 10px 4px;
            border-radius: 10px;
            background: var(--trips-tint);
        }

        .day-head {
            display: flex;
            align-items: baseline;
            justify-content: space-between;
            gap: 8px;
            padding-bottom: 2px;
            white-space: nowrap;
        }

        .day-head b {
            font-weight: 600;
        }

        .day-head span {
            overflow: hidden;
            text-overflow: ellipsis;
            font-size: 12px;
            color: var(--secondary-text-color);
        }

        .trip-row + .trip-row {
            border-top: 1px solid var(--divider-color);
        }

        .trip {
            position: relative;
            isolation: isolate;
            box-sizing: border-box;
            display: grid;
            grid-template-columns: minmax(0, 1fr) auto;
            column-gap: 10px;
            width: 100%;
            padding: 6px 0;
        }

        .trip::before {
            content: "";
            position: absolute;
            z-index: -1;
            inset: 2px -4px;
            border-radius: 8px;
        }

        .trip:focus-visible {
            outline: none;
        }

        .trip:focus-visible::before {
            outline: 2px solid var(--primary-color);
            outline-offset: -2px;
        }

        .route {
            display: flex;
            align-items: center;
            gap: 5px;
            min-width: 0;
            --mdc-icon-size: 14px;
        }

        .route span {
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }

        .route ha-icon {
            color: var(--secondary-text-color);
        }

        .km {
            text-align: end;
            white-space: nowrap;
        }

        .times,
        .use {
            font-size: 12px;
            line-height: 16px;
            white-space: nowrap;
            color: var(--secondary-text-color);
        }

        .use {
            text-align: end;
        }

        .strip {
            grid-column: 1 / 3;
            height: 6px;
            margin-top: 5px;
            border-radius: 3px;
        }

        .trip-row.now {
            display: flex;
            align-items: center;
            gap: 6px;
            padding: 6px 0;
            color: var(--trips-info);
            --mdc-icon-size: 16px;
        }

        .trip-row.now .km {
            margin-inline-start: auto;
        }

        .fold {
            display: grid;
            grid-template-rows: 0fr;
            transition: grid-template-rows var(--ha-animation-duration-normal, 250ms) ease;
        }

        .fold.open {
            grid-template-rows: 1fr;
        }

        .fold > div {
            min-height: 0;
            overflow: hidden;
        }

        .profile {
            padding: 2px 0 8px;
        }

        .speeds {
            display: flex;
            align-items: flex-end;
            height: 92px;
        }

        .speed {
            flex: 1 1 0;
            min-width: 0;
        }

        .line {
            position: absolute;
            left: 0;
            right: 0;
            height: 1px;
            background: color-mix(in srgb, var(--secondary-text-color) 14%, transparent);
            pointer-events: none;
        }

        .look-plate {
            inset-inline-start: 4px;
        }

        .facts {
            display: flex;
            flex-wrap: wrap;
            gap: 2px 12px;
            margin-top: 6px;
            font-size: 12px;
            line-height: 16px;
            color: var(--secondary-text-color);
            --mdc-icon-size: 14px;
        }

        .facts span {
            display: inline-flex;
            align-items: center;
            gap: 4px;
            white-space: nowrap;
        }

        .facts .arrow {
            --mdc-icon-size: 12px;
        }

        .empty {
            flex: 1;
            display: flex;
            flex-direction: column;
        }

        /* Kilometres. */
        .chart {
            flex: 1 1 0;
            min-height: 0;
            display: flex;
            flex-direction: column;
        }

        .plot {
            --top: 26px;
            flex: 1 1 0;
            min-height: 0;
            display: flex;
            gap: 2px;
            padding: 0 6px;
        }

        .plot .line {
            bottom: calc((100% - var(--top)) * var(--at));
        }

        .plot .look-plate:not(.look-legend) {
            bottom: calc((100% - var(--top)) * var(--at) - 7px);
        }

        .bar {
            position: relative;
            flex: 1 1 0;
            min-width: 0;
        }

        .bar i {
            position: absolute;
            left: 0;
            right: 0;
            bottom: 0;
            height: calc((100% - var(--top)) * var(--at));
            border-radius: 3px 3px 0 0;
        }

        .plot .look-legend {
            inset-inline: auto 4px;
            top: 4px;
            gap: 6px;
        }

        .look-legend i {
            width: 34px;
            height: 8px;
            border-radius: 4px;
            background: linear-gradient(
                90deg,
                var(--trips-good),
                color-mix(in srgb, var(--trips-bad) 50%, var(--trips-good)),
                var(--trips-bad)
            );
        }

        .axis {
            flex: none;
            display: flex;
            gap: 2px;
            height: 18px;
            padding: 0 7px;
            font-size: 10.5px;
            line-height: 18px;
            color: var(--secondary-text-color);
        }

        .axis span {
            flex: 1 1 0;
            min-width: 0;
            display: flex;
            justify-content: center;
            white-space: nowrap;
        }

        .squares {
            flex: 1 1 0;
            min-height: 0;
            display: flex;
            flex-direction: column;
            gap: 2px;
        }

        .month {
            flex: 1 1 0;
            min-height: 0;
            display: grid;
            grid-template-columns: 14px repeat(31, minmax(0, 1fr));
            gap: 2px;
        }

        .month span {
            align-self: center;
            font-size: 10.5px;
            line-height: 1;
            color: var(--secondary-text-color);
        }

        .month i {
            border-radius: 2px;
            background: color-mix(in srgb, var(--secondary-text-color) 10%, transparent);
        }

        .month i.off {
            background: none;
        }

        .month i.none {
            background: repeating-linear-gradient(
                135deg,
                color-mix(in srgb, var(--secondary-text-color) 30%, transparent) 0 1.5px,
                transparent 1.5px 4px
            );
        }

        /* Records. */
        .records {
            flex: 1 1 0;
            min-height: 0;
            display: flex;
            flex-direction: column;
            gap: 12px;
        }

        .records.full {
            justify-content: space-between;
        }

        .world {
            flex: none;
            display: flex;
            align-items: center;
            gap: 14px;
        }

        .globe {
            position: relative;
            flex: none;
            width: 88px;
            height: 88px;
        }

        .globe circle {
            fill: none;
            stroke-width: 4;
        }

        .globe .track {
            stroke: color-mix(in srgb, var(--secondary-text-color) 22%, transparent);
            stroke-dasharray: 2 5;
        }

        .globe .lap {
            stroke: var(--trips-good);
            stroke-linecap: round;
            transition: stroke-dasharray 0.6s ease-out;
        }

        .globe > ha-icon {
            --mdc-icon-size: 56px;
            position: absolute;
            inset: 16px;
            color: color-mix(in srgb, var(--state-icon-color, var(--secondary-text-color)) 55%, transparent);
        }

        .globe .at {
            --mdc-icon-size: 14px;
            position: absolute;
            box-sizing: border-box;
            width: 24px;
            height: 24px;
            margin: -12px 0 0 -12px;
            display: grid;
            place-items: center;
            border: 2px solid var(--trips-good);
            border-radius: 50%;
            background:
                linear-gradient(var(--card-background-color, #fff), var(--card-background-color, #fff)),
                var(--primary-background-color, #fff);
            transition:
                left 0.6s ease-out,
                top 0.6s ease-out;
        }

        .laps {
            flex: 1;
            min-width: 0;
            display: flex;
            flex-direction: column;
            gap: 4px;
        }

        .laps b {
            margin-bottom: 4px;
            font-weight: 600;
            line-height: 18px;
        }

        .laps span {
            font-size: 12px;
            line-height: 16px;
            color: var(--secondary-text-color);
        }

        .meter {
            height: 8px;
            overflow: hidden;
            border-radius: 4px;
            background: color-mix(in srgb, var(--secondary-text-color) 14%, transparent);
        }

        .meter i {
            display: block;
            height: 100%;
            border-radius: 4px;
            background: var(--trips-good);
            transition: width 0.6s ease-out;
        }

        /* The remote control. */
        .look-dialog {
            padding: 0;
        }

        .control {
            display: flex;
            flex-direction: column;
            gap: 12px;
            min-height: 0;
            overflow-y: auto;
            padding: 16px;
            font-size: 14px;
            line-height: 20px;
        }

        .narrow .control {
            padding: 12px;
        }

        .close {
            --mdc-icon-size: 24px;
            flex: none;
            display: grid;
            place-items: center;
            width: 40px;
            height: 40px;
            margin: -4px;
            border-radius: 50%;
            color: var(--secondary-text-color);
        }

        .commands {
            flex: none;
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 8px;
        }

        .narrow .commands {
            gap: 6px;
        }

        .command {
            --mdc-icon-size: 22px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 2px;
            min-width: 0;
            height: 56px;
            border-radius: 12px;
            background: var(--trips-tint);
            font-size: 12px;
            line-height: 16px;
        }

        .command span {
            max-width: 100%;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }

        .command ha-icon {
            color: var(--state-icon-color, var(--secondary-text-color));
        }

        .command.active {
            background: color-mix(in srgb, var(--trips-info) 15%, transparent);
        }

        .command.active ha-icon {
            color: var(--trips-info);
        }

        .command.asks {
            background: color-mix(in srgb, var(--trips-warn) 15%, transparent);
        }

        .command.asks ha-icon {
            color: var(--trips-warn);
        }

        .command:disabled,
        .look-pill:disabled,
        .toggle:disabled,
        .filled:disabled,
        input:disabled {
            opacity: 0.4;
        }

        .status {
            flex: none;
            display: flex;
            align-items: center;
            gap: 6px;
            font-size: 12px;
            line-height: 16px;
            white-space: nowrap;
            color: var(--secondary-text-color);
            --mdc-icon-size: 16px;
        }

        .status span {
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .status .when {
            flex: none;
            margin-inline-start: auto;
        }

        .status.done ha-icon {
            color: var(--trips-good);
        }

        .status.sent ha-icon {
            color: var(--trips-info);
        }

        .status.failed ha-icon {
            color: var(--trips-warn);
        }

        .settings {
            flex: none;
            padding: 2px 10px;
            border-radius: 10px;
            background: var(--trips-tint);
        }

        .setting {
            display: flex;
            align-items: center;
            gap: 10px;
            min-height: 36px;
            font-size: 13px;
        }

        .setting + .setting {
            border-top: 1px solid var(--divider-color);
        }

        .setting-name {
            flex: 1 1 auto;
            min-width: 0;
            line-height: 16px;
        }

        .setting-value {
            flex: none;
            min-width: 34px;
            text-align: end;
            font-size: 12px;
            color: var(--secondary-text-color);
        }

        .setting .look-pills {
            flex: none;
        }

        .slider {
            flex: 0 1 38%;
            min-width: 60px;
            height: 24px;
            touch-action: pan-y;
        }

        .slider:has(input:not(:disabled)) {
            cursor: pointer;
        }

        .setting input[type="range"] {
            display: block;
            box-sizing: border-box;
            width: 100%;
            height: 100%;
            margin: 0;
            appearance: none;
            background: none;
            pointer-events: none;
        }

        .setting input[type="range"]::-webkit-slider-runnable-track {
            height: 8px;
            border-radius: 4px;
            background: linear-gradient(
                90deg,
                var(--primary-color) var(--part),
                color-mix(in srgb, var(--secondary-text-color) 14%, transparent) var(--part)
            );
        }

        .setting input[type="range"]::-moz-range-track {
            height: 8px;
            border-radius: 4px;
            background: linear-gradient(
                90deg,
                var(--primary-color) var(--part),
                color-mix(in srgb, var(--secondary-text-color) 14%, transparent) var(--part)
            );
        }

        .setting input[type="range"]::-webkit-slider-thumb {
            appearance: none;
            width: 16px;
            height: 16px;
            margin-top: -4px;
            border-radius: 50%;
            background: var(--primary-text-color);
        }

        .setting input[type="range"]::-moz-range-thumb {
            width: 16px;
            height: 16px;
            border: 0;
            border-radius: 50%;
            background: var(--primary-text-color);
        }

        .toggle {
            position: relative;
            flex: none;
            width: 34px;
            height: 20px;
            border-radius: 10px;
            background: color-mix(in srgb, var(--secondary-text-color) 30%, transparent);
        }

        .toggle::after {
            content: "";
            position: absolute;
            top: 3px;
            left: 3px;
            width: 14px;
            height: 14px;
            border-radius: 50%;
            background: var(--primary-text-color);
            transition: transform var(--ha-animation-duration-normal, 250ms) ease;
        }

        .toggle.on {
            background: var(--primary-color);
        }

        .toggle.on::after {
            transform: translateX(14px);
        }

        @media (hover: hover) {
            .remote:hover .mark {
                color: var(--primary-text-color);
                background: color-mix(in srgb, var(--secondary-text-color) 40%, var(--card-background-color, #fff));
            }
            .remote.bare:hover .mark,
            .close:hover {
                color: var(--primary-text-color);
                background: var(--trips-lit);
            }
            .tile:has(button.cover:hover) {
                background: var(--trips-lit);
            }
            .slots i:hover {
                box-shadow: inset 1px 0 var(--secondary-text-color);
            }
            .mini-bars div:hover,
            .bar[data-tip]:hover {
                background: var(--trips-lit);
            }
            .tabs button:not(.on):hover {
                color: var(--primary-text-color);
            }
            .service:hover:not(.pinned) {
                border-color: var(--secondary-text-color);
            }
            .trip:hover::before {
                background: var(--trips-lit);
            }
            .speed:hover {
                filter: brightness(1.18);
            }
            .month i[data-tip]:hover {
                outline: 1.5px solid var(--primary-text-color);
            }
            .filled:not(:disabled):hover {
                filter: brightness(1.1);
            }
            .plain:hover {
                text-decoration: underline;
            }
            .command:not(:disabled):hover {
                background: var(--trips-lit);
            }
            .command.active:not(:disabled):hover {
                background: color-mix(in srgb, var(--trips-info) 26%, transparent);
            }
            .command.asks:not(:disabled):hover {
                background: color-mix(in srgb, var(--trips-warn) 26%, transparent);
            }
            /* The shared pill takes no account of a disabled one. */
            .look-pill:not(.on):disabled:hover {
                border-color: var(--divider-color);
            }

            .toggle:not(:disabled):hover {
                background: color-mix(in srgb, var(--secondary-text-color) 45%, transparent);
            }

            .toggle.on:not(:disabled):hover {
                background: var(--primary-color);
                filter: brightness(1.1);
            }

            .slider:hover input:not(:disabled)::-webkit-slider-thumb {
                box-shadow: 0 0 0 4px color-mix(in srgb, var(--secondary-text-color) 24%, transparent);
            }

            .slider:hover input:not(:disabled)::-moz-range-thumb {
                box-shadow: 0 0 0 4px color-mix(in srgb, var(--secondary-text-color) 24%, transparent);
            }

            input[type="date"]:hover,
            input[type="time"]:not(:disabled):hover {
                border-color: var(--secondary-text-color);
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .fold,
            .toggle::after,
            .globe .lap,
            .globe .at,
            .meter i {
                transition: none;
            }
        }
    `,
];
