/*! stellantis-cards 1.0.0 | MIT License */
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __decorateClass = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc(target, key) : target;
  for (var i7 = decorators.length - 1, decorator; i7 >= 0; i7--)
    if (decorator = decorators[i7])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp(target, key, result);
  return result;
};

// src/const.ts
var CARD_VERSION = "1.0.0";
var ROWS = 9;
var HEIGHT_PX = ROWS * 64 - 8;
var MOST_DAYS = 14;
var LINE_DAYS = 3;
var NARROW_PX = 400;

// src/localize/languages/en.json
var en_default = {
  common: {
    name: "Stellantis trips card",
    description: "A car's trips, distances, records, service and remote control, from the Stellantis Vehicles integration",
    invalid_configuration: "Invalid configuration",
    invalid_device: "Invalid car (device). It must be a device's ID.",
    invalid_title: "Invalid title. It must be text.",
    invalid_icon: "Invalid icon. It must be text, such as mdi:car.",
    invalid_icon_mode: "Invalid icon_mode. It must be auto or custom.",
    invalid_icon_color: "Invalid icon_color. It must be true or false.",
    invalid_show_picture: "Invalid show_picture. It must be true or false.",
    invalid_line_days: "Invalid line_days. It must be a whole number from 1 to 14.",
    invalid_bar_days: "Invalid bar_days. It must be a whole number from 1 to 14.",
    invalid_service_entity: "Invalid service_entity. It must be an input_datetime entity.",
    invalid_default_tab: "Invalid default_tab. It must be trips, distance or records.",
    invalid_hide_controls: "Invalid hide_controls. The README lists the controls it can have.",
    no_cars: "The Stellantis Vehicles integration has no car",
    missing: "Car not found",
    failed: "The car's data is not available right now",
    home: "Home",
    not_home: "Away",
    today: "Today",
    yesterday: "Yesterday",
    no_data: "no data",
    not_driven: "not driven",
    save: "Save",
    close: "Close"
  },
  tabs: {
    trips: "Trips",
    distance: "Distance",
    records: "Records"
  },
  state: {
    driving: "Driving",
    driving_since: "Driving since {time}",
    charging: "Charging",
    charging_until: "Charging, ready at {time}",
    since: "since {time}",
    since_day: "since {date}",
    locked: "locked",
    unlocked: "unlocked",
    door_trunk: "Trunk open",
    door_driver: "Driver's door open",
    door_passenger: "Passenger's door open",
    door_rear_left: "Rear left door open",
    door_rear_right: "Rear right door open"
  },
  tile: {
    range: "Range",
    electric_range: "electric {distance}",
    full_range: "full {distance}",
    battery: "Battery",
    charged: "charged {date}",
    filled: "filled {date}",
    odometer: "Odometer",
    today: "today {distance}",
    use: "Consumption",
    weeks: "2 weeks",
    day: "1 day",
    days: "{days} days",
    trip: "{count} trip",
    trips_count: "{count} trips"
  },
  electric: {
    name: "On electricity",
    driven: "on electricity",
    part: "{distance} on electricity"
  },
  fuel: {
    tank: "Tank",
    range: "range",
    used: "Fuel"
  },
  trip: {
    none: "No trips in the last days",
    speed: "The trip's speed",
    about: "about {speed}",
    battery: "battery {level} %",
    top: "top {speed}",
    top_about: "at most about {speed}"
  },
  distance: {
    months: "12 months",
    year: "Year by day",
    driven: "Driven",
    per_day: "Per day",
    per_month: "Per month",
    per_driven_day: "Per driving day",
    top_month: "Most",
    driven_days: "Driving days",
    days: "days",
    share: "Share",
    after_gap: "{distance} after a gap"
  },
  record: {
    laps: "{laps} times around the world",
    next: "{distance} is next",
    left: "{distance} to go",
    left_until: "{distance} to go, about {date}",
    longest_day: "Longest day",
    longest_free: "Longest electric day",
    streak: "Electric streak",
    day: "{count} driving day",
    days: "{count} driving days",
    top_month: "Longest month",
    warmest: "Warmest driving day",
    coldest: "Coldest driving day"
  },
  service: {
    title: "Service",
    pill_today: "today",
    pill_late: "{days} days late",
    pill_late_day: "a day late",
    pill_over: "late",
    pill_soon: "in {days} days",
    pill_soon_day: "in a day",
    pill_soon_distance: "in {distance}",
    was_due: "It was due on {date}",
    driven_since: "Driven {distance} since",
    over: "The service interval has been passed by {distance}",
    due_both: "Due by {date} or after {distance}",
    due_date: "Due by {date}",
    due_distance: "Due after {distance}",
    unknown: "The car doesn't tell its next service",
    booked: "Booked day",
    remove: "Remove booking"
  },
  control: {
    title: "Remote control",
    none: "No commands yet",
    sent: "{name}, reaching the car",
    sent_unnamed: "Reaching the car",
    done: "{name} succeeded",
    silent: "{name}, no answer from the car",
    refused: "{name} failed",
    car_limit: "The car's charging limit",
    full: "Full",
    limit: "Stop charging at",
    schedule: "Charging starts"
  },
  command: {
    confirm: "Confirm",
    wakeup: "Wake up",
    wakeup_name: "Wake-up",
    lock: "Lock",
    lock_name: "Locking",
    unlock: "Unlock",
    unlock_name: "Unlocking",
    horn: "Horn",
    horn_name: "Horn",
    lights: "Lights",
    lights_name: "Lights",
    preconditioning: "Climate",
    preconditioning_name: "Preconditioning",
    preconditioning_stop: "Stop",
    preconditioning_stop_name: "Stopping the preconditioning",
    charging: "Charge",
    charging_name: "Charging",
    charging_stop: "Stop",
    charging_stop_name: "Stopping the charging",
    preheating: "Preheat",
    preheating_name: "Battery preheating",
    preheating_stop: "Stop",
    preheating_stop_name: "Stopping the battery preheating",
    car_limit_name: "Charging limit 80 %",
    car_limit_off_name: "Removing the charging limit",
    limit_name: "Charging stop limit",
    schedule_name: "Charging schedule"
  },
  editor: {
    default_title: "the car's name",
    title: "Title",
    title_helper: "Left empty, the title shown is {title}. If a space is set as its content, the title is hidden.",
    icon_mode: "Icon",
    icon_mode_auto: "Automatic",
    icon_mode_custom: "Custom",
    icon: "Custom icon",
    icon_helper: "Left empty, no icon is shown",
    icon_color: "Colour the icon by state",
    device: "Car",
    show_picture: "Show the car's picture",
    line_days: "Range of the line charts at the top",
    line_days_helper: "Home Assistant keeps 10 days of history by default",
    bar_days: "Range of the bar charts at the top",
    bar_days_helper: "The figure in the last tile is of the same days",
    days: "days",
    service_entity: "Date of a booked service",
    service_entity_helper: "A date helper that keeps the day chosen on the card. Without one the card only tells when the service is due.",
    shown: "Functions in the remote control",
    shown_helper: "The remote control opens from the car's picture, or from a button in its place. With nothing chosen there is none.",
    control_wakeup: "Waking the car",
    control_lock: "Locking the doors",
    control_unlock: "Unlocking the doors",
    control_horn: "Horn",
    control_lights: "Lights",
    control_preconditioning: "Preconditioning",
    control_charging: "Starting and stopping the charging",
    control_preheating: "Battery preheating",
    control_car_limit: "The car's own charging limit",
    control_limit: "The integration's charging limit",
    control_schedule: "Charging start time",
    default_tab: "Tab open at first",
    default_tab_trips: "Trips",
    default_tab_distance: "Distance",
    default_tab_records: "Records"
  }
};

// src/localize/languages/fi.json
var fi_default = {
  common: {
    name: "Stellantis-auton matkat",
    description: "Auton matkat, kilometrit, enn\xE4tykset, huolto ja et\xE4ohjaus Stellantis Vehicles -integraatiosta",
    invalid_configuration: "Virheellinen konfiguraatio",
    invalid_device: "Virheellinen auto (device). Sen on oltava laitteen tunniste.",
    invalid_title: "Virheellinen otsikko (title). Sen on oltava teksti\xE4.",
    invalid_icon: "Virheellinen kuvake (icon). Sen on oltava teksti\xE4, esimerkiksi mdi:car.",
    invalid_icon_mode: "Virheellinen kuvakkeen valinta (icon_mode). Sen on oltava auto tai custom.",
    invalid_icon_color: "Virheellinen kuvakkeen v\xE4ritys (icon_color). Sen on oltava true tai false.",
    invalid_show_picture: "Virheellinen kuvan valinta (show_picture). Sen on oltava true tai false.",
    invalid_line_days: "Virheellinen viivakaavioiden aikav\xE4li (line_days). Sen on oltava kokonaisluku v\xE4lilt\xE4 1\u201314.",
    invalid_bar_days: "Virheellinen pylv\xE4skaavioiden aikav\xE4li (bar_days). Sen on oltava kokonaisluku v\xE4lilt\xE4 1\u201314.",
    invalid_service_entity: "Virheellinen huollon p\xE4iv\xE4m\xE4\xE4r\xE4 (service_entity). Sen on oltava input_datetime-entiteetti.",
    invalid_default_tab: "Virheellinen v\xE4lilehti (default_tab). Sen on oltava trips, distance tai records.",
    invalid_hide_controls: "Virheellinen piilotettujen toimintojen luettelo (hide_controls). README luettelee toiminnot.",
    no_cars: "Stellantis Vehicles -integraatiossa ei ole autoa",
    missing: "Autoa ei l\xF6ydy",
    failed: "Auton tiedot eiv\xE4t ole juuri nyt saatavilla",
    home: "Koti",
    not_home: "Muualla",
    today: "T\xE4n\xE4\xE4n",
    yesterday: "Eilen",
    no_data: "ei tietoja",
    not_driven: "ei ajoa",
    save: "Tallenna",
    close: "Sulje"
  },
  tabs: {
    trips: "Matkat",
    distance: "Kilometrit",
    records: "Enn\xE4tykset"
  },
  state: {
    driving: "Ajossa",
    driving_since: "Ajossa klo {time} alkaen",
    charging: "Latautuu",
    charging_until: "Latautuu, valmis klo {time}",
    since: "klo {time} alkaen",
    since_day: "{date} alkaen",
    locked: "lukittu",
    unlocked: "lukitsematta",
    door_trunk: "Takaluukku auki",
    door_driver: "Kuljettajan ovi auki",
    door_passenger: "Matkustajan ovi auki",
    door_rear_left: "Vasen takaovi auki",
    door_rear_right: "Oikea takaovi auki"
  },
  tile: {
    range: "Kantama",
    electric_range: "s\xE4hk\xF6ll\xE4 {distance}",
    full_range: "t\xE4ydell\xE4 {distance}",
    battery: "Akku",
    charged: "ladattu {date}",
    filled: "tankattu {date}",
    odometer: "Mittarilukema",
    today: "t\xE4n\xE4\xE4n {distance}",
    use: "Kulutus",
    weeks: "2 viikkoa",
    day: "1 pv",
    days: "{days} pv",
    trip: "{count} matka",
    trips_count: "{count} matkaa"
  },
  electric: {
    name: "S\xE4hk\xF6ll\xE4",
    driven: "s\xE4hk\xF6ll\xE4",
    part: "{distance} s\xE4hk\xF6ll\xE4"
  },
  fuel: {
    tank: "Tankki",
    range: "kantama",
    used: "Polttoainetta"
  },
  trip: {
    none: "Ei matkoja viime p\xE4ivilt\xE4",
    speed: "Matkan nopeus",
    about: "noin {speed}",
    battery: "akku {level} %",
    top: "huippu {speed}",
    top_about: "enint\xE4\xE4n noin {speed}"
  },
  distance: {
    months: "12 kuukautta",
    year: "Vuosi p\xE4ivitt\xE4in",
    driven: "Ajettu",
    per_day: "P\xE4iv\xE4ss\xE4",
    per_month: "Kuukaudessa",
    per_driven_day: "Ajop\xE4iv\xE4ss\xE4",
    top_month: "Eniten",
    driven_days: "Ajop\xE4ivi\xE4",
    days: "p\xE4iv\xE4\xE4",
    share: "Osuus",
    after_gap: "{distance} katkon j\xE4lkeen"
  },
  record: {
    laps: "{laps} kertaa maapallon ymp\xE4ri",
    next: "Seuraavaksi {distance}",
    left: "viel\xE4 {distance}",
    left_until: "viel\xE4 {distance}, noin {date}",
    longest_day: "Pisin ajop\xE4iv\xE4",
    longest_free: "Pisin p\xE4iv\xE4 s\xE4hk\xF6ll\xE4",
    streak: "Putki s\xE4hk\xF6ll\xE4",
    day: "{count} ajop\xE4iv\xE4",
    days: "{count} ajop\xE4iv\xE4\xE4",
    top_month: "Ajetuin kuukausi",
    warmest: "L\xE4mpimin ajop\xE4iv\xE4",
    coldest: "Kylmin ajop\xE4iv\xE4"
  },
  service: {
    title: "Huolto",
    pill_today: "t\xE4n\xE4\xE4n",
    pill_late: "{days} pv my\xF6h\xE4ss\xE4",
    pill_late_day: "p\xE4iv\xE4n my\xF6h\xE4ss\xE4",
    pill_over: "my\xF6h\xE4ss\xE4",
    pill_soon: "{days} pv p\xE4\xE4st\xE4",
    pill_soon_day: "p\xE4iv\xE4n p\xE4\xE4st\xE4",
    pill_soon_distance: "{distance} p\xE4\xE4st\xE4",
    was_due: "Olisi pit\xE4nyt tehd\xE4 {date}",
    driven_since: "Sen j\xE4lkeen on ajettu {distance}",
    over: "Huoltov\xE4li on ylittynyt, {distance} liikaa",
    due_both: "Viimeist\xE4\xE4n {date} tai kun on ajettu {distance}",
    due_date: "Viimeist\xE4\xE4n {date}",
    due_distance: "Viimeist\xE4\xE4n kun on ajettu {distance}",
    unknown: "Auto ei kerro seuraavaa huoltoa",
    booked: "Varattu p\xE4iv\xE4",
    remove: "Poista varaus"
  },
  control: {
    title: "Ohjaus",
    none: "Ei aiempia komentoja",
    sent: "{name}, yhdistet\xE4\xE4n autoon",
    sent_unnamed: "Yhdistet\xE4\xE4n autoon",
    done: "{name} onnistui",
    silent: "{name}, auto ei vastannut",
    refused: "{name} ei onnistunut",
    car_limit: "Auton latausraja",
    full: "T\xE4yteen",
    limit: "Lopeta lataus",
    schedule: "Lataus alkaa"
  },
  command: {
    confirm: "Varmista",
    wakeup: "Her\xE4t\xE4 auto",
    wakeup_name: "Her\xE4tys",
    lock: "Lukitse",
    lock_name: "Lukitus",
    unlock: "Avaa ovet",
    unlock_name: "Lukituksen avaus",
    horn: "\xC4\xE4nimerkki",
    horn_name: "\xC4\xE4nimerkki",
    lights: "Valot",
    lights_name: "Valot",
    preconditioning: "Esi-ilmastoi",
    preconditioning_name: "Esi-ilmastointi",
    preconditioning_stop: "Lopeta",
    preconditioning_stop_name: "Esi-ilmastoinnin lopetus",
    charging: "Lataa",
    charging_name: "Lataus",
    charging_stop: "Lopeta",
    charging_stop_name: "Latauksen lopetus",
    preheating: "Esil\xE4mmit\xE4",
    preheating_name: "Akun esil\xE4mmitys",
    preheating_stop: "Lopeta",
    preheating_stop_name: "Akun esil\xE4mmityksen lopetus",
    car_limit_name: "Latausraja 80 %",
    car_limit_off_name: "Latausrajan poisto",
    limit_name: "Latauksen lopetusraja",
    schedule_name: "Latauksen ajastus"
  },
  editor: {
    default_title: "auton nimi",
    title: "Otsikko",
    title_helper: "Tyhj\xE4ksi j\xE4tettyn\xE4 otsikkona n\xE4ytet\xE4\xE4n {title}. Jos sis\xE4ll\xF6ksi asetetaan v\xE4lily\xF6nti, otsikko piilotetaan.",
    icon_mode: "Kuvake",
    icon_mode_auto: "Automaattinen",
    icon_mode_custom: "Oma",
    icon: "Oma kuvake",
    icon_helper: "Tyhj\xE4ksi j\xE4tettyn\xE4 kuvaketta ei n\xE4ytet\xE4",
    icon_color: "V\xE4rit\xE4 kuvake tilan mukaan",
    device: "Auto",
    show_picture: "N\xE4yt\xE4 auton kuva",
    line_days: "Yl\xE4osan viivakaavioiden aikav\xE4li",
    line_days_helper: "Home Assistant s\xE4ilytt\xE4\xE4 historian oletuksena 10 p\xE4iv\xE4n ajalta",
    bar_days: "Yl\xE4osan pylv\xE4skaavioiden aikav\xE4li",
    bar_days_helper: "Koskee my\xF6s viimeisen ruudun lukua",
    days: "pv",
    service_entity: "Varatun huollon p\xE4iv\xE4m\xE4\xE4r\xE4",
    service_entity_helper: "P\xE4iv\xE4m\xE4\xE4r\xE4-apuri, johon kortilla valittu p\xE4iv\xE4 tallennetaan. Ilman sit\xE4 kortilla n\xE4kyy vain, milloin huolto on teht\xE4v\xE4.",
    shown: "Ohjauksessa n\xE4ytett\xE4v\xE4t toiminnot",
    shown_helper: "Ohjaus avautuu auton kuvasta tai sen paikalla olevasta painikkeesta. Jos mit\xE4\xE4n ei ole valittu, ohjausta ei ole.",
    control_wakeup: "Auton her\xE4tys",
    control_lock: "Ovien lukitus",
    control_unlock: "Lukituksen avaus",
    control_horn: "\xC4\xE4nimerkki",
    control_lights: "Valot",
    control_preconditioning: "Esi-ilmastointi",
    control_charging: "Latauksen aloitus ja lopetus",
    control_preheating: "Akun esil\xE4mmitys",
    control_car_limit: "Auton oma latausraja",
    control_limit: "Integraation latausraja",
    control_schedule: "Latauksen alkamisaika",
    default_tab: "Ensimm\xE4isen\xE4 avoin v\xE4lilehti",
    default_tab_trips: "Matkat",
    default_tab_distance: "Kilometrit",
    default_tab_records: "Enn\xE4tykset"
  }
};

// src/localize/localize.ts
var FILES = { "./languages/en.json": en_default, "./languages/fi.json": fi_default };
var LANGUAGES = Object.fromEntries(
  Object.entries(FILES).map(([path, table]) => [path.replace(/^.*\/|\.json$/g, "").toLowerCase(), table])
);
var LANGUAGE_CODES = Object.keys(LANGUAGES).sort();
function translate(language, key) {
  for (const code of languageCodes(language)) {
    const text = read(LANGUAGES[code], key);
    if (text !== void 0) {
      return text;
    }
  }
  return read(LANGUAGES.en, key) ?? key;
}
function languageCodes(language) {
  const tag = (language ?? "en").trim().toLowerCase().replace(/_/g, "-");
  const base = tag.split("-")[0];
  return tag === base ? [base] : [tag, base];
}
function read(table, key) {
  let value = table;
  for (const part of key.split(".")) {
    if (value === null || typeof value !== "object") {
      return void 0;
    }
    value = value[part];
  }
  return typeof value === "string" ? value : void 0;
}
function browserLanguage() {
  return document.documentElement.lang || navigator.language || "en";
}

