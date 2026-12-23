# Stellantis cards

Home Assistant dashboard cards for the cars of the Stellantis Vehicles integration. The trips card has a car's trips,
distances, records, next service and remote control.

[![GitHub Release][releases-shield]][releases] [![GitHub Release Date][release-date-shield]][releases] [![Downloads][downloads-shield]][releases] [![Marketplace][marketplace-shield]][marketplace] [![License][license-shield]](LICENSE)

<p>
  <picture>
    <source
      media="(prefers-color-scheme: dark)"
      srcset="https://raw.githubusercontent.com/jesmak/stellantis-cards/main/docs/images/trips-dark.png"
    />
    <img
      src="https://raw.githubusercontent.com/jesmak/stellantis-cards/main/docs/images/trips-light.png"
      width="400"
      alt="A plug-in hybrid's range, tank, odometer and share driven on electricity, and under them the day's trips coloured by consumption"
    />
  </picture>
  <picture>
    <source
      media="(prefers-color-scheme: dark)"
      srcset="https://raw.githubusercontent.com/jesmak/stellantis-cards/main/docs/images/year-dark.png"
    />
    <img
      src="https://raw.githubusercontent.com/jesmak/stellantis-cards/main/docs/images/year-light.png"
      width="400"
      alt="The same car's year with a square for each day, green for the days driven on electricity"
    />
  </picture>
</p>

## What is it?

