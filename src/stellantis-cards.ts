/** The bundle's entry: the cards, registered with Home Assistant's card picker. */
import { CARD_VERSION } from "./const";
import { browserLanguage, translate } from "./localize/localize";
import "./stellantis-trips-card";

console.info(
    `%c  STELLANTIS-CARDS \n%c  ${CARD_VERSION}    `,
    "color: orange; font-weight: bold; background: black",
    "color: white; font-weight: bold; background: dimgray",
);

const registry = window as unknown as { customCards?: Record<string, unknown>[] };
registry.customCards = registry.customCards ?? [];
registry.customCards.push({
    type: "stellantis-trips-card",
    name: translate(browserLanguage(), "common.name"),
    description: translate(browserLanguage(), "common.description"),
    documentationURL: "https://github.com/jesmak/stellantis-cards",
    preview: true,
});