// node_modules/@lit/reactive-element/css-tag.js
var t = globalThis;
var e = t.ShadowRoot && (void 0 === t.ShadyCSS || t.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype;
var s = /* @__PURE__ */ Symbol();
var o = /* @__PURE__ */ new WeakMap();
var n = class {
  constructor(t6, e6, o6) {
    if (this._$cssResult$ = true, o6 !== s) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t6, this.t = e6;
  }
  get styleSheet() {
    let t6 = this.o;
    const s5 = this.t;
    if (e && void 0 === t6) {
      const e6 = void 0 !== s5 && 1 === s5.length;
      e6 && (t6 = o.get(s5)), void 0 === t6 && ((this.o = t6 = new CSSStyleSheet()).replaceSync(this.cssText), e6 && o.set(s5, t6));
    }
    return t6;
  }
  toString() {
    return this.cssText;
  }
};
var r = (t6) => new n("string" == typeof t6 ? t6 : t6 + "", void 0, s);
var i = (t6, ...e6) => {
  const o6 = 1 === t6.length ? t6[0] : e6.reduce((e7, s5, o7) => e7 + ((t7) => {
    if (true === t7._$cssResult$) return t7.cssText;
    if ("number" == typeof t7) return t7;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + t7 + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s5) + t6[o7 + 1], t6[0]);
  return new n(o6, t6, s);
};
var S = (s5, o6) => {
  if (e) s5.adoptedStyleSheets = o6.map((t6) => t6 instanceof CSSStyleSheet ? t6 : t6.styleSheet);
  else for (const e6 of o6) {
    const o7 = document.createElement("style"), n5 = t.litNonce;
    void 0 !== n5 && o7.setAttribute("nonce", n5), o7.textContent = e6.cssText, s5.appendChild(o7);
  }
};
var c = e ? (t6) => t6 : (t6) => t6 instanceof CSSStyleSheet ? ((t7) => {
  let e6 = "";
  for (const s5 of t7.cssRules) e6 += s5.cssText;
  return r(e6);
})(t6) : t6;

// node_modules/@lit/reactive-element/reactive-element.js
var { is: i2, defineProperty: e2, getOwnPropertyDescriptor: h, getOwnPropertyNames: r2, getOwnPropertySymbols: o2, getPrototypeOf: n2 } = Object;
var a = globalThis;
var c2 = a.trustedTypes;
var l = c2 ? c2.emptyScript : "";
var p = a.reactiveElementPolyfillSupport;
var d = (t6, s5) => t6;
var u = { toAttribute(t6, s5) {
  switch (s5) {
    case Boolean:
      t6 = t6 ? l : null;
      break;
    case Object:
    case Array:
      t6 = null == t6 ? t6 : JSON.stringify(t6);
  }
  return t6;
}, fromAttribute(t6, s5) {
  let i7 = t6;
  switch (s5) {
    case Boolean:
      i7 = null !== t6;
      break;
    case Number:
      i7 = null === t6 ? null : Number(t6);
      break;
    case Object:
    case Array:
      try {
        i7 = JSON.parse(t6);
      } catch (t7) {
        i7 = null;
      }
  }
  return i7;
} };
var f = (t6, s5) => !i2(t6, s5);
var b = { attribute: true, type: String, converter: u, reflect: false, useDefault: false, hasChanged: f };
Symbol.metadata ?? (Symbol.metadata = /* @__PURE__ */ Symbol("metadata")), a.litPropertyMetadata ?? (a.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
var y = class extends HTMLElement {
  static addInitializer(t6) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t6);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t6, s5 = b) {
    if (s5.state && (s5.attribute = false), this._$Ei(), this.prototype.hasOwnProperty(t6) && ((s5 = Object.create(s5)).wrapped = true), this.elementProperties.set(t6, s5), !s5.noAccessor) {
      const i7 = /* @__PURE__ */ Symbol(), h4 = this.getPropertyDescriptor(t6, i7, s5);
      void 0 !== h4 && e2(this.prototype, t6, h4);
    }
  }
  static getPropertyDescriptor(t6, s5, i7) {
    const { get: e6, set: r6 } = h(this.prototype, t6) ?? { get() {
      return this[s5];
    }, set(t7) {
      this[s5] = t7;
    } };
    return { get: e6, set(s6) {
      const h4 = e6?.call(this);
      r6?.call(this, s6), this.requestUpdate(t6, h4, i7);
    }, configurable: true, enumerable: true };
  }
  static getPropertyOptions(t6) {
    return this.elementProperties.get(t6) ?? b;
  }
  static _$Ei() {
    if (this.hasOwnProperty(d("elementProperties"))) return;
    const t6 = n2(this);
    t6.finalize(), void 0 !== t6.l && (this.l = [...t6.l]), this.elementProperties = new Map(t6.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(d("finalized"))) return;
    if (this.finalized = true, this._$Ei(), this.hasOwnProperty(d("properties"))) {
      const t7 = this.properties, s5 = [...r2(t7), ...o2(t7)];
      for (const i7 of s5) this.createProperty(i7, t7[i7]);
    }
    const t6 = this[Symbol.metadata];
    if (null !== t6) {
      const s5 = litPropertyMetadata.get(t6);
      if (void 0 !== s5) for (const [t7, i7] of s5) this.elementProperties.set(t7, i7);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t7, s5] of this.elementProperties) {
      const i7 = this._$Eu(t7, s5);
      void 0 !== i7 && this._$Eh.set(i7, t7);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(s5) {
    const i7 = [];
    if (Array.isArray(s5)) {
      const e6 = new Set(s5.flat(1 / 0).reverse());
      for (const s6 of e6) i7.unshift(c(s6));
    } else void 0 !== s5 && i7.push(c(s5));
    return i7;
  }
  static _$Eu(t6, s5) {
    const i7 = s5.attribute;
    return false === i7 ? void 0 : "string" == typeof i7 ? i7 : "string" == typeof t6 ? t6.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = false, this.hasUpdated = false, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t6) => this.enableUpdating = t6), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t6) => t6(this));
  }
  addController(t6) {
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(t6), void 0 !== this.renderRoot && this.isConnected && t6.hostConnected?.();
  }
  removeController(t6) {
    this._$EO?.delete(t6);
  }
  _$E_() {
    const t6 = /* @__PURE__ */ new Map(), s5 = this.constructor.elementProperties;
    for (const i7 of s5.keys()) this.hasOwnProperty(i7) && (t6.set(i7, this[i7]), delete this[i7]);
    t6.size > 0 && (this._$Ep = t6);
  }
  createRenderRoot() {
    const t6 = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return S(t6, this.constructor.elementStyles), t6;
  }
  connectedCallback() {
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(true), this._$EO?.forEach((t6) => t6.hostConnected?.());
  }
  enableUpdating(t6) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t6) => t6.hostDisconnected?.());
  }
  attributeChangedCallback(t6, s5, i7) {
    this._$AK(t6, i7);
  }
  _$ET(t6, s5) {
    const i7 = this.constructor.elementProperties.get(t6), e6 = this.constructor._$Eu(t6, i7);
    if (void 0 !== e6 && true === i7.reflect) {
      const h4 = (void 0 !== i7.converter?.toAttribute ? i7.converter : u).toAttribute(s5, i7.type);
      this._$Em = t6, null == h4 ? this.removeAttribute(e6) : this.setAttribute(e6, h4), this._$Em = null;
    }
  }
  _$AK(t6, s5) {
    const i7 = this.constructor, e6 = i7._$Eh.get(t6);
    if (void 0 !== e6 && this._$Em !== e6) {
      const t7 = i7.getPropertyOptions(e6), h4 = "function" == typeof t7.converter ? { fromAttribute: t7.converter } : void 0 !== t7.converter?.fromAttribute ? t7.converter : u;
      this._$Em = e6;
      const r6 = h4.fromAttribute(s5, t7.type);
      this[e6] = r6 ?? this._$Ej?.get(e6) ?? r6, this._$Em = null;
    }
  }
  requestUpdate(t6, s5, i7, e6 = false, h4) {
    if (void 0 !== t6) {
      const r6 = this.constructor;
      if (false === e6 && (h4 = this[t6]), i7 ?? (i7 = r6.getPropertyOptions(t6)), !((i7.hasChanged ?? f)(h4, s5) || i7.useDefault && i7.reflect && h4 === this._$Ej?.get(t6) && !this.hasAttribute(r6._$Eu(t6, i7)))) return;
      this.C(t6, s5, i7);
    }
    false === this.isUpdatePending && (this._$ES = this._$EP());
  }
  C(t6, s5, { useDefault: i7, reflect: e6, wrapped: h4 }, r6) {
    i7 && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t6) && (this._$Ej.set(t6, r6 ?? s5 ?? this[t6]), true !== h4 || void 0 !== r6) || (this._$AL.has(t6) || (this.hasUpdated || i7 || (s5 = void 0), this._$AL.set(t6, s5)), true === e6 && this._$Em !== t6 && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t6));
  }
  async _$EP() {
    this.isUpdatePending = true;
    try {
      await this._$ES;
    } catch (t7) {
      Promise.reject(t7);
    }
    const t6 = this.scheduleUpdate();
    return null != t6 && await t6, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [t8, s6] of this._$Ep) this[t8] = s6;
        this._$Ep = void 0;
      }
      const t7 = this.constructor.elementProperties;
      if (t7.size > 0) for (const [s6, i7] of t7) {
        const { wrapped: t8 } = i7, e6 = this[s6];
        true !== t8 || this._$AL.has(s6) || void 0 === e6 || this.C(s6, void 0, i7, e6);
      }
    }
    let t6 = false;
    const s5 = this._$AL;
    try {
      t6 = this.shouldUpdate(s5), t6 ? (this.willUpdate(s5), this._$EO?.forEach((t7) => t7.hostUpdate?.()), this.update(s5)) : this._$EM();
    } catch (s6) {
      throw t6 = false, this._$EM(), s6;
    }
    t6 && this._$AE(s5);
  }
  willUpdate(t6) {
  }
  _$AE(t6) {
    this._$EO?.forEach((t7) => t7.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = true, this.firstUpdated(t6)), this.updated(t6);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = false;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t6) {
    return true;
  }
  update(t6) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((t7) => this._$ET(t7, this[t7]))), this._$EM();
  }
  updated(t6) {
  }
  firstUpdated(t6) {
  }
};
y.elementStyles = [], y.shadowRootOptions = { mode: "open" }, y[d("elementProperties")] = /* @__PURE__ */ new Map(), y[d("finalized")] = /* @__PURE__ */ new Map(), p?.({ ReactiveElement: y }), (a.reactiveElementVersions ?? (a.reactiveElementVersions = [])).push("2.1.2");