The trips card shows what a Peugeot, Citroën, DS, Opel, Vauxhall, Fiat, Jeep or another car of the
[Stellantis Vehicles](https://github.com/andreadegiovine/homeassistant-stellantis-vehicles) integration has been doing.
It cuts the car's trips from the odometer's history, colours them by consumption, and counts the days, the months and
the records from Home Assistant's long-term statistics. It also tells when the next service is due, and has the car's
remote commands behind its picture.

It works with plug-in hybrids, electric cars and cars on petrol or diesel, and shows what each of them has. Choosing the
car is enough, as the card finds the integration's entities by itself, whatever they are named.

The card isn't made by the integration's author. The integration has a card of its own, which shows the car's state and a
map.

## Installation

The Stellantis Vehicles integration has to be installed and set up first.

### With the Marketplace

1. Open Settings › Marketplace, choose Add from link and paste `https://github.com/jesmak/stellantis-cards`
2. Open Stellantis cards in the Marketplace and choose Install
3. Refresh your browser

### Manual

1. Take `dist/stellantis-cards.js` from the source code of the [latest release][releases] and copy it to the `config/www`
   folder of your Home Assistant installation
2. In Home Assistant settings, open dashboards, click the three dots at the top right and open resources
3. Add a new resource with the path `/local/stellantis-cards.js` and type JavaScript
4. Refresh your browser

## Options

Every option can be set in the card's visual editor.

| Name             | Type    | Description                                                                                                        | Default                   |
| ---------------- | ------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------- |
| `title`          | string  | The card's title. A space hides it                                                                                 | the car's name            |
| `icon_mode`      | string  | `auto` shows a car, and another icon while it is driving or charging. `custom` shows `icon`                        | `auto`                    |
| `icon`           | string  | The icon of the `custom` mode. Without one there is no icon                                                        |                           |
| `icon_color`     | boolean | Whether the icon is coloured while the car is driving or charging                                                  | `true`                    |
| `device`         | string  | The car's device id, for a home with several cars                                                                  | the integration's 1st car |
| `show_picture`   | boolean | Whether the car's picture is shown                                                                                 | `true`                    |
| `line_days`      | number  | How many days the line charts at the top are of, from 1 to 14                                                      | `3`                       |
| `bar_days`       | number  | How many days the bar charts at the top and the figure in the last tile are of, from 1 to 14                       | `14`                      |
| `service_entity` | string  | An `input_datetime` helper that holds a date, for the day a service is booked for, see [Service](#service)         |                           |
| `hide_controls`  | list    | What is left out of the remote control, see [Remote control](#remote-control). With everything left out it is gone | `[]`                      |
| `default_tab`    | string  | The tab open at first, `trips`, `distance` or `records`                                                            | `trips`                   |

## What it shows

**The header** has the car's name and picture. The line under them tells where the car is and since when, and the
temperature outside. While the car is driving or charging, the line tells that instead. When the car tells of its doors
and locks, an open door and an unlocked car are on the line in the warning colour.

**The four tiles** each have a chart. The line charts are of the last three days and the bar charts of the last two
weeks, unless `line_days` and `bar_days` say otherwise. Where Home Assistant keeps less history than that, the line charts
start later. So does the last tile's chart, unless it is the consumption of a car on petrol or diesel.

| Tile     | Plug-in hybrid                                     | Electric             | Petrol or diesel |
| -------- | -------------------------------------------------- | -------------------- | ---------------- |
| Range    | The whole range, and the electric range as a chart | The range            | The range        |
| Tank     | The tank's level                                   | The battery's charge | The tank's level |
| Odometer | The odometer, and each day's distance              | The same             | The same         |
| The last | The share driven on electricity                    | The consumption      | The consumption  |

A car whose consumption can't be told, such as one with no fuel counter, has its battery's charge or the number of its
trips as the last tile.

**Trips** are listed by day, each with its places, times, distance and consumption. On a car that uses fuel, a strip under
a trip is coloured by consumption from start to end, and on a plug-in hybrid green is driving on electricity. A tap on a
trip opens its speed minute by minute.

**Distance** has this month by day, the last twelve months, or the year with a square for each day.

**Records** has the odometer as laps around the world, the next round ten thousand with the date it is likely reached, and
the car's longest day and other records.

### Service

At the end of the tab row is the next service. It is a small button for as long as the service is over 30 days and
1,000 km away, and tells the time or distance left after that. A tap opens when the service is due.

With `service_entity` set, the day the service is booked for can be chosen there. It is shown in place of the warning until
the day has passed. The helper is a date helper made in Settings › Devices & services › Helpers. The card doesn't tell the
car or the garage of the date.

### Remote control

A tap on the car's picture opens the remote control, or on the button in its place when there is no picture. It has the
commands whose entities the integration has made for the car and which are enabled. Not every car carries out every
command, so the ones that do nothing are best left out.

| `hide_controls`   | What it is                                                                     |
| ----------------- | ------------------------------------------------------------------------------ |
| `wakeup`          | Wakes the car, so that it sends its newest state                               |
| `lock`, `unlock`  | The doors. Unlocking needs a second tap within four seconds                    |
| `horn`, `lights`  | The horn and the lights                                                        |
| `preconditioning` | Starts or stops the preconditioning                                            |
| `charging`        | Starts or stops the charging                                                   |
| `preheating`      | The battery's preheating                                                       |
| `car_limit`       | The car's own charging limit of 80 %                                           |
| `limit`           | The limit at which the integration stops the charging, with its switch         |
| `schedule`        | The time the charging starts, sent to the car once it is saved, and its switch |

The integration takes one command at a time, so the buttons wait until the car has answered. How the last command went is
told under them.

### Size

The card is always nine rows high and a section wide in a sections view, whatever it shows. When there is no room for the
tabs' icons and names, it shows the names alone, and the icons alone where the names don't fit either.

## Examples

A car with a helper for the service's date:

```yaml
type: custom:stellantis-trips-card
service_entity: input_datetime.car_service
```

One of several cars, with only the locks and waking in its remote control:

```yaml
type: custom:stellantis-trips-card
device: 0123456789abcdef0123456789abcdef
title: Family car
hide_controls:
  - horn
  - lights
  - preconditioning
  - charging
  - preheating
  - car_limit
  - limit
  - schedule
```

## Data

Everything comes from the integration's entities in your own Home Assistant. The card asks nothing from the internet.

- **Trips and the tiles' charts** come from the recorder's history, at most two weeks of it. Home Assistant keeps ten days
  unless `purge_keep_days` says otherwise. A trip ends when the odometer has stood still for over five minutes, or
  for longer when the integration asks the car less often. Moves of under half a kilometre are left out.
- **Days, months and records** come from the long-term statistics, which Home Assistant keeps for good. They start from the
  day the integration was set up. A day right after a gap in them holds the whole gap's distance, so it isn't counted in the
  records.
- **Speeds** are estimates from the odometer's steps, unless the integration tells a trip's top speed.
- **Places** are the names of your zones. The integration updates the location when a trip ends, so the way there isn't
  known.
- **Units** are those of the integration's entities.

The entities for the mileage, the fuel consumption's total, the temperature, the battery and the ranges have to be enabled
and recorded for the parts that show them.

This card is unofficial. It isn't affiliated with or endorsed by Stellantis or its brands.

## Translating

The card's texts are in `src/localize/languages/`, one JSON file per language, named by its language code, such as
`en.json` and `fi.json`. To add a language, copy `en.json` to the new language's code, such as `sv.json`, and translate
the values. A file may name a region, such as `pt-br.json`. It is used for `pt-BR`, falling back to a file for the
language alone (`pt.json`), and then to English. Nothing else needs changing. The card finds the file by itself and uses
it when Home Assistant is set to that language. A text left out falls back to English.

| Language | State      |
| -------- | ---------- |
| English  | Up to date |
| Finnish  | Up to date |

A language that is up to date has every text of the latest release. One that matches an older version was complete
for that version, and shows the texts added or changed since then in English, or as they were. A translation is
accepted when it has every text `en.json` has, and it brings its language up to date. The table is updated at each
release, so leave it as it is in a pull request.

## Development

Requires Node 22.13 or newer.

```
npm install
npm run check
```

`npm run check` typechecks, lints, checks formatting, runs the tests and builds `dist/stellantis-cards.js`, which is
the file the Marketplace installs and is committed to the repository.

| Path                           | What it contains                                                        |
| ------------------------------ | ----------------------------------------------------------------------- |
| `src/stellantis-cards.ts`      | The entry, which registers the card with the card picker                |
| `src/stellantis-trips-card.ts` | The trips card itself, its header, service and remote control           |
| `src/views.ts`                 | The tiles and what the tabs show                                        |
| `src/tabs.ts`                  | What the tab row shows by its room                                      |
| `src/car.ts`                   | Finding the car's entities and what it runs on                          |
| `src/history.ts`               | Reading the recorder's history                                          |
| `src/trips.ts`                 | Cutting the history into trips                                          |
| `src/days.ts`                  | The days' statistics, the months and the records                        |
| `src/figures.ts`               | The colours of consumption and the tiles' days                          |
| `src/commands.ts`              | The remote commands and how the last one went                           |
| `src/service.ts`               | When the service is due or booked                                       |
| `src/picture.ts`               | Framing the car in its picture                                          |
| `src/format.ts`                | Writing numbers, distances, times and dates                             |
| `src/units.ts`                 | Miles, gallons and the ways to tell consumption                         |
| `src/styles.ts`                | The card's own styles                                                   |
| `src/tips.ts`                  | The charts' tooltips                                                    |
| `src/look.ts`, `src/fade.ts`   | Styles and the lists' fading edges shared with the author's other cards |
| `src/editor.ts`                | The visual editor                                                       |
| `src/editor-parts.ts`          | Editor fields shared with the author's other cards                      |
| `src/localize/languages/`      | The card's texts, one JSON file per language                            |
| `docs/screenshots.json`        | The made-up data the README's screenshots are taken from                |
| `tests/`                       | Tests, run with vitest                                                  |

## Contributing

Pull requests are welcome. Open them against the `dev` branch, where the work for the next release is collected.
`main` holds the latest release and moves only when a new one is made, so this README always describes the released
version.

## Support

Hey dude! Help me out for a couple of :beers: or a :coffee:!

<a href="https://www.buymeacoffee.com/jesmak"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-black.png" height="40" alt="Buy me a coffee"></a>

## Thanks

To [@andreadegiovine](https://github.com/andreadegiovine) for the Stellantis Vehicles integration, which this card is
made for.

## License

MIT, see [LICENSE](LICENSE).

[releases-shield]: https://img.shields.io/github/release/jesmak/stellantis-cards.svg?style=for-the-badge
[release-date-shield]: https://img.shields.io/github/release-date/jesmak/stellantis-cards?style=for-the-badge
[releases]: https://github.com/jesmak/stellantis-cards/releases
[downloads-shield]: https://img.shields.io/github/downloads/jesmak/stellantis-cards/total.svg?style=for-the-badge
[marketplace-shield]: https://img.shields.io/badge/Marketplace-Custom-orange.svg?style=for-the-badge
[marketplace]: https://my.home-assistant.io/redirect/marketplace_repository/?owner=jesmak&repository=stellantis-cards&category=plugin
[license-shield]: https://img.shields.io/github/license/jesmak/stellantis-cards.svg?style=for-the-badge