// node_modules/lit-html/lit-html.js
var t2 = globalThis;
var i3 = (t6) => t6;
var s2 = t2.trustedTypes;
var e3 = s2 ? s2.createPolicy("lit-html", { createHTML: (t6) => t6 }) : void 0;
var h2 = "$lit$";
var o3 = `lit$${Math.random().toFixed(9).slice(2)}$`;
var n3 = "?" + o3;
var r3 = `<${n3}>`;
var l2 = document;
var c3 = () => l2.createComment("");
var a2 = (t6) => null === t6 || "object" != typeof t6 && "function" != typeof t6;
var u2 = Array.isArray;
var d2 = (t6) => u2(t6) || "function" == typeof t6?.[Symbol.iterator];
var f2 = "[ 	\n\f\r]";
var v = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g;
var _ = /-->/g;
var m = />/g;
var p2 = RegExp(`>|${f2}(?:([^\\s"'>=/]+)(${f2}*=${f2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g");
var g = /'/g;
var $ = /"/g;
var y2 = /^(?:script|style|textarea|title)$/i;
var x = (t6) => (i7, ...s5) => ({ _$litType$: t6, strings: i7, values: s5 });
var b2 = x(1);
var w = x(2);
var T = x(3);
var E = /* @__PURE__ */ Symbol.for("lit-noChange");
var A = /* @__PURE__ */ Symbol.for("lit-nothing");
var C = /* @__PURE__ */ new WeakMap();
var P = l2.createTreeWalker(l2, 129);
function V(t6, i7) {
  if (!u2(t6) || !t6.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return void 0 !== e3 ? e3.createHTML(i7) : i7;
}
var N = (t6, i7) => {
  const s5 = t6.length - 1, e6 = [];
  let n5, l3 = 2 === i7 ? "<svg>" : 3 === i7 ? "<math>" : "", c5 = v;
  for (let i8 = 0; i8 < s5; i8++) {
    const s6 = t6[i8];
    let a3, u5, d3 = -1, f3 = 0;
    for (; f3 < s6.length && (c5.lastIndex = f3, u5 = c5.exec(s6), null !== u5); ) f3 = c5.lastIndex, c5 === v ? "!--" === u5[1] ? c5 = _ : void 0 !== u5[1] ? c5 = m : void 0 !== u5[2] ? (y2.test(u5[2]) && (n5 = RegExp("</" + u5[2], "g")), c5 = p2) : void 0 !== u5[3] && (c5 = p2) : c5 === p2 ? ">" === u5[0] ? (c5 = n5 ?? v, d3 = -1) : void 0 === u5[1] ? d3 = -2 : (d3 = c5.lastIndex - u5[2].length, a3 = u5[1], c5 = void 0 === u5[3] ? p2 : '"' === u5[3] ? $ : g) : c5 === $ || c5 === g ? c5 = p2 : c5 === _ || c5 === m ? c5 = v : (c5 = p2, n5 = void 0);
    const x2 = c5 === p2 && t6[i8 + 1].startsWith("/>") ? " " : "";
    l3 += c5 === v ? s6 + r3 : d3 >= 0 ? (e6.push(a3), s6.slice(0, d3) + h2 + s6.slice(d3) + o3 + x2) : s6 + o3 + (-2 === d3 ? i8 : x2);
  }
  return [V(t6, l3 + (t6[s5] || "<?>") + (2 === i7 ? "</svg>" : 3 === i7 ? "</math>" : "")), e6];
};
var S2 = class _S {
  constructor({ strings: t6, _$litType$: i7 }, e6) {
    let r6;
    this.parts = [];
    let l3 = 0, a3 = 0;
    const u5 = t6.length - 1, d3 = this.parts, [f3, v3] = N(t6, i7);
    if (this.el = _S.createElement(f3, e6), P.currentNode = this.el.content, 2 === i7 || 3 === i7) {
      const t7 = this.el.content.firstChild;
      t7.replaceWith(...t7.childNodes);
    }
    for (; null !== (r6 = P.nextNode()) && d3.length < u5; ) {
      if (1 === r6.nodeType) {
        if (r6.hasAttributes()) for (const t7 of r6.getAttributeNames()) if (t7.endsWith(h2)) {
          const i8 = v3[a3++], s5 = r6.getAttribute(t7).split(o3), e7 = /([.?@])?(.*)/.exec(i8);
          d3.push({ type: 1, index: l3, name: e7[2], strings: s5, ctor: "." === e7[1] ? I : "?" === e7[1] ? L : "@" === e7[1] ? z : H }), r6.removeAttribute(t7);
        } else t7.startsWith(o3) && (d3.push({ type: 6, index: l3 }), r6.removeAttribute(t7));
        if (y2.test(r6.tagName)) {
          const t7 = r6.textContent.split(o3), i8 = t7.length - 1;
          if (i8 > 0) {
            r6.textContent = s2 ? s2.emptyScript : "";
            for (let s5 = 0; s5 < i8; s5++) r6.append(t7[s5], c3()), P.nextNode(), d3.push({ type: 2, index: ++l3 });
            r6.append(t7[i8], c3());
          }
        }
      } else if (8 === r6.nodeType) if (r6.data === n3) d3.push({ type: 2, index: l3 });
      else {
        let t7 = -1;
        for (; -1 !== (t7 = r6.data.indexOf(o3, t7 + 1)); ) d3.push({ type: 7, index: l3 }), t7 += o3.length - 1;
      }
      l3++;
    }
  }
  static createElement(t6, i7) {
    const s5 = l2.createElement("template");
    return s5.innerHTML = t6, s5;
  }
};
function M(t6, i7, s5 = t6, e6) {
  if (i7 === E) return i7;
  let h4 = void 0 !== e6 ? s5._$Co?.[e6] : s5._$Cl;
  const o6 = a2(i7) ? void 0 : i7._$litDirective$;
  return h4?.constructor !== o6 && (h4?._$AO?.(false), void 0 === o6 ? h4 = void 0 : (h4 = new o6(t6), h4._$AT(t6, s5, e6)), void 0 !== e6 ? (s5._$Co ?? (s5._$Co = []))[e6] = h4 : s5._$Cl = h4), void 0 !== h4 && (i7 = M(t6, h4._$AS(t6, i7.values), h4, e6)), i7;
}
var R = class {
  constructor(t6, i7) {
    this._$AV = [], this._$AN = void 0, this._$AD = t6, this._$AM = i7;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t6) {
    const { el: { content: i7 }, parts: s5 } = this._$AD, e6 = (t6?.creationScope ?? l2).importNode(i7, true);
    P.currentNode = e6;
    let h4 = P.nextNode(), o6 = 0, n5 = 0, r6 = s5[0];
    for (; void 0 !== r6; ) {
      if (o6 === r6.index) {
        let i8;
        2 === r6.type ? i8 = new k(h4, h4.nextSibling, this, t6) : 1 === r6.type ? i8 = new r6.ctor(h4, r6.name, r6.strings, this, t6) : 6 === r6.type && (i8 = new Z(h4, this, t6)), this._$AV.push(i8), r6 = s5[++n5];
      }
      o6 !== r6?.index && (h4 = P.nextNode(), o6++);
    }
    return P.currentNode = l2, e6;
  }
  p(t6) {
    let i7 = 0;
    for (const s5 of this._$AV) void 0 !== s5 && (void 0 !== s5.strings ? (s5._$AI(t6, s5, i7), i7 += s5.strings.length - 2) : s5._$AI(t6[i7])), i7++;
  }
};
var k = class _k {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t6, i7, s5, e6) {
    this.type = 2, this._$AH = A, this._$AN = void 0, this._$AA = t6, this._$AB = i7, this._$AM = s5, this.options = e6, this._$Cv = e6?.isConnected ?? true;
  }
  get parentNode() {
    let t6 = this._$AA.parentNode;
    const i7 = this._$AM;
    return void 0 !== i7 && 11 === t6?.nodeType && (t6 = i7.parentNode), t6;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t6, i7 = this) {
    t6 = M(this, t6, i7), a2(t6) ? t6 === A || null == t6 || "" === t6 ? (this._$AH !== A && this._$AR(), this._$AH = A) : t6 !== this._$AH && t6 !== E && this._(t6) : void 0 !== t6._$litType$ ? this.$(t6) : void 0 !== t6.nodeType ? this.T(t6) : d2(t6) ? this.k(t6) : this._(t6);
  }
  O(t6) {
    return this._$AA.parentNode.insertBefore(t6, this._$AB);
  }
  T(t6) {
    this._$AH !== t6 && (this._$AR(), this._$AH = this.O(t6));
  }
  _(t6) {
    this._$AH !== A && a2(this._$AH) ? this._$AA.nextSibling.data = t6 : this.T(l2.createTextNode(t6)), this._$AH = t6;
  }
  $(t6) {
    const { values: i7, _$litType$: s5 } = t6, e6 = "number" == typeof s5 ? this._$AC(t6) : (void 0 === s5.el && (s5.el = S2.createElement(V(s5.h, s5.h[0]), this.options)), s5);
    if (this._$AH?._$AD === e6) this._$AH.p(i7);
    else {
      const t7 = new R(e6, this), s6 = t7.u(this.options);
      t7.p(i7), this.T(s6), this._$AH = t7;
    }
  }
  _$AC(t6) {
    let i7 = C.get(t6.strings);
    return void 0 === i7 && C.set(t6.strings, i7 = new S2(t6)), i7;
  }
  k(t6) {
    u2(this._$AH) || (this._$AH = [], this._$AR());
    const i7 = this._$AH;
    let s5, e6 = 0;
    for (const h4 of t6) e6 === i7.length ? i7.push(s5 = new _k(this.O(c3()), this.O(c3()), this, this.options)) : s5 = i7[e6], s5._$AI(h4), e6++;
    e6 < i7.length && (this._$AR(s5 && s5._$AB.nextSibling, e6), i7.length = e6);
  }
  _$AR(t6 = this._$AA.nextSibling, s5) {
    for (this._$AP?.(false, true, s5); t6 !== this._$AB; ) {
      const s6 = i3(t6).nextSibling;
      i3(t6).remove(), t6 = s6;
    }
  }
  setConnected(t6) {
    void 0 === this._$AM && (this._$Cv = t6, this._$AP?.(t6));
  }
};
var H = class {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t6, i7, s5, e6, h4) {
    this.type = 1, this._$AH = A, this._$AN = void 0, this.element = t6, this.name = i7, this._$AM = e6, this.options = h4, s5.length > 2 || "" !== s5[0] || "" !== s5[1] ? (this._$AH = Array(s5.length - 1).fill(new String()), this.strings = s5) : this._$AH = A;
  }
  _$AI(t6, i7 = this, s5, e6) {
    const h4 = this.strings;
    let o6 = false;
    if (void 0 === h4) t6 = M(this, t6, i7, 0), o6 = !a2(t6) || t6 !== this._$AH && t6 !== E, o6 && (this._$AH = t6);
    else {
      const e7 = t6;
      let n5, r6;
      for (t6 = h4[0], n5 = 0; n5 < h4.length - 1; n5++) r6 = M(this, e7[s5 + n5], i7, n5), r6 === E && (r6 = this._$AH[n5]), o6 || (o6 = !a2(r6) || r6 !== this._$AH[n5]), r6 === A ? t6 = A : t6 !== A && (t6 += (r6 ?? "") + h4[n5 + 1]), this._$AH[n5] = r6;
    }
    o6 && !e6 && this.j(t6);
  }
  j(t6) {
    t6 === A ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t6 ?? "");
  }
};
var I = class extends H {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t6) {
    this.element[this.name] = t6 === A ? void 0 : t6;
  }
};
var L = class extends H {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t6) {
    this.element.toggleAttribute(this.name, !!t6 && t6 !== A);
  }
};
var z = class extends H {
  constructor(t6, i7, s5, e6, h4) {
    super(t6, i7, s5, e6, h4), this.type = 5;
  }
  _$AI(t6, i7 = this) {
    if ((t6 = M(this, t6, i7, 0) ?? A) === E) return;
    const s5 = this._$AH, e6 = t6 === A && s5 !== A || t6.capture !== s5.capture || t6.once !== s5.once || t6.passive !== s5.passive, h4 = t6 !== A && (s5 === A || e6);
    e6 && this.element.removeEventListener(this.name, this, s5), h4 && this.element.addEventListener(this.name, this, t6), this._$AH = t6;
  }
  handleEvent(t6) {
    "function" == typeof this._$AH ? this._$AH.call(this.options?.host ?? this.element, t6) : this._$AH.handleEvent(t6);
  }
};
var Z = class {
  constructor(t6, i7, s5) {
    this.element = t6, this.type = 6, this._$AN = void 0, this._$AM = i7, this.options = s5;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t6) {
    M(this, t6);
  }
};
var j = { M: h2, P: o3, A: n3, C: 1, L: N, R, D: d2, V: M, I: k, H, N: L, U: z, B: I, F: Z };
var B = t2.litHtmlPolyfillSupport;
B?.(S2, k), (t2.litHtmlVersions ?? (t2.litHtmlVersions = [])).push("3.3.3");
var D = (t6, i7, s5) => {
  const e6 = s5?.renderBefore ?? i7;
  let h4 = e6._$litPart$;
  if (void 0 === h4) {
    const t7 = s5?.renderBefore ?? null;
    e6._$litPart$ = h4 = new k(i7.insertBefore(c3(), t7), t7, void 0, s5 ?? {});
  }
  return h4._$AI(t6), h4;
};

// node_modules/lit-element/lit-element.js
var s3 = globalThis;
var i4 = class extends y {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var _a;
    const t6 = super.createRenderRoot();
    return (_a = this.renderOptions).renderBefore ?? (_a.renderBefore = t6.firstChild), t6;
  }
  update(t6) {
    const r6 = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t6), this._$Do = D(r6, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(true);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(false);
  }
  render() {
    return E;
  }
};
i4._$litElement$ = true, i4["finalized"] = true, s3.litElementHydrateSupport?.({ LitElement: i4 });
var o4 = s3.litElementPolyfillSupport;
o4?.({ LitElement: i4 });
(s3.litElementVersions ?? (s3.litElementVersions = [])).push("4.2.2");

// node_modules/@lit/reactive-element/decorators/custom-element.js
var t3 = (t6) => (e6, o6) => {
  void 0 !== o6 ? o6.addInitializer(() => {
    customElements.define(t6, e6);
  }) : customElements.define(t6, e6);
};

// node_modules/@lit/reactive-element/decorators/property.js
var o5 = { attribute: true, type: String, converter: u, reflect: false, hasChanged: f };
var r4 = (t6 = o5, e6, r6) => {
  const { kind: n5, metadata: i7 } = r6;
  let s5 = globalThis.litPropertyMetadata.get(i7);
  if (void 0 === s5 && globalThis.litPropertyMetadata.set(i7, s5 = /* @__PURE__ */ new Map()), "setter" === n5 && ((t6 = Object.create(t6)).wrapped = true), s5.set(r6.name, t6), "accessor" === n5) {
    const { name: o6 } = r6;
    return { set(r7) {
      const n6 = e6.get.call(this);
      e6.set.call(this, r7), this.requestUpdate(o6, n6, t6, true, r7);
    }, init(e7) {
      return void 0 !== e7 && this.C(o6, void 0, t6, e7), e7;
    } };
  }
  if ("setter" === n5) {
    const { name: o6 } = r6;
    return function(r7) {
      const n6 = this[o6];
      e6.call(this, r7), this.requestUpdate(o6, n6, t6, true, r7);
    };
  }
  throw Error("Unsupported decorator location: " + n5);
};
function n4(t6) {
  return (e6, o6) => "object" == typeof o6 ? r4(t6, e6, o6) : ((t7, e7, o7) => {
    const r6 = e7.hasOwnProperty(o7);
    return e7.constructor.createProperty(o7, t7), r6 ? Object.getOwnPropertyDescriptor(e7, o7) : void 0;
  })(t6, e6, o6);
}

// node_modules/@lit/reactive-element/decorators/state.js
function r5(r6) {
  return n4({ ...r6, state: true, attribute: false });
}

// src/car.ts
var PLATFORM = "stellantis_vehicles";
var found = /* @__PURE__ */ new WeakMap();
function carsOf({ entities = {} }) {
  const known = found.get(entities);
  if (known) {
    return known;
  }
  const cars = /* @__PURE__ */ new Map();
  for (const entry of Object.values(entities)) {
    if (entry?.platform === PLATFORM && entry.device_id && entry.translation_key) {
      const car = cars.get(entry.device_id) ?? {};
      car[`${entry.entity_id.split(".")[0]}.${entry.translation_key}`] = entry.entity_id;
      cars.set(entry.device_id, car);
    }
  }
  found.set(entities, cars);
  return cars;
}
var carDevices = (hass) => [...carsOf(hass)].flatMap(([device, car]) => car["sensor.mileage"] ? [device] : []);
var carEntities = (hass, device) => carsOf(hass).get(device) ?? {};
function stateOf(hass, car, key) {
  const id = car[key];
  return id ? hass.states[id] : void 0;
}
var TOGETHER_MS = 5e3;
function changedAt(hass, car, key) {
  const at = Date.parse(stateOf(hass, car, key)?.last_changed ?? "");
  const back = Date.parse(stateOf(hass, car, "sensor.type")?.last_changed ?? "");
  return Number.isNaN(at) || Math.abs(at - back) < TOGETHER_MS ? void 0 : at;
}
function numberOf(state) {
  return state && state.state.trim() !== "" && Number.isFinite(Number(state.state)) ? Number(state.state) : void 0;
}
function powertrainOf(hass, car) {
  const type = stateOf(hass, car, "sensor.type")?.state;
  const battery = ["sensor.battery", "sensor.autonomy"].some((key) => {
    const state = stateOf(hass, car, key)?.state;
    return state !== void 0 && state !== "unknown";
  });
  if (type === "electric") {
    return "electric";
  }
  if (type === "thermic") {
    return "fuel";
  }
  if (type === "hybrid") {
    return battery && car["sensor.battery"] ? "plugin" : "fuel";
  }
  if (!car["sensor.fuel"]) {
    return "electric";
  }
  return car["sensor.battery"] && battery ? "plugin" : "fuel";
}

// src/types.ts
var TABS = ["trips", "distance", "records"];
var ICON_MODES = ["auto", "custom"];
var CONTROLS = [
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
  "schedule"
];
function iconModeOf(config) {
  return config.icon_mode ?? (config.icon ? "custom" : "auto");
}

// src/commands.ts
var ENTITIES = {
  wakeup: ["button.wakeup"],
  lock: ["button.doors_lock"],
  unlock: ["button.doors_unlock"],
  horn: ["button.horn"],
  lights: ["button.lights"],
  preconditioning: ["button.preconditioning_start", "button.preconditioning_stop"],
  charging: ["button.charge_start", "button.charge_stop"],
  preheating: ["switch.battery_preheating"],
  car_limit: ["button.charge_limit_on", "button.charge_limit_off"],
  limit: ["number.battery_charging_limit"],
  schedule: ["time.battery_charging_start"]
};
function controlsOf(car, hidden = []) {
  return CONTROLS.filter((control) => !hidden.includes(control) && ENTITIES[control].some((key) => car[key]));
}
function isOn(hass, car, key) {
  const state = stateOf(hass, car, key)?.state;
  return state === "on" ? true : state === "off" ? false : void 0;
}
function commandButtons(hass, car, controls) {
  const button = (name, icon, key, active = false, usable = true) => {
    const entity = car[key];
    if (!entity) {
      return [];
    }
    const state = hass.states[entity]?.state;
    const service = key.startsWith("switch.") ? active ? "turn_off" : "turn_on" : "press";
    return [{ name, icon, entity, service, active, usable: usable && state !== void 0 && state !== "unavailable" }];
  };
  const pair = (name, icons, keys, state) => {
    const on = isOn(hass, car, state);
    const start = (usable = true) => button(name, icons[0], keys[0], false, usable);
    const stop = (usable = true) => button(`${name}_stop`, icons[1], keys[1], on === true, usable);
    if (on === void 0) {
      return [...start(), ...stop()];
    }
    const [wanted, other] = on ? [stop, start] : [start, stop];
    return wanted().length ? wanted() : other(false);
  };
  const made = {
    wakeup: () => button("wakeup", "mdi:car-connected", "button.wakeup"),
    lock: () => button("lock", "mdi:car-door-lock", "button.doors_lock"),
    unlock: () => button("unlock", "mdi:car-door-lock-open", "button.doors_unlock"),
    horn: () => button("horn", "mdi:bullhorn", "button.horn"),
    lights: () => button("lights", "mdi:car-parking-lights", "button.lights"),
    preconditioning: () => pair(
      "preconditioning",
      ["mdi:fan", "mdi:fan-off"],
      ["button.preconditioning_start", "button.preconditioning_stop"],
      "binary_sensor.preconditioning"
    ),
    charging: () => pair(
      "charging",
      ["mdi:battery-charging", "mdi:battery-off"],
      ["button.charge_start", "button.charge_stop"],
      "binary_sensor.battery_charging"
    ),
    preheating: () => {
      const on = isOn(hass, car, "switch.battery_preheating") === true;
      return button(on ? "preheating_stop" : "preheating", "mdi:heat-wave", "switch.battery_preheating", on);
    }
  };
  return controls.flatMap((control) => made[control]?.() ?? []);
}
var NAMES = {
  "button.wakeup": "wakeup",
  "button.doors_lock": "lock",
  "button.doors_unlock": "unlock",
  "button.horn": "horn",
  "button.lights": "lights",
  "button.preconditioning_start": "preconditioning",
  "button.preconditioning_stop": "preconditioning_stop",
  "button.charge_start": "charging",
  "button.charge_stop": "charging_stop",
  "button.charge_limit_on": "car_limit",
  "button.charge_limit_off": "car_limit_off",
  "number.battery_charging_limit": "limit",
  "time.battery_charging_start": "schedule",
  "switch.battery_preheating": "preheating",
  "switch.battery_charging_schedule": "schedule"
};
var WAIT_BEGINS_MS = 12e4;
function stillSent(sent, pending, now) {
  if (sent.waited ? !pending : now - sent.at > WAIT_BEGINS_MS) {
    return void 0;
  }
  return pending ? { ...sent, waited: true } : sent;
}
var CODES = {
  "0": "done",
  "1": "done",
  "300": "silent",
  "900": "silent",
  "901": "silent",
  "902": "told",
  "903": "silent"
};
async function readStatusTexts(hass) {
  const { resources } = await hass.callWS({
    type: "frontend/get_translations",
    language: hass.config?.language ?? "en",
    category: "entity",
    integration: ["stellantis_vehicles"]
  });
  const start = "component.stellantis_vehicles.entity.sensor.command_status.state.";
  return Object.fromEntries(
    Object.entries(resources).flatMap(([key, text]) => key.startsWith(start) ? [[key.slice(start.length), text]] : [])
  );
}
function commandStatus(hass, car, texts = {}, sent) {
  const waiting = stateOf(hass, car, "binary_sensor.command_pending");
  const pending = waiting?.state === "on";
  const state = stateOf(hass, car, "sensor.command_status");
  const [, ownName, text] = /^(.+?): (.+)$/.exec(state?.state ?? "") ?? [];
  const times = ["sensor.command_status", "binary_sensor.command_pending"].flatMap((key2) => changedAt(hass, car, key2) ?? []);
  const at = times.length ? Math.max(...times) : void 0;
  if (pending && sent && sent.before === state?.last_updated) {
    return { kind: "sent", name: sent.name, ownName: "", text: "", at };
  }
  if (pending && (!state || !ownName || Date.parse(state.last_changed) < Date.parse(waiting.last_changed))) {
    return { kind: "sent", ownName: "", text: "", at };
  }
  if (!state || !ownName) {
    return void 0;
  }
  const key = Object.keys(NAMES).find((entry) => String(stateOf(hass, car, entry)?.attributes.friendly_name ?? "").endsWith(ownName));
  const known = Object.keys(texts).find((code) => texts[code] === text);
  const kind = pending ? "sent" : CODES[known ?? text] ?? (known === void 0 ? "told" : "failed");
  return { kind, name: key && NAMES[key], ownName, text, at };
}

// src/units.ts
var KM = { km: 1, mi: 1.609344, m: 1e-3 };
var LITRES = { L: 1, l: 1, mL: 1e-3, gal: 3.785411784 };
var IMPERIAL_GALLON = 4.54609;
function toKm(value, unit) {
  return value * (KM[String(unit)] ?? 1);
}
function fromKm(km, unit) {
  return km / (KM[String(unit)] ?? 1);
}
function toLitres(value, unit) {
  return value * (LITRES[String(unit)] ?? 1);
}
function fromLitres(litres, unit) {
  return litres / (LITRES[String(unit)] ?? 1);
}
function consumption(litres, km, distanceUnit, volumeUnit) {
  if (km <= 0) {
    return void 0;
  }
  if (distanceUnit !== "mi") {
    return { value: litres / km * 100, unit: "l/100 km" };
  }
  if (litres <= 0) {
    return void 0;
  }
  return { value: km / KM.mi / (litres / (volumeUnit === "gal" ? LITRES.gal : IMPERIAL_GALLON)), unit: "mpg" };
}

// src/format.ts
var formatters = /* @__PURE__ */ new Map();
function kept(key, make) {
  if (!formatters.has(key)) {
    formatters.set(key, make());
  }
  return formatters.get(key);
}
var dateOf = (time, zone) => kept(`date ${zone ?? ""}`, () => new Intl.DateTimeFormat("sv-SE", { timeZone: zone })).format(time);
var noon = (date) => Date.parse(`${date}T12:00:00Z`);
var Format = class {
  constructor(hass, language, distanceUnit, volumeUnit) {
    this.language = language;
    this.distanceUnit = distanceUnit;
    this.volumeUnit = volumeUnit;
    this.homeZone = hass.config?.time_zone;
    this.zone = hass.locale?.time_zone === "server" ? this.homeZone : void 0;
    const format = hass.locale?.time_format;
    this.hour12 = format === "12" ? true : format === "24" ? false : void 0;
  }
  number(value, digits = 0) {
    const options = { minimumFractionDigits: digits, maximumFractionDigits: digits };
    const plain = Number(value.toFixed(digits)) === 0 ? 0 : value;
    return kept(`${digits} ${this.language}`, () => new Intl.NumberFormat(this.language, options)).format(plain);
  }
  distanceParts(km, digits = 0) {
    return [this.number(fromKm(km, this.distanceUnit), digits), this.distanceUnit];
  }
  distance(km, digits = 0) {
    return this.distanceParts(km, digits).join(" ");
  }
  volumeParts(litres, digits = 1) {
    return [this.number(fromLitres(litres, this.volumeUnit), digits), this.volumeUnit === "L" ? "l" : this.volumeUnit];
  }
  volume(litres, digits = 1) {
    return this.volumeParts(litres, digits).join(" ");
  }
  /** Fuel by distance. Without any fuel there are no miles per gallon, so that has no figure. */
  useParts(litres, km) {
    const amount = consumption(litres, km, this.distanceUnit, this.volumeUnit);
    return amount && [this.number(amount.value, 1), amount.unit];
  }
  use(litres, km) {
    return this.useParts(litres, km)?.join(" ");
  }
  energyUseParts(kwh, km) {
    return [this.number(kwh / fromKm(km, this.distanceUnit) * 100, 1), `kWh/100 ${this.distanceUnit}`];
  }
  speed(kmh, step = 1) {
    const unit = this.distanceUnit === "mi" ? "mph" : "km/h";
    return `${this.number(Math.round(fromKm(kmh, this.distanceUnit) / step) * step)} ${unit}`;
  }
  time(at, options, zone = this.zone) {
    const key = `${JSON.stringify(options)} ${this.language} ${zone ?? ""}`;
    return kept(key, () => new Intl.DateTimeFormat(this.language, { timeZone: zone, ...options })).format(at);
  }
  clock(at) {
    return this.time(at, { hour: "numeric", minute: "2-digit", hour12: this.hour12 });
  }
  /** `ma 21.12. 14.00`, for a moment in a chart. */
  moment(at) {
    return `${this.time(at, { weekday: "short", day: "numeric", month: "numeric" })} ${this.clock(at)}`;
  }
  /** `21.12.`, of a moment. */
  dayOf(at) {
    return this.time(at, { day: "numeric", month: "numeric" });
  }
  /** The date a moment is on where the card's clock is, as `2026-12-21`. */
  dateAt(at) {
    return dateOf(at, this.zone);
  }
  /** The date a moment is on in Home Assistant, whose days the statistics are of. */
  homeDateAt(at) {
    return dateOf(at, this.homeZone);
  }
  /** When a date began in Home Assistant. Its offset is read near it, so on the day the clocks change it may be an hour off. */
  midnight(date) {
    const near = Date.parse(`${date}T00:00:00Z`);
    const wall = kept(
      `wall ${this.homeZone ?? ""}`,
      () => new Intl.DateTimeFormat("sv-SE", { timeZone: this.homeZone, dateStyle: "short", timeStyle: "medium" })
    ).format(near);
    return 2 * near - Date.parse(`${wall.replace(" ", "T")}Z`);
  }
  date(date, options) {
    return this.time(noon(date), options, "UTC");
  }
  day(date) {
    return this.date(date, { day: "numeric", month: "numeric" });
  }
  weekday(date) {
    return this.date(date, { weekday: "short", day: "numeric", month: "numeric" });
  }
  fullDate(date) {
    return this.date(date, { day: "numeric", month: "numeric", year: "numeric" });
  }
  /** `28.6.–5.7.2026` */
  span(from, to) {
    const options = { timeZone: "UTC", day: "numeric", month: "numeric", year: "numeric" };
    return kept(`span ${this.language}`, () => new Intl.DateTimeFormat(this.language, options)).formatRange(noon(from), noon(to));
  }
  /** A month's name, `joulukuu`, its first letter, or with its year, `joulukuu 2026`. The month is `2026-12`. */
  month(month, how = "long") {
    return this.date(`${month}-15`, how === "year" ? { month: "long", year: "numeric" } : { month: how });
  }
};
var capital = (text) => text.charAt(0).toUpperCase() + text.slice(1);

// src/days.ts
var DAY_MS = 864e5;
var DRIVEN_KM = 1;
var NO_FUEL_LITRES = 0.05;
var burned = (litres) => litres !== void 0 && litres < NO_FUEL_LITRES ? 0 : litres;
function daysOf(mileage, fuel, temperature, zone) {
  const byStart = (rows) => new Map((rows ?? []).map((row) => [row.start, row]));
  const litres = byStart(fuel);
  const means = byStart(temperature);
  return mileage.map(({ start, change }, i7) => {
    return {
      date: dateOf(start, zone),
      km: Math.max(change ?? 0, 0),
      litres: burned(litres.get(start)?.change ?? void 0),
      temperature: means.get(start)?.mean ?? void 0,
      // A day is 23 to 25 hours long when the clocks change.
      afterGap: i7 === 0 || start - mileage[i7 - 1].start > 1.5 * DAY_MS
    };
  });
}
async function readDays(hass, car, from) {
  const mileage = car["sensor.mileage"];
  const fuel = car["sensor.fuel_consumption_total"];
  const temperature = car["sensor.temperature"];
  if (!mileage) {
    return [];
  }
  const answer = await hass.callWS({
    type: "recorder/statistics_during_period",
    start_time: new Date(from).toISOString(),
    statistic_ids: [mileage, fuel, temperature].filter((id) => id !== void 0),
    period: "day",
    types: ["change", "mean"],
    units: { distance: "km", volume: "L" }
  });
  return daysOf(
    answer[mileage] ?? [],
    fuel ? answer[fuel] : void 0,
    temperature && answer[temperature] || [],
    hass.config?.time_zone
  );
}
function withToday(days, trips, now, zone) {
  const date = dateOf(now, zone);
  const own = trips.filter((trip) => dateOf(trip.end, zone) === date);
  const km = own.reduce((sum, trip) => sum + trip.km, 0);
  const known = days.at(-1)?.date === date ? days.at(-1) : void 0;
  if (!own.length) {
    return days;
  }
  const litres = own.every((trip) => trip.litres !== void 0) ? own.reduce((sum, trip) => sum + trip.litres, 0) : void 0;
  if (known && km <= known.km) {
    return litres !== void 0 && litres > (known.litres ?? -1) ? [...days.slice(0, -1), { ...known, litres: burned(litres) }] : days;
  }
  const today = { date, km, litres: burned(litres), temperature: known?.temperature ?? own.at(-1)?.temperature, afterGap: false };
  return [...known ? days.slice(0, -1) : days, today];
}
function monthsOf(days) {
  const months = /* @__PURE__ */ new Map();
  for (const day of days) {
    const month = day.date.slice(0, 7);
    const sum = months.get(month) ?? { month, km: 0 };
    sum.km += day.km;
    if (day.litres !== void 0) {
      sum.litres = (sum.litres ?? 0) + day.litres;
    }
    months.set(month, sum);
  }
  return [...months.values()];
}
var drivenDays = (days) => days.filter((day) => !day.afterGap && day.km >= DRIVEN_KM);
function longestStreak(days) {
  let best;
  let run;
  for (const day of days) {
    if (day.afterGap) {
      run = void 0;
    } else if (day.km >= DRIVEN_KM) {
      run = day.litres === 0 ? { days: (run?.days ?? 0) + 1, from: run?.from ?? day.date, to: day.date } : void 0;
    }
    if (run && run.days > (best?.days ?? 0)) {
      best = run;
    }
  }
  return best;
}
var most = (list, value) => list.reduce((top, entry) => {
  const its = value(entry);
  return its !== void 0 && (top === void 0 || its > value(top)) ? entry : top;
}, void 0);
function recordsOf(days) {
  const driven = drivenDays(days);
  return {
    longestDay: most(driven, (day) => day.km),
    longestFree: most(
      driven.filter((day) => day.litres === 0),
      (day) => day.km
    ),
    streak: longestStreak(days),
    topMonth: most(monthsOf(driven), (month) => month.km),
    warmest: most(driven, (day) => day.temperature),
    coldest: most(driven, (day) => day.temperature === void 0 ? void 0 : -day.temperature)
  };
}
function nextRound(odometer, recent, perKm, now) {
  const target = (Math.floor(odometer / 1e4) + 1) * 1e4;
  const last = recent.slice(-60).filter((day) => !day.afterGap);
  const pace = last.reduce((sum, day) => sum + day.km, 0) / last.length * perKm;
  const left = target - odometer;
  return { target, left, at: pace > 0 ? now + left / pace * DAY_MS : void 0 };
}

// src/editor-parts.ts
function helperOf(text, name, title = "") {
  const key = `editor.${name}_helper`;
  const helper = text(key);
  return helper === key ? void 0 : helper.replace("{title}", () => title);
}
function dropdown(name, values, text) {
  return {
    name,
    required: true,
    selector: { select: { mode: "dropdown", options: values.map((value) => ({ value, label: text(`editor.${name}_${value}`) })) } }
  };
}
function shownField(offered, label) {
  return {
    name: "shown",
    selector: { select: { multiple: true, mode: "list", options: offered.map((value) => ({ value, label: label(value) })) } }
  };
}
function shownOf(offered, hidden) {
  return offered.filter((part) => !(hidden ?? []).includes(part));
}
function hiddenOf(all, offered, shown, hidden) {
  return all.filter((part) => offered.includes(part) ? !shown.includes(part) : (hidden ?? []).includes(part));
}
var TYPING_MS = 350;
function typedOnly(after, before, texts) {
  const a3 = after ?? {};
  const b3 = before ?? {};
  const changed = [.../* @__PURE__ */ new Set([...Object.keys(a3), ...Object.keys(b3)])].filter((key) => JSON.stringify(a3[key]) !== JSON.stringify(b3[key]));
  return changed.length > 0 && changed.every((key) => texts.includes(key));
}
var Typing = class {
  constructor(host, send) {
    this.send = send;
    host.addEventListener("focusout", () => {
      if (this.pending !== void 0) this.now();
    });
  }
  /** A change made: a typed one waits, any other goes now. */
  changed(typed) {
    window.clearTimeout(this.pending);
    if (typed) this.pending = window.setTimeout(() => this.now(), TYPING_MS);
    else this.now();
  }
  now() {
    window.clearTimeout(this.pending);
    this.pending = void 0;
    this.send();
  }
};

// src/editor.ts
var DEFAULTS = {
  icon_mode: "auto",
  icon_color: true,
  show_picture: true,
  line_days: LINE_DAYS,
  bar_days: MOST_DAYS,
  default_tab: "trips"
};
function offeredOf(hass, config) {
  const device = config.device || carDevices(hass)[0];
  return device ? controlsOf(carEntities(hass, device)) : [];
}
var dated = /* @__PURE__ */ new WeakMap();
function dateHelpers({ states, entities = states }) {
  const known = dated.get(entities);
  const ids = known ?? Object.values(states).flatMap(
    (entity) => entity?.entity_id.startsWith("input_datetime.") && entity.attributes.has_date === true ? [entity.entity_id] : []
  );
  dated.set(entities, ids);
  return ids;
}
function schemaOf(hass, config, text) {
  const custom = iconModeOf(config) === "custom";
  const controls = offeredOf(hass, config);
  return [
    { name: "title", selector: { text: {} } },
    dropdown("icon_mode", ICON_MODES, text),
    ...custom ? [{ name: "icon", selector: { icon: {} } }] : [],
    ...custom && !config.icon ? [] : [{ name: "icon_color", selector: { boolean: {} } }],
    { name: "device", selector: { device: { filter: { integration: "stellantis_vehicles" } } } },
    { name: "show_picture", selector: { boolean: {} } },
    ...["line_days", "bar_days"].map((name) => ({
      name,
      selector: { number: { min: 1, max: MOST_DAYS, step: 1, mode: "box", unit_of_measurement: text("editor.days") } }
    })),
    { name: "service_entity", selector: { entity: { include_entities: dateHelpers(hass) } } },
    ...controls.length ? [shownField(controls, (control) => text(`editor.control_${control}`))] : [],
    dropdown("default_tab", TABS, text)
  ];
}
function configFromForm(value, before, offered) {
  const { shown, ...rest } = value;
  const config = rest;
  if (Array.isArray(shown)) {
    config.hide_controls = hiddenOf(CONTROLS, offered, shown, before.hide_controls);
  }
  if (config.icon_mode === "auto") {
    delete config.icon;
  }
  for (const [key, entry] of Object.entries(config)) {
    if (entry == null || entry === "" || entry === DEFAULTS[key] || Array.isArray(entry) && !entry.length) {
      delete config[key];
    }
  }
  return config;
}
var StellantisTripsCardEditor = class extends i4 {
  constructor() {
    super(...arguments);
    this.config = { type: "custom:stellantis-trips-card" };
    this.typing = new Typing(this, () => this.send());
  }
  setConfig(config) {
    this.config = { ...config };
  }
  render() {
    const { hass, config } = this;
    if (!hass) {
      return A;
    }
    const text = (key) => this.text(key);
    const set = Object.fromEntries(Object.entries(config).filter(([, value]) => value != null));
    const data = {
      ...DEFAULTS,
      ...set,
      icon_mode: iconModeOf(config),
      device: config.device || carDevices(hass)[0],
      shown: shownOf(offeredOf(hass, config), config.hide_controls)
    };
    return b2`<ha-form
            .hass=${hass}
            .data=${data}
            .schema=${schemaOf(hass, config, text)}
            .computeLabel=${({ name }) => text(`editor.${name}`)}
            .computeHelper=${({ name }) => helperOf(text, name, text("editor.default_title"))}
            @value-changed=${this.changed}
        ></ha-form>`;
  }
  changed(event) {
    event.stopPropagation();
    const value = { ...event.detail.value };
    if (!this.config.device && value.device === carDevices(this.hass)[0]) {
      delete value.device;
    }
    const before = this.config;
    this.config = configFromForm(value, before, offeredOf(this.hass, before));
    this.typing.changed(typedOnly(this.config, before, ["title", "line_days", "bar_days"]));
  }
  send() {
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this.config }, bubbles: true, composed: true }));
  }
  text(key) {
    return translate(this.hass?.locale?.language ?? this.hass?.language ?? browserLanguage(), key);
  }
};
__decorateClass([
  n4({ attribute: false })
], StellantisTripsCardEditor.prototype, "hass", 2);
__decorateClass([
  r5()
], StellantisTripsCardEditor.prototype, "config", 2);
StellantisTripsCardEditor = __decorateClass([
  t3("stellantis-trips-card-editor")
], StellantisTripsCardEditor);

// src/fade.ts
var fadeStyles = i`
    .fades {
        --fade-length: min(24px, 25%);
        scroll-padding-block: calc(var(--fade-top-offset, 0px) + var(--fade-length, 24px)) var(--fade-length, 24px);
    }

    .fade-top {
        mask-image:
            linear-gradient(
                to bottom,
                #000 var(--fade-top-offset, 0px),
                transparent var(--fade-top-offset, 0px),
                #000 calc(var(--fade-top-offset, 0px) + var(--fade-length, 24px))
            ),
            linear-gradient(#000, #000);
    }

    .fade-bottom {
        mask-image: linear-gradient(to top, transparent, #000 var(--fade-length, 24px)), linear-gradient(#000, #000);
    }

    .fade-top.fade-bottom {
        mask-image:
            linear-gradient(
                to bottom,
                #000 var(--fade-top-offset, 0px),
                transparent var(--fade-top-offset, 0px),
                #000 calc(var(--fade-top-offset, 0px) + var(--fade-length, 24px)),
                #000 calc(100% - var(--fade-length, 24px)),
                transparent
            ),
            linear-gradient(#000, #000);
    }

    /*
     * The fade stops short of the part's own scrollbar, which a second layer keeps whole. --look-bar is what the bar
     * takes, from look.ts, and nothing in a card without it.
     */
    .fade-top,
    .fade-bottom {
        mask-size:
            calc(100% - var(--look-bar, 0px)) 100%,
            var(--look-bar, 0px) 100%;
        mask-position:
            0 0,
            100% 0;
        mask-repeat: no-repeat;
    }

    /* Over the card's own scrollbar style, whatever its selector. */
    .scroll-hidden {
        scrollbar-width: none !important;
    }

    .scroll-hidden::-webkit-scrollbar {
        display: none;
    }
`;
function markFade(part) {
  const hidden = part.scrollHeight - part.clientHeight;
  part.classList.toggle("fade-top", hidden > 1 && part.scrollTop > 1);
  part.classList.toggle("fade-bottom", hidden > 1 && hidden - part.scrollTop > 1);
}
var onScroll = (event) => markFade(event.currentTarget);
var ScrollFade = class {
  constructor(host, parts, hidesBar = () => false) {
    this.host = host;
    this.parts = parts;
    this.hidesBar = hidesBar;
    /** Each followed part with the children whose size it watches. */
    this.followed = /* @__PURE__ */ new Map();
    this.resized = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver((entries) => {
      for (const { target } of entries) {
        const part = this.followed.has(target) ? target : target.parentElement;
        if (part && this.followed.has(part)) {
          markFade(part);
        }
      }
    });
    host.addController(this);
  }
  hostConnected() {
    if (this.host.hasUpdated) {
      this.follow();
    }
  }
  hostUpdated() {
    if (this.host.isConnected) {
      this.follow();
    }
  }
  hostDisconnected() {
    for (const part of [...this.followed.keys()]) {
      this.forget(part);
    }
  }
  follow() {
    const hidesBar = this.hidesBar();
    const now = new Set(this.parts());
    for (const part of [...this.followed.keys()]) {
      if (!now.has(part)) {
        this.forget(part);
      }
    }
    for (const part of now) {
      if (!this.followed.has(part)) {
        part.addEventListener("scroll", onScroll, { passive: true });
        this.resized?.observe(part);
      }
      part.classList.add("fades");
      part.classList.toggle("scroll-hidden", hidesBar);
      const before = this.followed.get(part) ?? [];
      const children = [...part.children];
      before.filter((child) => !children.includes(child)).forEach((child) => this.resized?.unobserve(child));
      children.filter((child) => !before.includes(child)).forEach((child) => this.resized?.observe(child));
      this.followed.set(part, children);
      markFade(part);
    }
  }
  forget(part) {
    this.followed.get(part)?.forEach((child) => this.resized?.unobserve(child));
    this.followed.delete(part);
    part.removeEventListener("scroll", onScroll);
    this.resized?.unobserve(part);
    part.classList.remove("fades", "fade-top", "fade-bottom", "scroll-hidden");
  }
};

// src/trips.ts
var STOP_MS = 31e4;
var LEAST_KM = 0.5;
var SAME_READING_MS = 5e3;
var PLACE_MS = 6e5;
var FIRST_MS_PER_KM = 6e4;
function latest(list, at) {
  let found2;
  for (const entry of list) {
    if (entry.at > at) {
      break;
    }
    found2 = entry;
  }
  return found2;
}
var valueAt = (list, at) => latest(list, at)?.value;
function stepsOf(history) {
  const steps = [];
  for (const { at, time, value } of history.odometer) {
    const last = steps.at(-1);
    if (!last || value > last.km) {
      steps.push({ at, time: last && time <= last.time ? Math.max(at, last.time + 1e3) : time, km: value });
    }
  }
  return steps;
}
function cutTrips(history, interval = 60) {
  const steps = stepsOf(history);
  const stop = Math.max(STOP_MS, interval * 3e3);
  const groups = [];
  for (let i7 = 1; i7 < steps.length; i7++) {
    const waited = steps[i7].time - steps[i7 - 1].time;
    if (waited > stop || !groups.length) {
      groups.push([steps[i7 - 1]]);
    }
    groups.at(-1).push(steps[i7]);
  }
  return groups.map((group, i7) => tripOf(group, groups[i7 + 1]?.[1].at ?? Infinity, history)).filter((trip) => trip.km >= LEAST_KM).map((trip, i7, trips) => refine(trip, history.logged, trips[i7 + 1]?.start ?? Infinity));
}
function tripOf(steps, next, history) {
  const [before, first] = steps;
  const last = steps.at(-1);
  const setOff = FIRST_MS_PER_KM * Math.max(first.km - before.km, 1);
  const start = Math.max(before.time, first.time - setOff);
  const left = Math.max(before.at, first.at - setOff);
  const fuelAt = (at) => valueAt(history.fuel, at + SAME_READING_MS);
  const batteryAt = (at) => valueAt(history.battery, at + SAME_READING_MS);
  let fuel = fuelAt(before.at);
  const legs = steps.slice(1).map((step, i7) => {
    const used = fuelAt(step.at);
    const leg = {
      from: i7 ? steps[i7].time : start,
      to: step.time,
      km: step.km - steps[i7].km,
      litres: used === void 0 || fuel === void 0 ? void 0 : Math.max(used - fuel, 0),
      battery: batteryAt(step.at)
    };
    fuel = used;
    return leg;
  });
  const begun = fuelAt(before.at);
  const ended = fuelAt(Math.min(last.at + STOP_MS, next - 2 * SAME_READING_MS));
  return {
    start,
    end: last.time,
    startKm: before.km,
    km: last.km - before.km,
    litres: begun === void 0 || ended === void 0 ? void 0 : Math.max(ended - begun, 0),
    batteryStart: batteryAt(left) ?? legs.find((leg) => leg.battery !== void 0)?.battery,
    batteryEnd: batteryAt(last.at),
    temperature: valueAt(history.temperature, last.at),
    from: latest(history.places, first.at)?.name,
    to: latest(history.places, Math.min(last.at + PLACE_MS, next))?.name,
    legs
  };
}
function refine(trip, logged, next) {
  const own = logged.find(({ startKm, km }) => Math.abs(startKm - trip.startKm) < 0.3 && Math.abs(km - trip.km) < 0.5);
  if (!own) {
    return trip;
  }
  return {
    ...trip,
    km: own.km,
    end: own.minutes ? Math.min(Math.max(trip.start + own.minutes * 6e4, trip.end), next) : trip.end,
    litres: own.litres ?? trip.litres,
    kwh: own.kwh,
    topSpeed: own.topSpeed
  };
}
var speedOf = (leg) => leg.km / (leg.to - leg.from) * 36e5;
var useOf = ({ km, litres }) => litres === void 0 || km <= 0 ? void 0 : litres / km * 100;
var freeKm = (trip) => trip.legs.reduce((sum, leg) => leg.litres === 0 ? sum + leg.km : sum, 0);

// src/figures.ts
var DAY_MS2 = 864e5;
var TELLING_KM = 5;
var TELLING_DAYS = 5;
var share = (sorted, part) => sorted[Math.min(Math.floor(sorted.length * part), sorted.length - 1)];
function useScale(days, powertrain) {
  if (powertrain === "electric") {
    return void 0;
  }
  const free = powertrain === "plugin";
  const uses = drivenDays(days).slice(-365).filter((day) => day.litres !== void 0 && day.km >= TELLING_KM).map((day) => useOf(day)).sort((a3, b3) => a3 - b3);
  if (!uses.length) {
    return void 0;
  }
  if (uses.length < TELLING_DAYS) {
    return free ? { low: 0, high: 8, free } : { low: 4, high: 10, free };
  }
  const low = free ? 0 : share(uses, 0.1);
  return { low, high: Math.max(share(uses, 0.9), low + 2), free };
}
var PLAIN = "color-mix(in srgb, var(--primary-color) 75%, transparent)";
var GOOD = "var(--success-color, #43a047)";
function useColor(scale, use) {
  if (!scale || use === void 0) {
    return PLAIN;
  }
  if (scale.free && use <= 0) {
    return GOOD;
  }
  const part = Math.min(Math.max((use - scale.low) / (scale.high - scale.low), 0), 1);
  const red = Math.round(scale.free ? 25 + 75 * part : 100 * part);
  return `color-mix(in srgb, var(--error-color, #db4437) ${red}%, ${GOOD})`;
}
function lastDates(today, count) {
  const end = Date.parse(`${today}T12:00:00Z`);
  return Array.from({ length: count }, (_2, i7) => new Date(end - (count - 1 - i7) * DAY_MS2).toISOString().slice(0, 10));
}
function kwhOf(trip, capacity) {
  if (trip.kwh !== void 0) {
    return trip.kwh;
  }
  const { batteryStart: start, batteryEnd: end } = trip;
  return capacity && start !== void 0 && end !== void 0 && start > end ? (start - end) / 100 * capacity : void 0;
}
function byDay(trips, amount, dateOf2) {
  const days = /* @__PURE__ */ new Map();
  for (const trip of trips) {
    const its = amount(trip);
    if (its !== void 0) {
      const date = dateOf2(trip.start);
      const sum = days.get(date) ?? { km: 0, amount: 0, trips: 0 };
      days.set(date, { km: sum.km + trip.km, amount: sum.amount + its, trips: sum.trips + 1 });
    }
  }
  return days;
}
var freeOf = (trip) => trip.litres === void 0 ? void 0 : freeKm(trip);
function total(days, dates) {
  return dates.reduce(
    (sum, date) => {
      const day = days.get(date);
      return day ? { km: sum.km + day.km, amount: sum.amount + day.amount, trips: sum.trips + day.trips } : sum;
    },
    { km: 0, amount: 0, trips: 0 }
  );
}
function lastFilled(levels, points) {
  let found2;
  let low = levels[0]?.value;
  for (const { at, value } of levels) {
    if (value - low >= points) {
      found2 = at;
    }
    low = value - low >= points ? value - points + 1 : Math.min(low, value);
  }
  return found2;
}
function stepOf(greatest) {
  const rough = Math.max(greatest, 1) / 4;
  const size = 10 ** Math.floor(Math.log10(rough));
  return [1, 2, 5, 10].map((times) => times * size).find((step) => greatest / step <= 5) ?? 10 * size;
}
function fourthTile(car, powertrain, scale, energy) {
  if (scale) {
    return scale.free ? "free" : "use";
  }
  if (powertrain === "electric") {
    return energy ? "energy" : "trips";
  }
  return powertrain === "plugin" && car["sensor.battery"] ? "battery" : "trips";
}

// src/history.ts
var ISO_TIME = /^\d{4}-\d\d-\d\dT\d\d:\d\d/;
function carTime(attributes) {
  const times = Object.values(attributes ?? {}).flatMap(
    (value) => typeof value === "string" && ISO_TIME.test(value) && !Number.isNaN(Date.parse(value)) ? [Date.parse(value)] : []
  );
  return times.length ? Math.max(...times) : void 0;
}
function readings(rows, convert = (value) => value) {
  return (rows ?? []).flatMap(
    (row) => row.s.trim() !== "" && Number.isFinite(Number(row.s)) ? [{ at: row.lu * 1e3, value: convert(Number(row.s)) }] : []
  );
}
function odometerReadings(rows, unit) {
  return (rows ?? []).flatMap((row) => {
    const [reading] = readings([row], (value) => toKm(value, unit));
    return reading ? [{ ...reading, time: carTime(row.a) ?? reading.at }] : [];
  });
}
function loggedTrips(rows, unit) {
  return (rows ?? []).flatMap((row) => {
    const amount = (key) => {
      const value = parseFloat(String(row.a?.[key] ?? ""));
      return Number.isFinite(value) ? value : void 0;
    };
    const [reading] = readings([row], (value) => toKm(value, unit));
    const startKm = amount("start_mileage");
    if (!reading || startKm === void 0) {
      return [];
    }
    const clock = /^(\d+):(\d\d):(\d\d)$/.exec(String(row.a?.duration ?? ""));
    return [
      {
        startKm,
        km: reading.value,
        minutes: clock ? Number(clock[1]) * 60 + Number(clock[2]) + Number(clock[3]) / 60 : void 0,
        litres: amount("fuel_consumption"),
        kwh: amount("electric_consumption"),
        topSpeed: amount("max_speed")
      }
    ];
  });
}
var EMPTY_MS = 18e4;
var settledRange = (range, now) => range.filter(({ at, value }, i7) => value !== 0 || (range[i7 + 1]?.at ?? now) - at >= EMPTY_MS);
var levelBy = (level, range) => range === 0 ? 0 : level === 0 && range !== void 0 ? void 0 : level;
function batteryLevels(battery, range) {
  const all = [...battery.map((entry) => ({ ...entry, battery: true })), ...range.map((entry) => ({ ...entry, battery: false }))];
  let level;
  let left;
  return all.sort((a3, b3) => a3.at - b3.at).map((entry) => {
    if (entry.battery) {
      level = entry.value;
    } else {
      left = entry.value;
    }
    return { at: entry.at, value: levelBy(level, left) };
  });
}
async function readHistory(hass, car, from) {
  const ask = async (keys, attributes) => {
    const ids = keys.flatMap((key) => car[key] ? [car[key]] : []);
    if (!ids.length) {
      return {};
    }
    return hass.callWS({
      type: "history/history_during_period",
      start_time: new Date(from).toISOString(),
      entity_ids: ids,
      no_attributes: !attributes,
      // Otherwise a second trip as long as the one before it is left out, as the state's text stays the same.
      significant_changes_only: !attributes
    });
  };
  const [full, plain] = await Promise.all([
    ask(["sensor.mileage", "sensor.last_trip"], true),
    ask(
      [
        "sensor.fuel_consumption_total",
        "sensor.battery",
        "sensor.autonomy",
        "sensor.fuel_autonomy",
        "sensor.fuel",
        "sensor.temperature",
        "device_tracker.vehicle"
      ],
      false
    )
  ]);
  const unit = (key) => stateOf(hass, car, key)?.attributes.unit_of_measurement;
  const rows = (answer, key) => answer[car[key] ?? ""];
  const distances = (key) => readings(rows(plain, key), (value) => toKm(value, unit(key)));
  const range = settledRange(distances("sensor.autonomy"), Date.now());
  return {
    odometer: odometerReadings(rows(full, "sensor.mileage"), unit("sensor.mileage")),
    logged: loggedTrips(rows(full, "sensor.last_trip"), unit("sensor.last_trip")),
    fuel: readings(rows(plain, "sensor.fuel_consumption_total"), (value) => toLitres(value, unit("sensor.fuel_consumption_total"))),
    battery: batteryLevels(readings(rows(plain, "sensor.battery")), range),
    range,
    fuelRange: distances("sensor.fuel_autonomy"),
    tank: readings(rows(plain, "sensor.fuel")),
    temperature: readings(rows(plain, "sensor.temperature")),
    places: (rows(plain, "device_tracker.vehicle") ?? []).filter((row) => row.s !== "unavailable" && row.s !== "unknown").map((row) => ({ at: row.lu * 1e3, name: row.s }))
  };
}

// src/look.ts
var lookHeader = /* @__PURE__ */ (() => i`
    .look-header {
        flex: none;
        display: flex;
        align-items: center;
        gap: 8px;
        height: 32px;
        min-width: 0;
    }

    .look-title {
        flex: 1 1 auto;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 20px;
        line-height: 24px;
        font-weight: 400;
        color: var(--primary-text-color);
    }

    /* Flex boxes without a line height: an inline icon's line box sits it below the disc's centre. */
    .look-disc {
        flex: none;
        display: flex;
        align-items: center;
        justify-content: center;
        line-height: 0;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background: color-mix(in srgb, var(--look-state, var(--secondary-text-color)) 16%, transparent);
        color: var(--look-state, var(--state-icon-color, var(--secondary-text-color)));
        --mdc-icon-size: 20px;
    }

    .look-disc ha-icon {
        display: flex;
    }

    /* The title's 24 px line ends 4 px above the row's end, so this line starts 2 px under it. */
    .look-sub {
        flex: none;
        min-width: 0;
        margin-top: -2px;
        font-size: 12px;
        line-height: 16px;
        color: var(--secondary-text-color);
    }

    /* Indented to the title: the disc and the gap. */
    .look-header:has(.look-disc) + .look-sub {
        padding-inline-start: 40px;
    }
`)();
var lookScroll = /* @__PURE__ */ (() => i`
    .look-scroll {
        overflow-y: auto;
        scrollbar-gutter: stable;
        scrollbar-color: auto;
        --look-before-bar: max(4px, (var(--look-pad, 16px) - var(--look-bar, 0px)) / 2);
        margin-inline-end: calc(-1 * (var(--look-before-bar) + var(--look-bar, 0px)));
        padding-inline-end: var(--look-before-bar);
    }

    .look-scroll::-webkit-scrollbar {
        width: 4px;
    }

    .look-scroll::-webkit-scrollbar-thumb {
        border-radius: 999px;
        background: color-mix(in srgb, var(--secondary-text-color) 45%, transparent);
    }

    .look-scroll::-webkit-scrollbar-thumb:hover {
        background: var(--secondary-text-color);
    }

    /* While a fold slides, set by the card on an ancestor, the thumb would change size on every frame. */
    .look-sliding .look-scroll::-webkit-scrollbar-thumb {
        background: transparent;
    }

    @supports not selector(::-webkit-scrollbar) {
        .look-scroll {
            scrollbar-width: thin;
            scrollbar-color: color-mix(in srgb, var(--secondary-text-color) 45%, transparent) transparent;
        }
    }
`)();
function markBar(host, scroller) {
  host.style.setProperty("--look-bar", `${scroller ? scroller.offsetWidth - scroller.clientWidth : 0}px`);
}
function revealIn(scroller, first, last) {
  const box = scroller.getBoundingClientRect();
  const down = Math.min(last.getBoundingClientRect().bottom - box.bottom, first.getBoundingClientRect().top - box.top);
  if (down > 0) {
    scroller.scrollBy({ top: down, behavior: "smooth" });
  }
}
var lookPills = /* @__PURE__ */ (() => i`
    .look-pills {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
    }

    .look-pill {
        font: inherit;
        font-size: 12px;
        line-height: 18px;
        border: 1px solid var(--divider-color);
        background: none;
        color: var(--primary-text-color);
        border-radius: 999px;
        padding: 3px 10px;
        white-space: nowrap;
        cursor: pointer;
    }

    .look-pill.on {
        border-color: var(--primary-color);
        color: var(--primary-color);
        background: color-mix(in srgb, var(--primary-color) 12%, transparent);
    }

    .look-pill:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 1px;
    }

    @media (hover: hover) {
        .look-pill:not(.on):hover {
            border-color: var(--secondary-text-color);
        }
    }
`)();
var lookPlot = /* @__PURE__ */ (() => i`
    .look-plot {
        position: relative;
        box-sizing: border-box;
        overflow: hidden;
        border: 1px solid var(--plot-border, color-mix(in srgb, var(--secondary-text-color) 22%, transparent));
        border-radius: var(--plot-radius, 7px);
        background: var(--plot-ground, color-mix(in srgb, var(--secondary-text-color) 6%, transparent));
    }

    .look-plate {
        position: absolute;
        padding: 0 3px;
        border-radius: 3px;
        font-size: 10.5px;
        line-height: 15px;
        white-space: nowrap;
        color: var(--secondary-text-color);
        background: color-mix(in srgb, var(--card-background-color, #fff) 85%, transparent);
        pointer-events: none;
    }

    .look-plate.look-legend {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 0 5px;
        font-size: 11px;
        line-height: 18px;
    }

    .look-axis-in {
        position: absolute;
        inset: auto 3px 3px;
        height: 15px;
        pointer-events: none;
    }

    .look-axis-in > .look-plate {
        bottom: 0;
        transform: translateX(-50%);
    }

    .look-axis-in > .look-plate:first-child {
        transform: none;
    }

    .look-axis-in > .look-plate:last-child {
        transform: translateX(-100%);
    }
`)();
var lookTip = /* @__PURE__ */ (() => i`
    .look-tip {
        position: absolute;
        z-index: 2;
        box-sizing: border-box;
        padding: 6px 8px;
        border-radius: 8px;
        border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
        background: var(--card-background-color, #fff);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        color: var(--primary-text-color);
        font-size: 11px;
        line-height: 15px;
        white-space: nowrap;
        pointer-events: none;
    }

    .look-tip[hidden] {
        display: none;
    }
`)();
var PROBLEM_ICONS = {
  /** Nothing has been chosen in the card's settings yet. */
  setup: "mdi:cog-outline",
  /** What is chosen doesn't exist, or the card can't draw it. */
  missing: "mdi:help-circle-outline",
  /** It exists, but has no data right now. */
  unavailable: "mdi:cloud-off-outline"
};
var IDS_GAP_PX = 6;
var IDS_EDGE_PX = 8;
var lookMessage = /* @__PURE__ */ (() => i`
    .look-message {
        flex: none;
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
        font-size: 13px;
        line-height: 18px;
        color: var(--secondary-text-color);
        --mdc-icon-size: 20px;
    }

    .look-message > ha-icon {
        flex: none;
        display: flex;
    }

    .look-message-text {
        min-width: 0;
        overflow-wrap: anywhere;
    }

    .look-header + .look-message:not(.look-middle) {
        margin-top: 8px;
    }

    .look-message.look-middle {
        flex: 1 1 auto;
        box-sizing: border-box;
        justify-content: center;
        text-align: center;
    }

    .look-message.look-middle:not(.look-beside) {
        flex-direction: column;
        gap: 6px;
        --mdc-icon-size: 24px;
    }

    .look-plot > .look-message.look-middle {
        position: absolute;
        inset: 0;
        padding: 0 12px;
    }

    /* Beside its icon the text has one line, and the button after it stays whole. */
    .look-message.look-beside .look-message-text {
        display: flex;
        align-items: center;
        gap: 4px;
    }

    .look-message.look-beside .look-message-words {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    /* A 24 px target that leaves the line 18 px high. */
    .look-ids-button {
        flex: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        width: 24px;
        height: 24px;
        margin: -3px 0;
        padding: 0;
        border: 0;
        border-radius: 50%;
        vertical-align: middle;
        line-height: 0;
        background: none;
        color: inherit;
        cursor: pointer;
        --mdc-icon-size: 16px;
    }

    .look-ids-button ha-icon {
        display: flex;
    }

    .look-ids-button.look-pinned {
        background: color-mix(in srgb, var(--secondary-text-color) 16%, transparent);
    }

    .look-ids-button:focus-visible {
        outline: 2px solid var(--primary-color);
    }

    @media (hover: hover) {
        .look-ids-button:hover {
            background: color-mix(in srgb, var(--secondary-text-color) 16%, transparent);
        }
    }

    /* The tooltip's box, in the top layer, where no card clips it. */
    .look-ids {
        position: fixed;
        inset: auto;
        margin: 0;
        box-sizing: border-box;
        max-width: calc(100vw - 16px);
        padding: 6px 8px;
        border-radius: 8px;
        border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
        background: var(--card-background-color, #fff);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        color: var(--primary-text-color);
        font-size: 11px;
        line-height: 15px;
        text-align: start;
        overflow-wrap: anywhere;
        user-select: text;
    }
`)();
var shownIds;
function hideIds() {
  shownIds?.togglePopover(false);
}
function showIds(button) {
  const popup = button.nextElementSibling;
  popup.togglePopover(true);
  const at = button.getBoundingClientRect();
  const { offsetWidth: width, offsetHeight: height } = popup;
  const left = Math.min(at.left + at.width / 2 - width / 2, window.innerWidth - width - IDS_EDGE_PX);
  const above = at.top - IDS_GAP_PX - height;
  popup.style.left = `${Math.max(left, IDS_EDGE_PX)}px`;
  popup.style.top = `${above >= IDS_EDGE_PX ? above : at.bottom + IDS_GAP_PX}px`;
  shownIds = popup;
  window.addEventListener("scroll", hideIds, true);
}
function enterIds(event) {
  const button = event.currentTarget;
  button.popoverTargetElement = button.nextElementSibling;
  if (event.pointerType === "mouse" && !button.classList.contains("look-pinned")) showIds(button);
}
function leaveIds(event) {
  const button = event.currentTarget;
  if (event.pointerType === "mouse" && !button.classList.contains("look-pinned")) {
    button.nextElementSibling.togglePopover(false);
  }
}
function pinIds(event) {
  event.preventDefault();
  event.stopPropagation();
  const button = event.currentTarget;
  if (button.classList.toggle("look-pinned")) showIds(button);
  else button.nextElementSibling.togglePopover(false);
}
function closingIds(event) {
  if (event.newState !== "closed") return;
  const popup = event.currentTarget;
  popup.previousElementSibling?.classList.remove("look-pinned");
  if (shownIds === popup) {
    shownIds = void 0;
    window.removeEventListener("scroll", hideIds, true);
  }
}
function idsInfo(ids) {
  return b2`<button
            class="look-ids-button"
            type="button"
            aria-label=${ids.join(", ")}
            @pointerenter=${enterIds}
            @pointerleave=${leaveIds}
            @click=${pinIds}
        >
            <ha-icon icon="mdi:information-outline"></ha-icon>
        </button>
        <div class="look-ids" popover="auto" @beforetoggle=${closingIds} @click=${(event) => event.stopPropagation()}>
            ${ids.map((id) => b2`<div>${id}</div>`)}
        </div>`;
}
function message(classes, icon, text, ids) {
  return b2`<div class="look-message ${classes}">
        <ha-icon icon=${icon}></ha-icon>
        <div class="look-message-text">
            <span class="look-message-words" title=${classes.includes("look-beside") ? text : A}>${text}</span>
            ${ids.length ? idsInfo(ids) : A}
        </div>
    </div>`;
}
function problem(kind, text, { ids = [], beside = false } = {}) {
  return message(beside ? "look-middle look-beside" : "look-middle", PROBLEM_ICONS[kind], text, ids);
}
function nothingToShow(icon, text, { middle = false, beside = false } = {}) {
  return message(`${middle ? "look-middle" : ""} ${middle && beside ? "look-beside" : ""}`.trim(), icon, text, []);
}
var DIALOG_MIN_PX = 320;
var DIALOG_EDGE_PX = 8;
var lookDialog = /* @__PURE__ */ (() => i`
    .look-dialog {
        position: fixed;
        inset: auto;
        margin: 0;
        box-sizing: border-box;
        flex-direction: column;
        /* The browser's own limit leaves a dialog narrower than its card in a narrow window. */
        max-width: none;
        max-height: min(70vh, 480px);
        border: 1px solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
        border-radius: var(--ha-card-border-radius, 12px);
        background:
            linear-gradient(
                var(--ha-card-background, var(--card-background-color, #fff)),
                var(--ha-card-background, var(--card-background-color, #fff))
            ),
            var(--primary-background-color, #fff);
        color: var(--primary-text-color);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
        animation: look-dialog-in var(--ha-animation-duration-normal, 250ms) ease;
    }

    .look-dialog[open] {
        display: flex;
    }

    .look-dialog::backdrop {
        background: rgba(0, 0, 0, 0.2);
    }

    /* A dialog over a whole card dims that card alone. The backdrop stays, clear, as it takes the clicks beside it. */
    .look-dims {
        position: relative;
    }

    .look-dims dialog::backdrop {
        background: none;
    }

    .look-dims:has(dialog:modal)::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 10;
        border-radius: inherit;
        background: rgba(0, 0, 0, 0.6);
        animation: look-dim-in var(--ha-animation-duration-normal, 250ms) ease;
    }

    @keyframes look-dim-in {
        from {
            opacity: 0;
        }
    }

    @keyframes look-dialog-in {
        from {
            opacity: 0;
            transform: scale(0.97);
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .look-dialog,
        .look-dims:has(dialog:modal)::after {
            animation: none;
        }
    }
`)();
function placeDialog(dialog, line) {
  const box = line.getBoundingClientRect();
  const width = Math.min(Math.max(box.width, DIALOG_MIN_PX), window.innerWidth - 2 * DIALOG_EDGE_PX);
  dialog.style.width = `${width}px`;
  dialog.style.left = `${Math.min(Math.max(box.left, DIALOG_EDGE_PX), window.innerWidth - width - DIALOG_EDGE_PX)}px`;
  const height = dialog.offsetHeight;
  const top = box.top + height <= window.innerHeight - DIALOG_EDGE_PX ? box.top : box.bottom - height;
  dialog.style.top = `${Math.max(top, DIALOG_EDGE_PX)}px`;
}
var pressedBeside = /* @__PURE__ */ new WeakSet();
function closeBeside(event) {
  const dialog = event.currentTarget;
  const { clientX: x2, clientY: y3 } = event;
  const box = dialog.getBoundingClientRect();
  const beside = event.target === dialog && (x2 < box.left || x2 > box.right || y3 < box.top || y3 > box.bottom);
  if (event.type === "pointerdown") {
    pressedBeside[beside ? "add" : "delete"](dialog);
  } else if (beside && pressedBeside.has(dialog)) {
    dialog.close();
  }
}

// src/picture.ts
var SIDE = 100;
var SOLID = 128;
function solidPart(pixels, side) {
  let [left, top, right, bottom] = [side, side, -1, -1];
  for (let i7 = 0; i7 < side * side; i7++) {
    if (pixels[4 * i7 + 3] >= SOLID) {
      const [x2, y3] = [i7 % side, Math.floor(i7 / side)];
      [left, top, right, bottom] = [Math.min(left, x2), Math.min(top, y3), Math.max(right, x2), Math.max(bottom, y3)];
    }
  }
  return right < 0 ? void 0 : { left: left / side, top: top / side, width: (right + 1 - left) / side, height: (bottom + 1 - top) / side };
}
function placed(part, pictureRatio, frameRatio) {
  const width = Math.min(1 / part.width, pictureRatio / part.height / frameRatio);
  const height = width / pictureRatio * frameRatio;
  return { width, left: 0.5 - (part.left + part.width / 2) * width, top: 0.5 - (part.top + part.height / 2) * height };
}
function frameCar(img) {
  img.removeAttribute("style");
  const frame = img.parentElement;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SIDE;
  const context = canvas.getContext("2d");
  if (!context || !frame.clientHeight) {
    return;
  }
  let part;
  try {
    context.drawImage(img, 0, 0, SIDE, SIDE);
    part = solidPart(context.getImageData(0, 0, SIDE, SIDE).data, SIDE);
  } catch {
    return;
  }
  if (part) {
    const { width, left, top } = placed(part, img.naturalWidth / img.naturalHeight, frame.clientWidth / frame.clientHeight);
    const percent = (share2) => `${(share2 * 100).toFixed(1)}%`;
    Object.assign(img.style, { position: "absolute", width: percent(width), height: "auto", left: percent(left), top: percent(top) });
  }
}

// src/service.ts
var DAY_MS3 = 864e5;
var SOON_DAYS = 30;
var SOON_KM = 1e3;
var NO_DATE = "1970-01-01";
function bookedDate(state, today) {
  const [date] = /^\d{4}-\d\d-\d\d/.exec(state?.state ?? "") ?? [];
  return date && date >= today ? date : void 0;
}
var dayAfter = (date, days) => new Date(Date.parse(date) + days * DAY_MS3).toISOString().slice(0, 10);
function serviceOf(hass, car, helper, now) {
  const zone = hass.config?.time_zone;
  const today = dateOf(now, zone);
  const booked = bookedDate(helper ? hass.states[helper] : void 0, today);
  const told = stateOf(hass, car, "sensor.days_before_maintenance");
  const count = numberOf(told);
  const due = count === void 0 ? void 0 : dayAfter(dateOf(carTime(told?.attributes) ?? now, zone), count);
  const days = due === void 0 ? void 0 : (Date.parse(due) - Date.parse(today)) / DAY_MS3;
  const distance = stateOf(hass, car, "sensor.mileage_before_maintenance");
  const left = numberOf(distance);
  const km = left === void 0 ? void 0 : toKm(left, distance?.attributes.unit_of_measurement);
  if (!booked && days === void 0 && km === void 0) {
    return void 0;
  }
  const late = (days ?? 0) < 0 || (km ?? 0) < 0;
  const soon = (days ?? Infinity) <= SOON_DAYS || (km ?? Infinity) <= SOON_KM;
  return {
    kind: booked ? "booked" : late ? "late" : soon ? "soon" : "calm",
    booked,
    days,
    due,
    km
  };
}

// src/tabs.ts
var TAB_PAD_PX = 20;
var TAB_ICON_PX = 18;
var TAB_ICON_GAP_PX = 6;
var TAB_GAP_PX = 4;
var PILL_AROUND_PX = 41;
var PILL_MARK_PX = 24;
var PILL_GAP_PX = 4;
var SLACK_PX = 0.01;
function fitRow(room, names, pill) {
  const tabsWidth = (each) => names.reduce((sum, name) => sum + TAB_PAD_PX + each(name), 0) + (names.length - 1) * TAB_GAP_PX;
  const icon = TAB_ICON_PX;
  const widths = {
    both: tabsWidth((name) => icon + TAB_ICON_GAP_PX + name),
    names: tabsWidth((name) => name),
    icons: tabsWidth(() => icon)
  };
  const pillWidth = (words) => pill ? PILL_GAP_PX + (words && pill.words !== void 0 ? pill.words + PILL_AROUND_PX : PILL_MARK_PX) : 0;
  const choices = [
    { tabs: "both", words: true },
    { tabs: "names", words: true },
    { tabs: "both", words: false },
    { tabs: "names", words: false },
    { tabs: "icons", words: true }
  ];
  return choices.find(({ tabs, words }) => widths[tabs] + pillWidth(words) <= room + SLACK_PX) ?? { tabs: "icons", words: false };
}
function fitTabs(row) {
  const buttons = [...row.querySelectorAll(".tabs button")];
  const width = (part) => part?.getBoundingClientRect().width ?? 0;
  const text = row.querySelector(".service-text");
  const { tabs, words } = fitRow(
    row.clientWidth,
    buttons.map((button) => width(button.querySelector(".tab-name"))),
    row.querySelector(".service") ? { words: text ? width(text) : void 0 } : void 0
  );
  row.dataset.tabs = tabs;
  row.dataset.pill = words && text ? "words" : "mark";
  for (const button of buttons) {
    if (tabs === "icons") {
      button.title = button.getAttribute("aria-label") ?? "";
    } else {
      button.removeAttribute("title");
    }
  }
}

// src/styles.ts
var px = (value) => r(`${value}px`);
var styles = [
  lookHeader,
  lookScroll,
  lookPills,
  lookPlot,
  lookTip,
  lookMessage,
  lookDialog,
  fadeStyles,
  i`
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
    `
];

// src/tips.ts
var GAP_PX = 6;
var EDGE_PX = 4;
var tipText = (...lines) => lines.filter((line) => line).join("\n");
var Tips = class {
  constructor(host) {
    this.host = host;
    this.over = (event) => {
      const point = event.target.closest("[data-tip]");
      if (point) {
        this.show(point);
      } else {
        this.hide();
      }
    };
    this.hide = () => {
      this.shown = void 0;
      this.box()?.setAttribute("hidden", "");
    };
    this.key = (event) => {
      const chart = event.target.closest(".look-points");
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
    host.addController(this);
  }
  /** A render may have moved or removed the point. */
  hostUpdated() {
    if (this.shown) {
      if (this.shown.isConnected && this.shown.hasAttribute("data-tip")) {
        this.show(this.shown);
      } else {
        this.hide();
      }
    }
  }
  hostDisconnected() {
    this.shown = void 0;
  }
  box() {
    return this.host.shadowRoot?.querySelector(".look-tip");
  }
  show(point) {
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
      })
    );
    box.removeAttribute("hidden");
    const at = point.getBoundingClientRect();
    const frame = card.getBoundingClientRect();
    const left = at.left + at.width / 2 - frame.left - box.offsetWidth / 2;
    box.style.left = `${Math.max(EDGE_PX, Math.min(left, card.clientWidth - box.offsetWidth - EDGE_PX))}px`;
    box.style.top = `${Math.max(at.top - frame.top - box.offsetHeight - GAP_PX, EDGE_PX)}px`;
  }
};

// node_modules/lit-html/directive.js
var t4 = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4, EVENT: 5, ELEMENT: 6 };
var e5 = (t6) => (...e6) => ({ _$litDirective$: t6, values: e6 });
var i5 = class {
  constructor(t6) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(t6, e6, i7) {
    this._$Ct = t6, this._$AM = e6, this._$Ci = i7;
  }
  _$AS(t6, e6) {
    return this.update(t6, e6);
  }
  update(t6, e6) {
    return this.render(...e6);
  }
};

// node_modules/lit-html/directive-helpers.js
var { I: t5 } = j;
var i6 = (o6) => o6;
var s4 = () => document.createComment("");
var v2 = (o6, n5, e6) => {
  const l3 = o6._$AA.parentNode, d3 = void 0 === n5 ? o6._$AB : n5._$AA;
  if (void 0 === e6) {
    const i7 = l3.insertBefore(s4(), d3), n6 = l3.insertBefore(s4(), d3);
    e6 = new t5(i7, n6, o6, o6.options);
  } else {
    const t6 = e6._$AB.nextSibling, n6 = e6._$AM, c5 = n6 !== o6;
    if (c5) {
      let t7;
      e6._$AQ?.(o6), e6._$AM = o6, void 0 !== e6._$AP && (t7 = o6._$AU) !== n6._$AU && e6._$AP(t7);
    }
    if (t6 !== d3 || c5) {
      let o7 = e6._$AA;
      for (; o7 !== t6; ) {
        const t7 = i6(o7).nextSibling;
        i6(l3).insertBefore(o7, d3), o7 = t7;
      }
    }
  }
  return e6;
};
var u3 = (o6, t6, i7 = o6) => (o6._$AI(t6, i7), o6);
var m2 = {};
var p3 = (o6, t6 = m2) => o6._$AH = t6;
var M2 = (o6) => o6._$AH;
var h3 = (o6) => {
  o6._$AR(), o6._$AA.remove();
};

// node_modules/lit-html/directives/repeat.js
var u4 = (e6, s5, t6) => {
  const r6 = /* @__PURE__ */ new Map();
  for (let l3 = s5; l3 <= t6; l3++) r6.set(e6[l3], l3);
  return r6;
};
var c4 = e5(class extends i5 {
  constructor(e6) {
    if (super(e6), e6.type !== t4.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(e6, s5, t6) {
    let r6;
    void 0 === t6 ? t6 = s5 : void 0 !== s5 && (r6 = s5);
    const l3 = [], o6 = [];
    let i7 = 0;
    for (const s6 of e6) l3[i7] = r6 ? r6(s6, i7) : i7, o6[i7] = t6(s6, i7), i7++;
    return { values: o6, keys: l3 };
  }
  render(e6, s5, t6) {
    return this.dt(e6, s5, t6).values;
  }
  update(s5, [t6, r6, c5]) {
    const d3 = M2(s5), { values: p4, keys: a3 } = this.dt(t6, r6, c5);
    if (!Array.isArray(d3)) return this.ut = a3, p4;
    const h4 = this.ut ?? (this.ut = []), v3 = [];
    let m3, y3, x2 = 0, j2 = d3.length - 1, k2 = 0, w2 = p4.length - 1;
    for (; x2 <= j2 && k2 <= w2; ) if (null === d3[x2]) x2++;
    else if (null === d3[j2]) j2--;
    else if (h4[x2] === a3[k2]) v3[k2] = u3(d3[x2], p4[k2]), x2++, k2++;
    else if (h4[j2] === a3[w2]) v3[w2] = u3(d3[j2], p4[w2]), j2--, w2--;
    else if (h4[x2] === a3[w2]) v3[w2] = u3(d3[x2], p4[w2]), v2(s5, v3[w2 + 1], d3[x2]), x2++, w2--;
    else if (h4[j2] === a3[k2]) v3[k2] = u3(d3[j2], p4[k2]), v2(s5, d3[x2], d3[j2]), j2--, k2++;
    else if (void 0 === m3 && (m3 = u4(a3, k2, w2), y3 = u4(h4, x2, j2)), m3.has(h4[x2])) if (m3.has(h4[j2])) {
      const e6 = y3.get(a3[k2]), t7 = void 0 !== e6 ? d3[e6] : null;
      if (null === t7) {
        const e7 = v2(s5, d3[x2]);
        u3(e7, p4[k2]), v3[k2] = e7;
      } else v3[k2] = u3(t7, p4[k2]), v2(s5, d3[x2], t7), d3[e6] = null;
      k2++;
    } else h3(d3[j2]), j2--;
    else h3(d3[x2]), x2++;
    for (; k2 <= w2; ) {
      const e6 = v2(s5, v3[w2 + 1]);
      u3(e6, p4[k2]), v3[k2++] = e6;
    }
    for (; x2 <= j2; ) {
      const e6 = d3[x2++];
      null !== e6 && h3(e6);
    }
    return this.ut = a3, p3(s5, v3), E;
  }
});

// src/views.ts
var DAY_MS4 = 864e5;
var EARTH_KM = 40075;
var FILLING_POINTS = 8;
var SPEED_STEP = 5;
var NO_USE = 0.05;
var small = (unit, classes = "") => unit ? b2` <small class=${classes}>${unit}</small>` : A;
function useText(view, km, litres) {
  if (litres === void 0 || !view.scale) {
    return void 0;
  }
  return view.scale.free && litres / km * 100 < NO_USE ? view.text("electric.driven") : view.format.use(litres, km);
}
var dayText = ({ format, text }, { km, afterGap }, digits = 0) => afterGap ? text("distance.after_gap", { distance: format.distance(km, digits) }) : format.distance(km, digits);
var noData = (view, icon, beside = false) => view.waiting ? A : nothingToShow(icon, capital(view.text("common.no_data")), { middle: true, beside });
var QUARTERS = [0.25, 0.5, 0.75, 1].map((at) => b2`<div class="line" style="--at:${at}"></div>`);
var SLOTS = 112;
var MOST_NIGHTS = 5;
function curve(view, all, colour, tell, greatest) {
  const { format, lineDays: days } = view;
  const from = view.now - days * DAY_MS4;
  const list = all.filter((_2, i8) => i8 === all.length - 1 || all[i8 + 1].at > from);
  const top = greatest ?? Math.max(...list.map(({ value }) => value), 1);
  const share2 = (at) => Math.max(at - from, 0) / (view.now - from);
  const x2 = (at) => (share2(at) * 1e3).toFixed(1);
  const y3 = (value) => (100 - Math.min(value / top, 1) * 100).toFixed(1);
  const [first, ...rest] = list;
  const line = first ? `M${x2(first.at)} ${y3(first.value)}${rest.map((entry) => `H${x2(entry.at)}V${y3(entry.value)}`).join("")}H1000` : "";
  const step = Math.ceil(days / MOST_NIGHTS);
  const nights = lastDates(view.today, days).filter((_2, i8) => (days - 1 - i8) % step === 0).map((date) => format.midnight(date)).filter((at) => at > from);
  let i7 = 0;
  const points = Array.from({ length: SLOTS }, (_2, slot) => {
    const at = from + (slot + 0.5) / SLOTS * (view.now - from);
    while (i7 + 1 < list.length && list[i7 + 1].at <= at) {
      i7++;
    }
    const known = list[i7] && list[i7].at <= at ? tell(list[i7].value) : view.text("common.no_data");
    return b2`<i data-tip=${tipText(format.moment(at), known)}></i>`;
  });
  const lines = b2`${QUARTERS}${nights.map((at) => b2`<div class="night" style="left:${(share2(at) * 100).toFixed(1)}%"></div>`)}`;
  return b2`${first || view.waiting ? lines : A}
        <svg viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
            ${first ? w`<path d="${line}V100H${x2(first.at)}Z" fill=${colour} opacity="0.2"></path>
                      <path d=${line} fill="none" stroke=${colour} stroke-width="1.5" stroke-linejoin="round" vector-effect="non-scaling-stroke"></path>` : A}
        </svg>
        <div class="slots">${points}</div>
        ${first ? A : noData(view, "mdi:chart-line", true)}`;
}
function miniBars(view, bars2, greatest, known) {
  return b2`${known || view.waiting ? QUARTERS : A}
        <div class="mini-bars">
            ${bars2.map(
    ({ date, value, colour, tip }) => b2`<div data-tip=${tipText(view.format.weekday(date), ...tip)}>
                        <i style="height:${value ? Math.max(value / Math.max(greatest, 1e-3) * 100, 4) : 0}%;background:${colour}"></i>
                    </div>`
  )}
        </div>
        ${known ? A : noData(view, "mdi:chart-bar", true)}`;
}
function fourth(view, data, now, kind) {
  const { format, text } = view;
  const dates = lastDates(view.today, view.barDays);
  const days = new Map(data.days.map((day) => [day.date, day]));
  const read2 = data.history.odometer.length > 0;
  const oldest = data.history.odometer[0]?.at ?? view.now;
  const told = (count) => count === 1 ? text("tile.day") : count === 14 ? text("tile.weeks") : text("tile.days", { days: count });
  const span = told(Math.min(view.barDays, Math.floor((view.now - oldest) / DAY_MS4) + 1));
  const colour = "var(--success-color, #43a047)";
  const idle = (date) => {
    const km = days.get(date)?.km ?? (read2 && format.midnight(date) >= oldest ? 0 : void 0);
    return text(km !== void 0 && km < DRIVEN_KM ? "common.not_driven" : "common.no_data");
  };
  const fromTrips = (sums2, value, tell, paint = colour) => dates.map((date) => {
    const sum = sums2.get(date);
    return { date, value: sum && value(sum), colour: paint, tip: sum ? tell(sum) : [idle(date)] };
  });
  if (kind === "free") {
    const sums2 = byDay(data.trips, freeOf, (at) => format.homeDateAt(at));
    const all = total(sums2, dates);
    return {
      key: "free",
      name: text("electric.name"),
      value: all.km ? [format.number(all.amount / all.km * 100), "%"] : void 0,
      sub: read2 ? [{ text: format.distance(all.amount) }, { text: `, ${span}`, wide: true }] : [],
      entity: now.entity("sensor.fuel_consumption_total"),
      chart: miniBars(
        view,
        fromTrips(
          sums2,
          ({ amount, km }) => amount / km,
          ({ amount, km }) => [
            `${format.number(amount / km * 100)} %`,
            `${format.distanceParts(amount, 1)[0]} / ${format.distance(km, 1)}`
          ]
        ),
        1,
        read2
      )
    };
  }
  if (kind === "use") {
    const list = dates.map((date) => days.get(date));
    const known = list.filter((day) => day?.litres !== void 0);
    const [km, litres] = [known.reduce((sum, day) => sum + day.km, 0), known.reduce((sum, day) => sum + day.litres, 0)];
    const uses = known.map((day) => useOf(day) ?? 0);
    return {
      key: "use",
      name: text("tile.use"),
      value: format.useParts(litres, km),
      unitBelow: true,
      sub: known.length ? [{ text: `${format.volume(litres, 0)}, ${told(view.barDays)}` }] : [],
      entity: now.entity("sensor.fuel_consumption_total"),
      chart: miniBars(
        view,
        dates.map((date, i7) => {
          const day = list[i7];
          const use = day && useOf(day);
          return {
            date,
            value: use,
            colour: useColor(view.scale, use),
            tip: day?.km ? [useText(view, day.km, day.litres), dayText(view, day, 1)] : [idle(date)]
          };
        }),
        Math.max(...uses),
        known.length > 0
      )
    };
  }
  if (kind === "energy") {
    const sums2 = byDay(
      data.trips,
      (trip) => kwhOf(trip, view.capacity),
      (at) => format.homeDateAt(at)
    );
    const all = total(sums2, dates);
    const bars3 = fromTrips(
      sums2,
      ({ amount, km }) => amount / km,
      ({ amount, km }) => [format.energyUseParts(amount, km).join(" "), format.distance(km, 1)]
    );
    return {
      key: "energy",
      name: text("tile.use"),
      value: all.km ? format.energyUseParts(all.amount, all.km) : void 0,
      unitBelow: true,
      longUnit: true,
      sub: [],
      entity: now.entity("sensor.battery"),
      chart: miniBars(view, bars3, Math.max(...bars3.map((bar) => bar.value ?? 0)), read2)
    };
  }
  if (kind === "battery") {
    return batteryTile(view, data, now);
  }
  const sums = byDay(
    data.trips,
    () => 0,
    (at) => format.homeDateAt(at)
  );
  const bars2 = fromTrips(
    sums,
    ({ trips }) => trips,
    ({ trips, km }) => [text(trips === 1 ? "tile.trip" : "tile.trips_count", { count: trips }), format.distance(km, 1)],
    PLAIN
  );
  return {
    key: "trips",
    name: text("tabs.trips"),
    value: read2 ? [format.number(total(sums, dates).trips), ""] : void 0,
    sub: read2 ? [{ text: span }] : [],
    entity: now.entity("sensor.last_trip"),
    chart: miniBars(view, bars2, Math.max(...bars2.map((bar) => bar.value ?? 0)), read2)
  };
}
function batteryTile(view, data, now) {
  const { format, text, capacity } = view;
  const levels = data.history.battery.flatMap(({ at, value }) => value === void 0 ? [] : [{ at, value }]);
  const charged = lastFilled(levels, FILLING_POINTS);
  const left = now.left ?? (capacity && now.battery !== void 0 ? capacity * now.battery / 100 : void 0);
  return {
    key: "battery",
    name: text("tile.battery"),
    value: now.battery === void 0 ? void 0 : [format.number(now.battery), "%"],
    sub: left !== void 0 && capacity ? [{ text: format.number(left, 1) }, { text: ` / ${format.number(capacity)}`, wide: true }, { text: " kWh" }] : charged === void 0 ? [] : [{ text: text("tile.charged", { date: format.dayOf(charged) }) }],
    entity: now.entity("sensor.battery"),
    chart: curve(view, levels, "var(--primary-color)", (value) => `${format.number(value)} %`, 100)
  };
}
var sumOf = (a3, b3) => a3 === void 0 || b3 === void 0 ? void 0 : a3 + b3;
function tilesOf(view, data, now, kind) {
  const { format, text, powertrain } = view;
  const { history, days } = data;
  const plugin = powertrain === "plugin";
  const electric = powertrain === "electric";
  const range = electric ? now.range : plugin ? sumOf(now.range, now.fuelRange) : now.fuelRange;
  const ranges = powertrain === "fuel" ? history.fuelRange : history.range;
  const level = electric ? now.battery : now.tank;
  const reach = electric ? now.range : now.fuelRange;
  const full = level && reach && level >= 10 ? Math.round(reach / level * 100 / 10) * 10 : void 0;
  const filled = lastFilled(history.tank, FILLING_POINTS);
  const dates = lastDates(view.today, view.barDays);
  const byDate = new Map(days.map((day) => [day.date, day]));
  const driven = dates.map((date) => byDate.get(date));
  const today = byDate.get(view.today)?.km ?? (days.length && history.odometer.length ? 0 : void 0);
  const rangeTile = {
    key: "range",
    name: text("tile.range"),
    value: range === void 0 ? void 0 : format.distanceParts(range),
    sub: plugin ? now.range === void 0 ? [] : [{ text: text("tile.electric_range", { distance: format.distance(now.range) }) }] : full === void 0 ? [] : [{ text: text("tile.full_range", { distance: format.distance(full) }) }],
    dot: plugin && now.range !== void 0,
    entity: now.entity(powertrain === "fuel" ? "sensor.fuel_autonomy" : "sensor.autonomy"),
    chart: curve(
      view,
      ranges,
      "var(--success-color, #43a047)",
      (value) => plugin ? text("tile.electric_range", { distance: format.distance(value) }) : format.distance(value)
    )
  };
  const tank = {
    key: "tank",
    name: text("fuel.tank"),
    value: now.tank === void 0 ? void 0 : [format.number(now.tank), "%"],
    sub: plugin ? now.fuelRange === void 0 ? [] : [{ text: `${text("fuel.range")} `, wide: true }, { text: format.distance(now.fuelRange) }] : filled === void 0 ? [] : [{ text: text("tile.filled", { date: format.dayOf(filled) }) }],
    entity: now.entity("sensor.fuel"),
    chart: curve(view, history.tank, "var(--primary-color)", (value) => `${format.number(value)} %`, 100)
  };
  const odometer = {
    key: "odometer",
    name: text("tile.odometer"),
    value: now.odometer === void 0 ? void 0 : format.distanceParts(now.odometer),
    sub: today === void 0 ? [] : [{ text: text("tile.today", { distance: format.distance(today) }) }],
    entity: now.entity("sensor.mileage"),
    chart: miniBars(
      view,
      dates.map((date, i7) => {
        const day = driven[i7];
        const tip = day === void 0 ? text("common.no_data") : day.km ? dayText(view, day, 1) : text("common.not_driven");
        return { date, value: day?.km, colour: PLAIN, tip: [tip] };
      }),
      Math.max(...driven.map((day) => day?.km ?? 0)),
      driven.some((day) => day)
    )
  };
  return [rangeTile, electric ? batteryTile(view, data, now) : tank, odometer, fourth(view, data, now, kind)];
}
function tilesView(view, data, now, kind, open) {
  return b2`<div class="tiles">
        ${tilesOf(view, data, now, kind).map(({ key, name, value, unitBelow, longUnit, sub, dot, entity, chart }) => {
    const whole = [[name, value?.join(" ").trim() ?? "\u2013"].join(" "), sub.map((piece) => piece.text).join("")].filter(Boolean).join(", ");
    const line = sub.map((piece) => piece.wide ? b2`<span class="wide">${piece.text}</span>` : piece.text);
    return b2`<div class="tile charted ${unitBelow ? "unit-below" : ""} ${longUnit ? "long-unit" : ""}" data-tile=${key}>
                ${entity ? b2`<button
                              class="cover"
                              type="button"
                              title=${whole}
                              aria-label=${whole}
                              @click=${() => open(entity)}
                          ></button>` : b2`<span class="cover" title=${whole}></span>`}
                <div class="tile-text">
                    <span class="name">${name}</span>
                    <span class="value">${value ? b2`${value[0]}${small(value[1], "unit")}` : "\u2013"}</span>
                    <span class="sub"
                        >${dot ? b2`<em class="wide"></em>` : A}${unitBelow ? b2`<span class="wide">${line}</span><span class="slim">${value?.[1]}</span>` : line}</span
                    >
                </div>
                <div class="look-plot mini look-points" tabindex="0" role="group" aria-label=${name}>${chart}</div>
            </div>`;
  })}
    </div>`;
}
var placeName = (view, place) => place === void 0 ? "\u2013" : place === "home" || place === "not_home" ? view.text(`common.${place}`) : place;
function strip(view, trip) {
  if (!view.scale) {
    return A;
  }
  let from = 0;
  const whole = trip.legs.reduce((sum, leg) => sum + leg.km, 0);
  const stops = trip.legs.map((leg) => {
    const to = from + leg.km / whole * 100;
    const stop = `${useColor(view.scale, useOf(leg))} ${from.toFixed(1)}% ${to.toFixed(1)}%`;
    from = to;
    return stop;
  });
  return b2`<span class="strip" style="background:linear-gradient(90deg,${stops.join(",")})"></span>`;
}
function profile(view, trip) {
  const { format, text, scale } = view;
  const speeds = trip.legs.map(speedOf);
  const fastest = Math.max(...speeds);
  const miles = format.distanceUnit === "mi";
  const lines = miles ? [30, 60] : [50, 100];
  const inUnit = (kmh) => fromKm(kmh, format.distanceUnit);
  const top = Math.max(lines[1] * 1.25, inUnit(fastest) * 1.08);
  const kwh = kwhOf(trip, view.capacity);
  const { batteryStart, batteryEnd } = trip;
  const battery = view.powertrain !== "fuel" && batteryStart !== void 0 && batteryEnd !== void 0 && batteryStart !== batteryEnd;
  const fact = (icon, content) => b2`<span><ha-icon icon=${icon}></ha-icon>${content}</span>`;
  const fuel = trip.litres;
  return b2`<div class="profile">
        <div class="look-plot speeds look-points" tabindex="0" role="group" aria-label=${text("trip.speed")}>
            ${trip.legs.map(
    (leg, i7) => b2`<div
                        class="speed"
                        data-tip=${tipText(
      text("trip.about", { speed: format.speed(speeds[i7], SPEED_STEP) }),
      useText(view, leg.km, leg.litres),
      view.powertrain !== "fuel" && leg.battery !== void 0 ? text("trip.battery", { level: format.number(leg.battery) }) : ""
    )}
                        style="flex-grow:${((leg.to - leg.from) / 1e3).toFixed(0)};height:${(inUnit(speeds[i7]) / top * 100).toFixed(1)}%;background:${useColor(scale, useOf(leg))}"
                    ></div>`
  )}
            ${lines.map(
    (value, i7) => b2`<div class="line" style="bottom:${value / top * 100}%"></div>
                        <span class="look-plate" style="bottom:calc(${value / top * 100}% - 7px)"
                            >${value}${i7 ? miles ? " mph" : " km/h" : ""}</span
                        >`
  )}
        </div>
        <div class="facts">
            ${scale?.free && fuel !== void 0 ? fact("mdi:leaf", text("electric.part", { distance: format.distance(freeKm(trip), 1) })) : scale && fuel !== void 0 ? fact("mdi:gas-station", format.volume(fuel, 2)) : kwh !== void 0 ? fact("mdi:lightning-bolt", `${format.number(kwh, 1)} kWh`) : A}
            ${battery ? fact(
    "mdi:battery-50",
    b2`${format.number(batteryStart)}<ha-icon class="arrow" icon="mdi:arrow-right"></ha-icon
                              >${format.number(batteryEnd)} %`
  ) : A}
            ${fact(
    "mdi:speedometer",
    trip.topSpeed ? text("trip.top", { speed: format.speed(trip.topSpeed) }) : text("trip.top_about", { speed: format.speed(fastest, SPEED_STEP) })
  )}
        </div>
    </div>`;
}
function tripsView(view, list) {
  const { format, text, scale } = view;
  if (list.loaded && !list.trips.length && !list.driving) {
    return b2`<div class="empty">${nothingToShow("mdi:map-marker-off-outline", text("trip.none"))}</div>`;
  }
  const today = format.dateAt(view.now);
  const yesterday = lastDates(today, 2)[0];
  const days = /* @__PURE__ */ new Map();
  if (list.driving) {
    days.set(today, []);
  }
  for (const trip of [...list.trips].reverse()) {
    const date = format.dateAt(trip.start);
    days.set(date, [...days.get(date) ?? [], trip]);
  }
  const dayName = (date) => date === today ? text("common.today") : date === yesterday ? text("common.yesterday") : format.weekday(date);
  const useOfAll = (trips) => {
    const km = trips.reduce((sum, trip) => sum + trip.km, 0);
    if (scale) {
      return trips.every((trip) => trip.litres !== void 0) ? useText(
        view,
        km,
        trips.reduce((sum, trip) => sum + trip.litres, 0)
      ) : void 0;
    }
    const kwh = trips.map((trip) => kwhOf(trip, view.capacity));
    return view.powertrain === "electric" && kwh.length && kwh.every((value) => value !== void 0) ? format.energyUseParts(
      kwh.reduce((sum, value) => sum + value, 0),
      km
    ).join(" ") : void 0;
  };
  return b2`<div class="look-scroll list">
        ${c4(
    [...days],
    ([date]) => date,
    ([date, trips]) => {
      const km = trips.reduce((sum, trip) => sum + trip.km, 0);
      const whole = trips.length ? [format.distance(km, 1), useOfAll(trips)].filter(Boolean).join(" \xB7 ") : "";
      return b2`<section class="day">
                    <div class="day-head">
                        <b>${capital(dayName(date))}</b>
                        ${whole ? b2`<span title=${whole}>${whole}</span>` : A}
                    </div>
                    ${date === today && list.driving ? b2`<div class="trip-row now">
                                  <ha-icon icon="mdi:car-speed-limiter"></ha-icon>
                                  <span
                                      >${list.driving.since === void 0 ? text("state.driving") : text("state.driving_since", { time: format.clock(list.driving.since) })}</span
                                  >
                                  <span class="km">${list.driving.km ? format.distance(list.driving.km, 1) : A}</span>
                              </div>` : A}
                    ${c4(
        trips,
        (trip) => trip.start,
        (trip) => tripRow(view, trip, list, useOfAll([trip]))
      )}
                </section>`;
    }
  )}
    </div>`;
}
function tripRow(view, trip, list, use) {
  const { format } = view;
  const open = list.open === trip.start;
  const [from, to] = [placeName(view, trip.from), placeName(view, trip.to)];
  return b2`<div class="trip-row">
        <button class="trip" type="button" aria-expanded=${open} @click=${() => list.toggle(trip.start)}>
            <span class="route" title="${from} – ${to}"
                ><span>${from}</span><ha-icon icon="mdi:arrow-right"></ha-icon><span>${to}</span></span
            >
            <span class="km">${format.distance(trip.km, 1)}</span>
            <span class="times">${format.clock(trip.start)}–${format.clock(trip.end)}</span>
            <span class="use">${use ?? A}</span>
            ${strip(view, trip)}
        </button>
        <div class="fold ${open ? "open" : ""}">
            <div ?inert=${!open}>${list.drawn.has(trip.start) ? profile(view, trip) : A}</div>
        </div>
    </div>`;
}
var PERIODS = ["month", "months", "year"];
var threeTiles = (tiles) => b2`<div class="tiles three">
        ${tiles.map(
  ([name, value]) => b2`<div class="tile middle">
                    <span class="name" title=${name}>${name}</span>
                    <span class="value" title=${value ? value.join(" ").trim() : A}
                        >${value ? b2`${value[0]}${small(value[1])}` : "\u2013"}</span
                    >
                </div>`
)}
    </div>`;
var sumKm = (list) => list.reduce((sum, { km }) => sum + (km ?? 0), 0);
function fuelOf(list) {
  const known = list.filter(({ litres }) => litres !== void 0);
  return known.length ? { litres: known.reduce((sum, { litres }) => sum + litres, 0), km: sumKm(known) } : void 0;
}
function bars(view, list, monthly) {
  const { format, text, scale } = view;
  const known = list.filter(({ km }) => km !== void 0);
  const driven = known.length ? format.distanceParts(sumKm(known)) : void 0;
  const most2 = Math.max(...known.map((entry) => entry.km), 0);
  const own = known.filter(({ afterGap }) => !afterGap);
  const fuel = fuelOf(known);
  const inUnit = fromKm(most2, format.distanceUnit);
  const step = stepOf(inUnit);
  const lines = most2 ? Array.from({ length: Math.floor(Math.max(inUnit, step) / step) }, (_2, i7) => (i7 + 1) * step) : [];
  const top = Math.max(inUnit, lines.at(-1) ?? 1);
  const limit = (use) => format.useParts(use, 100)?.[0] ?? text("electric.driven");
  return b2`${threeTiles(
    scale ? [
      [text("distance.driven"), driven],
      [text("fuel.used"), fuel && format.volumeParts(fuel.litres, monthly ? 0 : 1)],
      [text("tile.use"), fuel && format.useParts(fuel.litres, fuel.km)]
    ] : [
      [text("distance.driven"), driven],
      [
        text(monthly ? "distance.per_month" : "distance.per_day"),
        own.length ? format.distanceParts(sumKm(own) / own.length) : void 0
      ],
      [
        text(monthly ? "distance.top_month" : "record.longest_day"),
        own.length ? format.distanceParts(Math.max(...own.map((entry) => entry.km))) : void 0
      ]
    ]
  )}
        <div class="chart">
            <div class="look-plot plot look-points" tabindex="0" role="group" aria-label=${text("tabs.distance")}>
                ${lines.map((value) => b2`<div class="line" style="--at:${value / top}"></div>`)}
                ${list.map((entry) => {
    const use = entry.km && entry.litres !== void 0 ? useText(view, entry.km, entry.litres) : void 0;
    const colour = entry.km ? useColor(scale, useOf({ km: entry.km, litres: entry.litres })) : PLAIN;
    const amount = use && entry.litres ? `${format.volume(entry.litres)} \xB7 ${use}` : use;
    return entry.km === void 0 ? b2`<div class="bar"></div>` : b2`<div
                              class="bar"
                              data-tip=${tipText(
      entry.label,
      entry.km ? dayText(view, { km: entry.km, afterGap: entry.afterGap }, monthly ? 0 : 1) : text("common.not_driven"),
      amount
    )}
                          >
                              <i style="--at:${fromKm(entry.km, format.distanceUnit) / top};background:${colour}"></i>
                          </div>`;
  })}
                ${lines.map(
    (value, i7) => b2`<span class="look-plate" style="--at:${value / top}"
                            >${format.number(value)}${i7 === lines.length - 1 ? ` ${format.distanceUnit}` : ""}</span
                        >`
  )}
                ${scale ? b2`<span class="look-plate look-legend"
                              >${limit(scale.low)}<i class="${scale.free ? "free" : ""}"></i>${limit(scale.high)}
                              ${format.useParts(1, 1)[1]}</span
                          >` : A}
                ${known.length ? A : noData(view, "mdi:chart-bar")}
            </div>
            <div class="axis">${list.map(({ axis }) => b2`<span>${axis}</span>`)}</div>
        </div>`;
}
var daysIn = (month) => new Date(Date.UTC(Number(month.slice(0, 4)), Number(month.slice(5, 7)), 0)).getUTCDate();
var two = (value) => String(value).padStart(2, "0");
function monthBars(view, days) {
  const month = view.today.slice(0, 7);
  const byDate = new Map(days.map((day) => [day.date, day]));
  const count = daysIn(month);
  return bars(
    view,
    Array.from({ length: count }, (_2, i7) => {
      const date = `${month}-${two(i7 + 1)}`;
      const day = byDate.get(date);
      const label = i7 === 0 || (i7 + 1) % 5 === 0;
      return {
        label: view.format.weekday(date),
        axis: label ? String(i7 + 1) : "",
        km: day?.km,
        litres: day?.litres,
        afterGap: day?.afterGap
      };
    }),
    false
  );
}
function yearBars(view, days) {
  const known = new Map(monthsOf(days).map((month) => [month.month, month]));
  const [year, last] = view.today.split("-").map(Number);
  return bars(
    view,
    Array.from({ length: 12 }, (_2, i7) => {
      const at = new Date(Date.UTC(year, last - 12 + i7, 1)).toISOString().slice(0, 7);
      const month = known.get(at);
      return {
        label: capital(view.format.month(at, "year")),
        axis: view.format.month(at, "narrow").toUpperCase(),
        km: month?.km,
        litres: month?.litres
      };
    }),
    true
  );
}
function yearSquares(view, days) {
  const { format, text, scale } = view;
  const year = view.today.slice(0, 4);
  const own = days.filter((day) => day.date.startsWith(year));
  const byDate = new Map(own.map((day) => [day.date, day]));
  const driven = drivenDays(own);
  const free = driven.filter((day) => day.litres === 0).length;
  const told = driven.filter((day) => day.litres !== void 0).length;
  const most2 = Math.max(...driven.map((day) => day.km), 1);
  const fuel = fuelOf(driven);
  const counted = (value, unit = "") => own.length ? [format.number(value), unit] : void 0;
  const colour = (day) => scale ? useColor(scale, useOf(day)) : `color-mix(in srgb, var(--primary-color) ${Math.round(22 + 78 * Math.min(day.km / (most2 * 0.6), 1))}%, transparent)`;
  const square = (date) => {
    const day = byDate.get(date);
    const heading = format.fullDate(date);
    if (date > view.today) {
      return b2`<i class="off"></i>`;
    }
    if (!day) {
      return b2`<i class="none" data-tip=${tipText(heading, text("common.no_data"))}></i>`;
    }
    if (day.km < DRIVEN_KM) {
      return b2`<i data-tip=${tipText(heading, text("common.not_driven"))}></i>`;
    }
    const degrees = day.temperature === void 0 ? void 0 : `${format.number(day.temperature)} ${view.temperatureUnit}`;
    return b2`<i
            data-tip=${tipText(heading, dayText(view, day), [useText(view, day.km, day.litres), degrees].filter(Boolean).join(" \xB7 "))}
            style="background:${colour(day)}"
        ></i>`;
  };
  return b2`${threeTiles(
    scale?.free ? [
      [text("electric.name"), counted(free, text("distance.days"))],
      [text("distance.driven_days"), counted(driven.length)],
      [text("distance.share"), told ? [format.number(free / told * 100), "%"] : void 0]
    ] : [
      [text("distance.driven"), own.length ? format.distanceParts(sumKm(own)) : void 0],
      [text("distance.driven_days"), counted(driven.length)],
      scale ? [text("tile.use"), fuel && format.useParts(fuel.litres, fuel.km)] : [
        text("distance.per_driven_day"),
        driven.length ? format.distanceParts(sumKm(driven) / driven.length) : void 0
      ]
    ]
  )}
        <div class="squares look-points" tabindex="0" role="group" aria-label=${text("distance.year")}>
            ${Array.from({ length: 12 }, (_2, m3) => {
    const month = `${year}-${two(m3 + 1)}`;
    const count = daysIn(month);
    return b2`<div class="month">
                    <span>${format.month(month, "narrow").toUpperCase()}</span>
                    ${Array.from({ length: 31 }, (__, d3) => d3 < count ? square(`${month}-${two(d3 + 1)}`) : b2`<i class="off"></i>`)}
                </div>`;
  })}
        </div>`;
}
function distanceView(view, days, period, pick) {
  const name = (choice) => choice === "month" ? capital(view.format.month(view.today.slice(0, 7))) : view.text(`distance.${choice}`);
  return b2`<div class="look-pills">
            ${PERIODS.map(
    (choice) => b2`<button
                        class="look-pill ${choice === period ? "on" : ""}"
                        type="button"
                        aria-pressed=${choice === period}
                        @click=${() => pick(choice)}
                    >
                        ${name(choice)}
                    </button>`
  )}
        </div>
        ${period === "month" ? monthBars(view, days) : period === "months" ? yearBars(view, days) : yearSquares(view, days)}`;
}
var RADIUS = 43;
function recordsView(view, days, odometer) {
  const { format, text, scale } = view;
  const records = recordsOf(days);
  const degrees = (day2) => `${format.number(day2.temperature)} ${view.temperatureUnit}`;
  const warm = days.some((day2) => day2.temperature !== void 0);
  const day = (name, its, value) => [
    text(`record.${name}`),
    its && value(its),
    its && format.fullDate(its.date)
  ];
  const km = (its) => format.distance(its.km);
  const month = [
    text("record.top_month"),
    records.topMonth && format.distance(records.topMonth.km),
    records.topMonth && capital(format.month(records.topMonth.month, "year"))
  ];
  const streak = records.streak;
  const shown = [
    day("longest_day", records.longestDay, km),
    ...scale?.free ? [
      day("longest_free", records.longestFree, km),
      [
        text("record.streak"),
        streak && text(streak.days === 1 ? "record.day" : "record.days", { count: streak.days }),
        streak && format.span(streak.from, streak.to)
      ]
    ] : [month],
    ...warm ? [...scale?.free ? [] : [day("warmest", records.warmest, degrees)], day("coldest", records.coldest, degrees)] : []
  ];
  return b2`<div class="records ${shown.length > 2 ? "full" : ""}">
        ${odometer === void 0 ? A : aroundTheWorld(view, days, odometer)}
        <div class="tiles">
            ${shown.map(
    ([name, value, when]) => b2`<div class="tile middle">
                        <span class="name" title=${name}>${name}</span>
                        <span class="value" title=${value ?? A}>${value ?? "\u2013"}</span>
                        <span class="sub" title=${when ?? A}>${when ?? A}</span>
                    </div>`
  )}
        </div>
    </div>`;
}
function aroundTheWorld(view, days, odometer) {
  const { format, text } = view;
  const laps = odometer / EARTH_KM;
  const part = laps % 1;
  const angle = part * 2 * Math.PI - Math.PI / 2;
  const around = 2 * Math.PI * RADIUS;
  const perKm = fromKm(1, format.distanceUnit);
  const { target, left, at } = nextRound(odometer * perKm, days, perKm, view.now);
  const inUnit = (value) => `${format.number(value)} ${format.distanceUnit}`;
  const at100 = (side) => ((52 + RADIUS * side) / 104 * 100).toFixed(1);
  return b2`<div class="world">
        <div class="globe">
            <svg viewBox="0 0 104 104" aria-hidden="true">
                <circle class="track" cx="52" cy="52" r=${RADIUS}></circle>
                <circle
                    class="lap"
                    cx="52"
                    cy="52"
                    r=${RADIUS}
                    stroke-dasharray="${(around * part).toFixed(1)} ${around.toFixed(1)}"
                    transform="rotate(-90 52 52)"
                ></circle>
            </svg>
            <ha-icon icon="mdi:earth"></ha-icon>
            <span class="at" style="left:${at100(Math.cos(angle))}%;top:${at100(Math.sin(angle))}%"
                ><ha-icon icon="mdi:car-side"></ha-icon
            ></span>
        </div>
        <div class="laps">
            <b>${text("record.laps", { laps: format.number(laps, 2) })}</b>
            <span>${text("record.next", { distance: inUnit(target) })}</span>
            <div class="meter"><i style="width:${100 - left / 100}%"></i></div>
            <span
                >${at === void 0 ? text("record.left", { distance: inUnit(left) }) : text("record.left_until", { distance: inUnit(left), date: format.dayOf(at) })}</span
            >
        </div>
    </div>`;
}

// src/stellantis-trips-card.ts
var MINUTE_MS = 6e4;
var HOUR_MS = 60 * MINUTE_MS;
var DAY_MS5 = 24 * HOUR_MS;
var STATISTICS_YEARS = 15;
var READ_AGAIN_MS = 2 * MINUTE_MS;
var STATISTICS_READY_MS = MINUTE_MS;
var CONFIRM_MS = 4e3;
var SETTLE_MS = 800;
var TOUCH_SLACK_PX = 6;
var THUMB_PX = 16;
var SLID_MS = 1e3;
var POPUP_GAP_PX = 6;
var EDGE_PX2 = 8;
var TAB_ICONS = { trips: "mdi:map-marker-path", distance: "mdi:chart-bar", records: "mdi:trophy-outline" };
var DOORS = ["door_trunk", "door_driver", "door_passenger", "door_rear_left", "door_rear_right"];
var TELLING = ["sensor.mileage", "sensor.last_trip", "sensor.autonomy", "device_tracker.vehicle", "binary_sensor.engine"];
var WRITTEN_MS = 1e4;
var NOTHING_READ = {
  odometer: [],
  fuel: [],
  battery: [],
  range: [],
  fuelRange: [],
  tank: [],
  temperature: [],
  places: [],
  logged: []
};
var StellantisTripsCard = class extends i4 {
  constructor() {
    super();
    this.narrow = false;
    this.period = "month";
    /** The trips whose profile has been drawn, so that one slides shut with its content. */
    this.drawn = /* @__PURE__ */ new Set();
    this.data = { history: NOTHING_READ, trips: [], days: [] };
    this.had = {};
    this.readAt = 0;
    this.readFor = "";
    /** The statistics' own days, without today's trips. */
    this.statistics = [];
    this.reading = false;
    this.sliding = false;
    this.controlsOpen = false;
    this.confirming = false;
    this.tips = new Tips(this);
    this.resizes = new ResizeObserver(() => this.measure());
    this.dialogResizes = new ResizeObserver(() => this.placeControls());
    /** Opens a trip's profile, or closes it. A profile is drawn shut first, as a fold slides from what it holds. */
    this.toggleTrip = async (start) => {
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!still) {
        this.sliding = true;
        clearTimeout(this.slideTimer);
        this.slideTimer = setTimeout(this.slid, SLID_MS);
      }
      if (this.openTrip === start) {
        this.openTrip = void 0;
        return;
      }
      if (!this.drawn.has(start)) {
        this.drawn.add(start);
        this.requestUpdate();
        await this.updateComplete;
        void this.offsetHeight;
      }
      this.openTrip = start;
      await this.updateComplete;
      const row = this.renderRoot.querySelector('.trip[aria-expanded="true"]');
      const list = this.renderRoot.querySelector(".list");
      const fold = row?.nextElementSibling;
      if (row && list && fold) {
        const reveal = () => this.openTrip === start && revealIn(list, row, fold);
        fold.addEventListener("transitionend", reveal, { once: true });
        if (still) {
          reveal();
        }
      }
    };
    this.slid = () => {
      clearTimeout(this.slideTimer);
      this.sliding = false;
    };
    this.slideEnded = (event) => {
      if (event.target.classList.contains("fold")) {
        this.slid();
      }
    };
    this.hideService = () => {
      const popup = this.servicePopup?.popup;
      if (popup?.matches(":popover-open")) {
        popup.hidePopover();
      }
      window.removeEventListener("scroll", this.hideService, true);
    };
    this.enterService = (event) => {
      const button = event.currentTarget;
      button.popoverTargetElement = button.nextElementSibling;
      if (event.pointerType === "mouse" && !button.classList.contains("pinned")) {
        this.showService();
      }
    };
    this.leaveService = (event) => {
      if (event.pointerType === "mouse" && !event.currentTarget.classList.contains("pinned")) {
        this.hideService();
      }
    };
    /** Pins the popup, or closes a pinned one, in place of the browser's own toggle, which would close one opened by hover. */
    this.pinService = (event) => {
      event.preventDefault();
      if (event.currentTarget.classList.toggle("pinned")) {
        this.showService();
      } else {
        this.hideService();
      }
    };
    this.closingService = (event) => {
      if (event.newState === "closed") {
        this.servicePopup?.button.classList.remove("pinned");
        window.removeEventListener("scroll", this.hideService, true);
      }
    };
    // ---- The remote control ----
    this.openControls = async () => {
      this.tips.hide();
      this.controlsOpen = true;
      await this.updateComplete;
      const dialog = this.renderRoot.querySelector("dialog");
      if (dialog && !dialog.open) {
        dialog.showModal();
        this.placeControls();
        this.dialogResizes.observe(dialog);
        window.addEventListener("resize", this.placeControls);
        window.addEventListener("scroll", this.placeControls, true);
      }
    };
    this.placeControls = () => {
      const dialog = this.renderRoot.querySelector("dialog[open]");
      const card = this.renderRoot.querySelector("ha-card");
      if (dialog && card) {
        placeDialog(dialog, card);
      }
    };
    this.closeControls = () => this.renderRoot.querySelector("dialog")?.close();
    this.controlsClosed = () => {
      this.stopFollowing();
      this.controlsOpen = false;
      this.confirming = false;
      this.timeDraft = void 0;
      this.refusal = void 0;
    };
    this.usable = (entity) => !!entity && !["unavailable", void 0].includes(this.hass.states[entity]?.state);
    this.dragStart = (event) => {
      const slider = event.currentTarget;
      if (event.button || slider.querySelector("input").disabled) {
        return;
      }
      slider.setPointerCapture(event.pointerId);
      this.drag = { x: event.clientX, moving: event.pointerType !== "touch" };
      this.dragMove(event);
    };
    this.dragMove = (event) => {
      const { drag } = this;
      if (!drag || !drag.moving && Math.abs(event.clientX - drag.x) < TOUCH_SLACK_PX) {
        return;
      }
      drag.moving = true;
      clearTimeout(this.limitTimer);
      const input = event.currentTarget.querySelector("input");
      const [min, max, step] = [input.min, input.max, input.step].map(Number);
      const box = input.getBoundingClientRect();
      const share2 = Math.min(Math.max((event.clientX - box.left - THUMB_PX / 2) / (box.width - THUMB_PX), 0), 1);
      this.limitDraft = Math.min(min + Math.round(share2 * (max - min) / step) * step, max);
    };
    new ScrollFade(this, () => this.renderRoot.querySelectorAll(".look-scroll"));
  }
  static get styles() {
    return styles;
  }
  static getConfigElement() {
    return document.createElement("stellantis-trips-card-editor");
  }
  static getStubConfig() {
    return {};
  }
  setConfig(config) {
    const fail = (key) => {
      throw new Error(translate(browserLanguage(), `common.${key}`));
    };
    if (!config) {
      fail("invalid_configuration");
    }
    for (const key of ["device", "title", "icon", "service_entity"]) {
      if (config[key] != null && typeof config[key] !== "string") {
        fail(`invalid_${key}`);
      }
    }
    if (config.service_entity && !config.service_entity.startsWith("input_datetime.")) {
      fail("invalid_service_entity");
    }
    for (const key of ["icon_color", "show_picture"]) {
      if (config[key] != null && typeof config[key] !== "boolean") {
        fail(`invalid_${key}`);
      }
    }
    for (const key of ["line_days", "bar_days"]) {
      const days = config[key];
      if (days != null && !(Number.isInteger(days) && days >= 1 && days <= MOST_DAYS)) {
        fail(`invalid_${key}`);
      }
    }
    if (config.icon_mode != null && !ICON_MODES.includes(config.icon_mode)) {
      fail("invalid_icon_mode");
    }
    if (config.default_tab != null && !TABS.includes(config.default_tab)) {
      fail("invalid_default_tab");
    }
    const hidden = config.hide_controls;
    if (hidden != null && !(Array.isArray(hidden) && hidden.every((name) => CONTROLS.includes(name)))) {
      fail("invalid_hide_controls");
    }
    if (config.device !== this.config?.device) {
      this.forget();
    }
    this.config = config;
  }
  /** Another car's data isn't this one's. */
  forget() {
    this.data = { history: NOTHING_READ, trips: [], days: [] };
    this.scale = void 0;
    this.had = {};
    this.readAt = 0;
    this.statistics = [];
    this.daysOfHour = void 0;
    this.knownRange = void 0;
    this.sent = void 0;
    this.openTrip = void 0;
    this.drawn.clear();
  }
  getCardSize() {
    return Math.ceil(HEIGHT_PX / 50);
  }
  /** As high whatever it shows, and a section wide, as narrower its tiles' charts have no room. */
  getGridOptions() {
    return { columns: 12, min_columns: 12, max_columns: 12, rows: ROWS, min_rows: ROWS, max_rows: ROWS };
  }
  connectedCallback() {
    super.connectedCallback();
    this.requestUpdate();
    this.ticker = setInterval(() => {
      this.requestUpdate();
      this.readWhenStale();
    }, MINUTE_MS);
    void document.fonts?.ready.then(() => this.measure());
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this.ticker);
    clearTimeout(this.confirmTimer);
    clearTimeout(this.limitTimer);
    this.slid();
    this.confirming = false;
    this.resizes.disconnect();
    this.renderRoot.querySelector("dialog[open]")?.close();
    this.stopFollowing();
    this.hideService();
  }
  // ---- The car ----
  get device() {
    return this.config?.device || this.hass && carDevices(this.hass)[0];
  }
  get car() {
    const device = this.device;
    return this.hass && device ? carEntities(this.hass, device) : {};
  }
  /** Home Assistant hands the card every change in the house, and only the car's own matter to it. */
  shouldUpdate(changed) {
    const before = changed.get("hass");
    if (changed.size > 1 || !before || !this.hass) {
      return true;
    }
    const now = this.hass;
    if (before.entities !== now.entities || before.devices !== now.devices || before.locale !== now.locale) {
      return true;
    }
    const ids = [...Object.values(this.car), this.config?.service_entity];
    return before.themes !== now.themes || ids.some((id) => id && before.states[id] !== now.states[id]);
  }
  text(key, values = {}) {
    return Object.entries(values).reduce(
      (text, [name, value]) => text.replace(`{${name}}`, () => String(value)),
      translate(this.language, key)
    );
  }
  get language() {
    return this.hass?.locale?.language ?? this.hass?.language ?? browserLanguage();
  }
  // ---- Reading the history ----
  /** What the history was read for: once any of it changes there is something new to read. */
  telling() {
    const car = this.car;
    return [this.device, ...TELLING.map((key) => stateOf(this.hass, car, key)?.last_updated)].join(" ");
  }
  /** Whether something changed so lately that the history may lack it. */
  unwritten() {
    const car = this.car;
    return TELLING.some((key) => Date.now() - Date.parse(stateOf(this.hass, car, key)?.last_updated ?? "") < WRITTEN_MS);
  }
  /** Whether the range is a zero that hasn't lasted long enough to count. */
  doubtfulZero() {
    const state = stateOf(this.hass, this.car, "sensor.autonomy");
    return numberOf(state) === 0 && Date.now() - Date.parse(state.last_changed) < EMPTY_MS;
  }
  readWhenStale() {
    if (!this.hass?.callWS || !this.isConnected || this.reading || !this.device) {
      return;
    }
    const since = Date.now() - this.readAt;
    if (since >= HOUR_MS || since >= READ_AGAIN_MS && this.telling() !== this.readFor && !this.unwritten()) {
      void this.read();
    }
  }
  async read() {
    const hass = this.hass;
    const car = this.car;
    const device = this.device;
    const now = Date.now();
    this.reading = true;
    this.readAt = now;
    this.readFor = this.unwritten() || this.doubtfulZero() ? "" : this.telling();
    const interval = numberOf(stateOf(hass, car, "number.refresh_interval"));
    const hour = Math.floor((now - STATISTICS_READY_MS) / HOUR_MS);
    const [history, days, texts] = await Promise.allSettled([
      readHistory(hass, car, now - MOST_DAYS * DAY_MS5),
      hour === this.daysOfHour ? this.statistics : readDays(hass, car, now - STATISTICS_YEARS * 365 * DAY_MS5),
      this.statusTexts ?? (car["sensor.command_status"] ? readStatusTexts(hass) : void 0)
    ]);
    this.reading = false;
    if (texts.status === "fulfilled") {
      this.statusTexts = texts.value;
    }
    if (device !== this.device) {
      this.readWhenStale();
      return;
    }
    if (days.status === "fulfilled") {
      this.statistics = days.value;
      this.daysOfHour = hour;
    }
    if ([history, days].some(({ status }) => status === "rejected")) {
      this.readFor = "";
    }
    const read2 = history.status === "fulfilled" ? history.value : this.data.history;
    const trips = history.status === "fulfilled" ? cutTrips(read2, interval) : this.data.trips;
    this.data = { history: read2, trips, days: withToday(this.statistics, trips, now, hass.config?.time_zone) };
    this.scale = useScale(this.data.days, powertrainOf(hass, car));
    this.had = {
      trips: this.had.trips || history.status === "fulfilled",
      days: this.had.days || days.status === "fulfilled"
    };
  }
  // ---- Drawing ----
  willUpdate(changed) {
    if (changed.has("config") && this.config) {
      this.tab ?? (this.tab = this.config.default_tab ?? "trips");
    }
    if (!this.hass) {
      return;
    }
    const car = this.car;
    const autonomy = stateOf(this.hass, car, "sensor.autonomy");
    const left = numberOf(autonomy);
    if (left) {
      this.knownRange = toKm(left, autonomy.attributes.unit_of_measurement);
    }
    if (this.sent) {
      const pending = stateOf(this.hass, car, "binary_sensor.command_pending")?.state === "on";
      this.sent = stillSent(this.sent, pending, Date.now());
    }
  }
  updated() {
    if (!this.isConnected) {
      return;
    }
    const card = this.renderRoot.querySelector("ha-card");
    if (card) {
      this.resizes.observe(card, { box: "border-box" });
    }
    this.measure();
    this.readWhenStale();
  }
  measure() {
    const card = this.renderRoot.querySelector("ha-card");
    if (!card?.offsetWidth) {
      return;
    }
    this.narrow = card.offsetWidth < NARROW_PX;
    markBar(this, card.querySelector(".look-scroll"));
    const row = card.querySelector(".tab-row");
    if (row) {
      fitTabs(row);
    }
  }
  render() {
    const { hass, config } = this;
    if (!hass || !config) {
      return A;
    }
    const car = this.car;
    const classes = `look-dims ${this.narrow ? "narrow" : ""}`;
    if (!car["sensor.mileage"]) {
      const { icon, title } = this.heading();
      return b2`<ha-card class=${classes} style="height:${HEIGHT_PX}px">
                ${icon || title.trim() ? b2`<div class="look-header">${this.headingOf(icon, title)}</div>` : A}
                ${problem(config.device ? "missing" : "setup", this.text(config.device ? "common.missing" : "common.no_cars"))}
            </ha-card>`;
    }
    const now = Date.now();
    const powertrain = powertrainOf(hass, car);
    const view = this.viewOf(hass, car, powertrain, now);
    const energy = this.data.trips.some((trip) => kwhOf(trip, view.capacity) !== void 0);
    return b2`<ha-card
            class=${classes}
            style="height:${HEIGHT_PX}px"
            @pointerover=${this.tips.over}
            @pointerleave=${this.tips.hide}
            @click=${this.tips.over}
            @keydown=${this.tips.key}
            @focusout=${this.tips.hide}
        >
            ${this.header(hass, car, view, powertrain)} ${this.tiles(hass, car, view, fourthTile(car, powertrain, this.scale, energy))}
            ${this.tabRow(hass, car, view, now)}
            <div class="tab-body ${this.sliding ? "look-sliding" : ""}" role="tabpanel" @transitionend=${this.slideEnded}>
                ${this.tabBody(hass, car, view, now)}
            </div>
            <div class="look-tip" hidden></div>
            ${this.controls(hass, car, view)}
        </ha-card>`;
  }
  viewOf(hass, car, powertrain, now) {
    const unit = (key) => stateOf(hass, car, key)?.attributes.unit_of_measurement;
    const distance = unit("sensor.mileage") ?? "km";
    const volume = unit("sensor.fuel_consumption_total") ?? "L";
    return {
      text: (key, values) => this.text(key, values),
      format: new Format(hass, this.language, distance, volume),
      powertrain,
      scale: this.scale,
      capacity: numberOf(stateOf(hass, car, "sensor.battery_capacity")),
      temperatureUnit: unit("sensor.temperature") ?? "\xB0C",
      now,
      today: dateOf(now, hass.config?.time_zone),
      lineDays: this.config.line_days ?? LINE_DAYS,
      barDays: this.config.bar_days ?? MOST_DAYS,
      waiting: this.had.trips === void 0
    };
  }
  // ---- The header ----
  driving(hass, car) {
    const tellers = ["binary_sensor.engine", "binary_sensor.moving"];
    const on = tellers.find((key) => stateOf(hass, car, key)?.state === "on");
    const last = this.data.trips.at(-1);
    const interval = numberOf(stateOf(hass, car, "number.refresh_interval")) ?? 60;
    const fresh = last && this.readAt - last.end < Math.max(5, 3 * interval / 60) * MINUTE_MS;
    if (!on) {
      const tells = tellers.some((key) => stateOf(hass, car, key)?.state === "off");
      return !tells && fresh && Date.now() - last.end < 10 * MINUTE_MS ? { trip: last, since: last.start } : void 0;
    }
    return fresh ? { trip: last, since: last.start } : { since: changedAt(hass, car, on) };
  }
  /** The trips that have ended. */
  ended(hass, car) {
    const on = this.driving(hass, car)?.trip;
    return on ? this.data.trips.slice(0, -1) : this.data.trips;
  }
  /** The card's icon, by the car's state unless the user has one of their own, and its title. */
  heading(own = "mdi:car") {
    const config = this.config;
    const device = this.device ? this.hass?.devices?.[this.device] : void 0;
    return {
      icon: iconModeOf(config) === "auto" ? own : config.icon,
      title: config.title ?? device?.name_by_user ?? device?.name ?? ""
    };
  }
  headingOf(icon, title, active = false) {
    return b2`${icon ? b2`<span class="look-disc" style=${active ? "--look-state:var(--info-color, #039be5)" : ""}
                          ><ha-icon icon=${icon}></ha-icon
                      ></span>` : A} <span class="look-title" title=${title.trim()}>${title}</span>`;
  }
  header(hass, car, view, powertrain) {
    const config = this.config;
    const driving = this.driving(hass, car);
    const charging = powertrain !== "fuel" && stateOf(hass, car, "binary_sensor.battery_charging")?.state === "on";
    const { icon, title } = this.heading(driving ? "mdi:car-speed-limiter" : charging ? "mdi:ev-station" : void 0);
    const active = (!!driving || charging) && config.icon_color !== false;
    const picture = config.show_picture === false ? void 0 : stateOf(hass, car, "device_tracker.vehicle")?.attributes.entity_picture;
    const shown = picture && picture !== this.pictureFailed ? picture : void 0;
    const remote = controlsOf(car, config.hide_controls).length > 0;
    const image = shown ? b2`<span class="picture"
                  ><img
                      src=${shown}
                      alt=""
                      @load=${(event) => frameCar(event.currentTarget)}
                      @error=${() => this.pictureFailed = shown}
              /></span>` : A;
    return b2`<div class="top ${shown ? "pictured" : remote ? "remoted" : ""}">
            <div class="look-header">${this.headingOf(icon, title, active)}</div>
            <div class="look-sub" title=${this.whereText(hass, car, view)}>${this.where(hass, car, view)}</div>
            ${remote ? b2`<button
                          class="remote ${shown ? "" : "bare"}"
                          type="button"
                          title=${this.text("control.title")}
                          aria-label=${this.text("control.title")}
                          @click=${this.openControls}
                      >
                          ${image}<span class="mark"><ha-icon icon="mdi:remote"></ha-icon></span>
                      </button>` : image}
        </div>`;
  }
  /** What the line under the title says, its parts in the order they matter. */
  whereParts(hass, car, view) {
    const { format } = view;
    const driving = this.driving(hass, car);
    const temperature = numberOf(stateOf(hass, car, "sensor.temperature"));
    const degrees = temperature === void 0 ? [] : [{ text: `${format.number(temperature)} ${view.temperatureUnit}` }];
    if (driving) {
      const speed = numberOf(stateOf(hass, car, "sensor.speed"));
      const since2 = driving.since;
      return [
        {
          text: since2 === void 0 ? this.text("state.driving") : this.text("state.driving_since", { time: format.clock(since2) }),
          lit: true
        },
        ...speed ? [{ text: format.speed(toKmh(speed, stateOf(hass, car, "sensor.speed")?.attributes.unit_of_measurement)) }] : degrees
      ];
    }
    const open = DOORS.find((door) => stateOf(hass, car, `binary_sensor.${door}`)?.state === "on");
    const lock = stateOf(hass, car, "binary_sensor.doors")?.state;
    const doors = open ? [{ icon: open === "door_trunk" ? "mdi:car-back" : "mdi:car-door", text: this.text(`state.${open}`), warns: true }] : [];
    const locked = lock === "off" ? [{ icon: "mdi:lock-outline", text: this.text("state.locked") }] : lock === "on" ? [{ icon: "mdi:lock-open-variant-outline", text: this.text("state.unlocked"), warns: true }] : [];
    if (stateOf(hass, car, "binary_sensor.battery_charging")?.state === "on") {
      const end = Date.parse(stateOf(hass, car, "sensor.battery_charging_end")?.state ?? "");
      const text = Number.isNaN(end) ? this.text("state.charging") : this.text("state.charging_until", { time: format.clock(end) });
      return [...doors, ...open ? locked : [], { icon: "mdi:lightning-bolt", text, lit: true }, ...open ? [] : locked];
    }
    const tracker = stateOf(hass, car, "device_tracker.vehicle");
    const place = tracker && !["unavailable", "unknown"].includes(tracker.state) ? placeName(view, tracker.state) : void 0;
    const since = this.data.trips.at(-1)?.end ?? changedAt(hass, car, "device_tracker.vehicle");
    const when = since === void 0 ? void 0 : format.dateAt(since) === format.dateAt(view.now) ? this.text("state.since", { time: format.clock(since) }) : this.text("state.since_day", { date: format.dayOf(since) });
    if (open) {
      return [...doors, ...locked, ...place ? [{ text: place }] : []];
    }
    const here = [place, place && when].filter(Boolean).join(", ");
    return [...here ? [{ text: here }] : [], ...degrees, ...locked];
  }
  whereText(hass, car, view) {
    return this.whereParts(hass, car, view).map(({ text }) => text).join(" \xB7 ");
  }
  where(hass, car, view) {
    return this.whereParts(hass, car, view).map(
      ({ icon, text, warns, lit }, i7) => b2`${i7 ? " \xB7 " : ""}<span class="${warns ? "warns" : ""} ${lit ? "lit" : ""}"
                        >${icon ? b2`<ha-icon icon=${icon}></ha-icon> ` : A}${text}</span
                    >`
    );
  }
  // ---- The tiles and the tabs ----
  tiles(hass, car, view, fourth2) {
    const value = (key) => numberOf(stateOf(hass, car, key));
    const km = (key) => {
      const its = value(key);
      return its === void 0 ? void 0 : toKm(its, stateOf(hass, car, key)?.attributes.unit_of_measurement);
    };
    const range = this.doubtfulZero() ? this.knownRange ?? this.data.history.range.at(-1)?.value : km("sensor.autonomy");
    const told = value("sensor.battery");
    const battery = levelBy(told, range);
    return tilesView(
      view,
      this.data,
      {
        odometer: km("sensor.mileage"),
        range,
        fuelRange: km("sensor.fuel_autonomy"),
        tank: value("sensor.fuel"),
        battery,
        // The energy left goes by the same reading as the level, so it is no better when that one is wrong.
        left: battery === told ? value("sensor.battery_residual") : void 0,
        entity: (key) => car[key]
      },
      fourth2,
      (entityId) => this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }))
    );
  }
  tabRow(hass, car, view, now) {
    const service = serviceOf(hass, car, this.config.service_entity, now);
    return b2`<div class="tab-row">
            <div class="tabs" role="tablist">
                ${TABS.map(
      (tab) => b2`<button
                            type="button"
                            role="tab"
                            aria-selected=${tab === this.tab}
                            aria-label=${this.text(`tabs.${tab}`)}
                            class=${tab === this.tab ? "on" : ""}
                            @click=${() => this.tab = tab}
                        >
                            <ha-icon icon=${TAB_ICONS[tab]}></ha-icon
                            ><span class="tab-name" data-name=${this.text(`tabs.${tab}`)}>${this.text(`tabs.${tab}`)}</span>
                        </button>`
    )}
            </div>
            ${service || this.serviceHelper ? this.servicePill(service, view) : A}
        </div>`;
  }
  tabBody(hass, car, view, now) {
    if (this.had[this.tab === "trips" ? "trips" : "days"] === false) {
      return problem("unavailable", this.text("common.failed"));
    }
    if (this.tab === "trips") {
      const driving = this.driving(hass, car);
      return tripsView(
        { ...view, now },
        {
          loaded: this.had.trips === true,
          trips: this.ended(hass, car),
          driving: driving && { since: driving.since, km: driving.trip?.km },
          open: this.openTrip,
          drawn: this.drawn,
          toggle: this.toggleTrip
        }
      );
    }
    if (this.tab === "distance") {
      return this.had.days ? distanceView(view, this.data.days, this.period, (period) => this.period = period) : A;
    }
    const mileage = stateOf(hass, car, "sensor.mileage");
    const odometer = numberOf(mileage);
    return recordsView(
      view,
      this.data.days,
      odometer === void 0 ? void 0 : toKm(odometer, mileage?.attributes.unit_of_measurement)
    );
  }
  // ---- The service ----
  /** The helper for the booked day, when it is one that holds a date. */
  get serviceHelper() {
    const id = this.config?.service_entity;
    return id && this.hass?.states[id]?.attributes.has_date === true ? id : void 0;
  }
  serviceTexts(service, view) {
    const { format } = view;
    if (!service) {
      return { lines: [this.text("service.unknown")] };
    }
    const { kind, days, due, km, booked } = service;
    const lines = [];
    if (days !== void 0 && days < 0) {
      lines.push(this.text("service.was_due", { date: this.dueText(view, due) }));
      if (km !== void 0 && km < 0) {
        lines.push(this.text("service.driven_since", { distance: format.distance(-km) }));
      }
    } else if (km !== void 0 && km < 0) {
      lines.push(this.text("service.over", { distance: format.distance(-km) }));
    } else if (due !== void 0 && km !== void 0) {
      lines.push(this.text("service.due_both", { date: this.dueText(view, due), distance: format.distance(km) }));
    } else if (due !== void 0) {
      lines.push(this.text("service.due_date", { date: this.dueText(view, due) }));
    } else if (km !== void 0) {
      lines.push(this.text("service.due_distance", { distance: format.distance(km) }));
    }
    const pill = kind === "booked" ? booked === view.today ? this.text("service.pill_today") : format.weekday(booked) : kind === "late" ? days !== void 0 && days < 0 ? this.text(days === -1 ? "service.pill_late_day" : "service.pill_late", { days: -days }) : this.text("service.pill_over") : kind === "soon" ? days !== void 0 && days <= 30 ? this.text(days === 0 ? "service.pill_today" : days === 1 ? "service.pill_soon_day" : "service.pill_soon", {
      days
    }) : this.text("service.pill_soon_distance", { distance: format.distance(km) }) : void 0;
    return { pill, lines };
  }
  /** The year only when it isn't this one. */
  dueText(view, date) {
    return date.slice(0, 4) === view.today.slice(0, 4) ? view.format.day(date) : view.format.fullDate(date);
  }
  servicePill(service, view) {
    const { pill, lines } = this.serviceTexts(service, view);
    const helper = this.serviceHelper;
    const booked = service?.booked;
    return b2`<button
                class="service ${service?.kind ?? "calm"}"
                type="button"
                aria-label=${[this.text("service.title"), pill].filter(Boolean).join(", ")}
                @pointerenter=${this.enterService}
                @pointerleave=${this.leaveService}
                @click=${this.pinService}
            >
                <ha-icon icon="mdi:car-wrench"></ha-icon>${pill ? b2`<span class="service-text">${pill}</span>` : A}
            </button>
            <div class="popup" popover="auto" @beforetoggle=${this.closingService} @click=${(event) => event.stopPropagation()}>
                <b><ha-icon icon="mdi:car-wrench"></ha-icon>${this.text("service.title")}</b>
                ${lines.map((line) => b2`<div>${line}</div>`)}
                ${helper ? b2`<label class="field"
                                  ><span>${this.text("service.booked")}</span
                                  ><input
                                      type="date"
                                      class=${this.hass?.themes?.darkMode ? "dark" : ""}
                                      min=${view.today}
                                      .value=${booked ?? ""}
                              /></label>
                              <div class="actions">
                                  ${booked ? b2`<button class="plain" type="button" @click=${() => this.book(NO_DATE)}>
                                                ${this.text("service.remove")}
                                            </button>` : A}
                                  <button class="filled" type="button" @click=${() => this.book()}>${this.text("common.save")}</button>
                              </div>` : A}
            </div>`;
  }
  book(date = this.renderRoot.querySelector(".popup input")?.value) {
    if (date && this.serviceHelper) {
      void this.hass.callService("input_datetime", "set_datetime", { date }, { entity_id: this.serviceHelper });
      this.hideService();
    }
  }
  get servicePopup() {
    const button = this.renderRoot.querySelector(".service");
    return button ? { button, popup: button.nextElementSibling } : void 0;
  }
  showService() {
    const found2 = this.servicePopup;
    if (!found2) {
      return;
    }
    const { button, popup } = found2;
    if (!popup.matches(":popover-open")) {
      popup.showPopover?.();
    }
    const at = button.getBoundingClientRect();
    const left = Math.min(at.right, window.innerWidth - EDGE_PX2) - popup.offsetWidth;
    const under = at.bottom + POPUP_GAP_PX;
    popup.style.left = `${Math.max(left, EDGE_PX2)}px`;
    popup.style.top = `${under + popup.offsetHeight <= window.innerHeight - EDGE_PX2 ? under : Math.max(at.top - POPUP_GAP_PX - popup.offsetHeight, EDGE_PX2)}px`;
    window.addEventListener("scroll", this.hideService, true);
  }
  stopFollowing() {
    this.dialogResizes.disconnect();
    window.removeEventListener("resize", this.placeControls);
    window.removeEventListener("scroll", this.placeControls, true);
  }
  controls(hass, car, view) {
    if (!this.controlsOpen) {
      return A;
    }
    const shown = controlsOf(car, this.config.hide_controls);
    const status = commandStatus(hass, car, this.statusTexts, this.sent);
    const busy = this.sending !== void 0 || status?.kind === "sent";
    const buttons = commandButtons(hass, car, shown);
    const settings = [
      shown.includes("car_limit") ? this.carLimit(hass, car, busy) : A,
      shown.includes("limit") ? this.chargeLimit(hass, car, view, busy) : A,
      shown.includes("schedule") ? this.schedule(hass, car, busy) : A
    ].filter((part) => part !== A);
    return b2`<dialog
            class="look-dialog"
            aria-label=${this.text("control.title")}
            @close=${this.controlsClosed}
            @pointerdown=${closeBeside}
            @click=${closeBeside}
        >
            <div class="control">
                <div class="look-header">
                    <span class="look-disc"><ha-icon icon="mdi:remote"></ha-icon></span>
                    <span class="look-title">${this.text("control.title")}</span>
                    <button class="close" type="button" aria-label=${this.text("common.close")} @click=${this.closeControls}>
                        <ha-icon icon="mdi:close"></ha-icon>
                    </button>
                </div>
                ${buttons.length ? b2`<div class="commands">${buttons.map((button) => this.command(button, busy))}</div>` : A}
                ${this.status(view, status)} ${settings.length ? b2`<div class="settings">${settings}</div>` : A}
            </div>
        </dialog>`;
  }
  command(button, busy) {
    const asks = button.name === "unlock" && this.confirming;
    const text = asks ? this.text("command.confirm") : this.text(`command.${button.name}`);
    return b2`<button
            class="command ${button.active ? "active" : ""} ${asks ? "asks" : ""}"
            type="button"
            title=${this.text(`command.${button.name}_name`)}
            aria-label=${asks ? `${this.text("command.unlock_name")}, ${text}` : this.text(`command.${button.name}_name`)}
            ?disabled=${busy || !button.usable}
            @click=${() => this.press(button)}
        >
            <ha-icon icon=${button.icon}></ha-icon><span>${text}</span>
        </button>`;
  }
  press(button) {
    clearTimeout(this.confirmTimer);
    if (button.name === "unlock" && !this.confirming) {
      this.confirming = true;
      this.confirmTimer = setTimeout(() => this.confirming = false, CONFIRM_MS);
      return;
    }
    this.confirming = false;
    void this.send(button.name, button.entity.split(".")[0], button.service, button.entity);
  }
  async send(name, domain, service, entity, data = {}) {
    this.sending = name;
    this.sent = { name, before: stateOf(this.hass, this.car, "sensor.command_status")?.last_updated, at: Date.now() };
    this.refusal = void 0;
    try {
      await this.hass.callService(domain, service, data, { entity_id: entity }, false);
    } catch (error) {
      const text = error?.message;
      this.refusal = { name, text: typeof text === "string" ? text : "", at: Date.now() };
      this.sent = void 0;
    } finally {
      this.sending = void 0;
    }
  }
  /** How the last command went, on a line that is always there, so nothing moves when one is sent. */
  status(view, status) {
    const { format } = view;
    const line = (kind, icon, text2, at) => b2`<div class="status ${kind}" role="status">
                <ha-icon icon=${icon}></ha-icon><span title=${text2}>${text2}</span>${at === void 0 ? A : b2`<span class="when"
                              >${format.dateAt(at) === format.dateAt(view.now) ? format.clock(at) : format.dayOf(at)}</span
                          >`}
            </div>`;
    const named = (name2) => this.text(`command.${name2}_name`);
    if (this.sending !== void 0) {
      return line("sent", "mdi:sync", this.text("control.sent", { name: named(this.sending) }));
    }
    if (this.refusal) {
      const { name: name2, text: text2, at } = this.refusal;
      return line("failed", "mdi:alert-circle-outline", text2 || this.text("control.refused", { name: named(name2) }), at);
    }
    if (!status) {
      return line("told", "mdi:information-outline", this.text("control.none"));
    }
    const name = status.name ? named(status.name) : status.ownName;
    const icons = { sent: "mdi:sync", done: "mdi:check-circle-outline", told: "mdi:information-outline" };
    const text = status.kind === "failed" || status.kind === "told" ? `${name}, ${status.text.charAt(0).toLowerCase()}${status.text.slice(1)}` : this.text(name ? `control.${status.kind}` : "control.sent_unnamed", { name });
    return line(status.kind === "silent" ? "failed" : status.kind, icons[status.kind] ?? "mdi:alert-circle-outline", text, status.at);
  }
  /** The car's own limit of 80 %. Neither choice is lit on a car that doesn't tell which one it has. */
  carLimit(hass, car, busy) {
    const on = stateOf(hass, car, "binary_sensor.battery_charging_limit")?.state;
    const choice = (key, name, text, chosen) => {
      const entity = car[key];
      return entity ? b2`<button
                      class="look-pill ${chosen ? "on" : ""}"
                      type="button"
                      aria-pressed=${chosen}
                      ?disabled=${busy || !this.usable(entity)}
                      @click=${() => this.send(name, "button", "press", entity)}
                  >
                      ${text}
                  </button>` : A;
    };
    return b2`<div class="setting">
            <span class="setting-name">${this.text("control.car_limit")}</span>
            <div class="look-pills">
                ${choice("button.charge_limit_on", "car_limit", "80 %", on === "on")}
                ${choice("button.charge_limit_off", "car_limit_off", this.text("control.full"), on === "off")}
            </div>
        </div>`;
  }
  /** A switch of the integration's, beside the setting it puts in use. */
  toggle(hass, entity, label, name, busy) {
    if (!entity) {
      return A;
    }
    const on = hass.states[entity]?.state === "on";
    return b2`<button
            class="toggle ${on ? "on" : ""}"
            type="button"
            role="switch"
            aria-checked=${on}
            aria-label=${label}
            ?disabled=${busy || !this.usable(entity)}
            @click=${() => this.send(name, "switch", on ? "turn_off" : "turn_on", entity)}
        ></button>`;
  }
  /** The limit the integration itself stops the charging at. */
  chargeLimit(hass, car, view, busy) {
    const entity = car["number.battery_charging_limit"];
    const its = hass.states[entity];
    const bound = (key, otherwise) => Number(its?.attributes[key] ?? otherwise);
    const [min, max] = [bound("min", 15), bound("max", 95)];
    const value = this.limitDraft ?? numberOf(its);
    const label = this.text("control.limit");
    const settle = () => {
      clearTimeout(this.limitTimer);
      this.limitTimer = setTimeout(async () => {
        await this.send("limit", "number", "set_value", entity, { value: this.limitDraft });
        this.limitDraft = void 0;
      }, SETTLE_MS);
    };
    return b2`<div class="setting">
            <span class="setting-name">${label}</span>
            <div
                class="slider"
                @pointerdown=${this.dragStart}
                @pointermove=${this.dragMove}
                @pointerup=${() => this.dragEnd(settle)}
                @pointercancel=${() => this.dragEnd()}
            >
                <input
                    type="range"
                    aria-label=${label}
                    min=${min}
                    max=${max}
                    step=${bound("step", 1)}
                    .value=${String(value ?? min)}
                    style="--part:${((value ?? min) - min) / (max - min) * 100}%"
                    ?disabled=${busy || !this.usable(entity)}
                    @input=${(event) => {
      clearTimeout(this.limitTimer);
      this.limitDraft = Number(event.target.value);
    }}
                    @change=${settle}
                />
            </div>
            <span class="setting-value">${value === void 0 ? "\u2013" : `${view.format.number(value)} %`}</span>
            ${this.toggle(hass, car["switch.battery_charging_limit"], label, "limit", busy)}
        </div>`;
  }
  /** A drag that ends is sent, and one the browser takes for its own is forgotten. */
  dragEnd(settle) {
    const moved = this.drag?.moving;
    this.drag = void 0;
    if (moved && settle) {
      settle();
    } else if (moved) {
      this.limitDraft = void 0;
    }
  }
  /** The time the charging starts at. A time field changes with every digit, and each change would be a command to the car. */
  schedule(hass, car, busy) {
    const entity = car["time.battery_charging_start"];
    const its = /^\d\d:\d\d/.exec(hass.states[entity]?.state ?? "")?.[0];
    const label = this.text("control.schedule");
    const changed = this.timeDraft && this.timeDraft !== its;
    return b2`<div class="setting">
            <span class="setting-name">${label}</span>
            ${changed ? b2`<button
                          class="filled"
                          type="button"
                          ?disabled=${busy}
                          @click=${async () => {
      await this.send("schedule", "time", "set_value", entity, { time: `${this.timeDraft}:00` });
      this.timeDraft = void 0;
    }}
                      >
                          ${this.text("common.save")}
                      </button>` : A}
            <input
                type="time"
                class=${hass.themes?.darkMode ? "dark" : ""}
                aria-label=${label}
                .value=${this.timeDraft ?? its ?? ""}
                ?disabled=${busy || !this.usable(entity)}
                @input=${(event) => this.timeDraft = event.target.value}
            />
            ${this.toggle(hass, car["switch.battery_charging_schedule"], label, "schedule", busy)}
        </div>`;
  }
};
__decorateClass([
  n4({ attribute: false })
], StellantisTripsCard.prototype, "hass", 2);
__decorateClass([
  r5()
], StellantisTripsCard.prototype, "config", 2);
__decorateClass([
  r5()
], StellantisTripsCard.prototype, "narrow", 2);
__decorateClass([
  r5()
], StellantisTripsCard.prototype, "tab", 2);
__decorateClass([
  r5()
], StellantisTripsCard.prototype, "period", 2);
__decorateClass([
  r5()
], StellantisTripsCard.prototype, "openTrip", 2);
__decorateClass([
  r5()
], StellantisTripsCard.prototype, "data", 2);
__decorateClass([
  r5()
], StellantisTripsCard.prototype, "scale", 2);
__decorateClass([
  r5()
], StellantisTripsCard.prototype, "had", 2);
__decorateClass([
  r5()
], StellantisTripsCard.prototype, "statusTexts", 2);
__decorateClass([
  r5()
], StellantisTripsCard.prototype, "sliding", 2);
__decorateClass([
  r5()
], StellantisTripsCard.prototype, "controlsOpen", 2);
__decorateClass([
  r5()
], StellantisTripsCard.prototype, "sending", 2);
__decorateClass([
  r5()
], StellantisTripsCard.prototype, "refusal", 2);
__decorateClass([
  r5()
], StellantisTripsCard.prototype, "confirming", 2);
__decorateClass([
  r5()
], StellantisTripsCard.prototype, "limitDraft", 2);
__decorateClass([
  r5()
], StellantisTripsCard.prototype, "timeDraft", 2);
__decorateClass([
  r5()
], StellantisTripsCard.prototype, "pictureFailed", 2);
StellantisTripsCard = __decorateClass([
  t3("stellantis-trips-card")
], StellantisTripsCard);
var toKmh = (value, unit) => unit === "mph" ? toKm(value, "mi") : value;

// src/stellantis-cards.ts
console.info(
  `%c  STELLANTIS-CARDS 
%c  ${CARD_VERSION}    `,
  "color: orange; font-weight: bold; background: black",
  "color: white; font-weight: bold; background: dimgray"
);
var registry = window;
registry.customCards = registry.customCards ?? [];
registry.customCards.push({
  type: "stellantis-trips-card",
  name: translate(browserLanguage(), "common.name"),
  description: translate(browserLanguage(), "common.description"),
  documentationURL: "https://github.com/jesmak/stellantis-cards",
  preview: true
});
