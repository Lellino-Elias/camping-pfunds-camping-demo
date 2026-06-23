import type { CampsiteConfig } from "../types";

const IMG = "/campsites/camping-pfunds";

const campingPfunds: CampsiteConfig = {
  name: "Camping Via Claudiasee",
  shortName: "Via Claudiasee",
  slug: "camping-pfunds",
  ort: "Pfunds",
  region: "Tiroler Oberland",
  brandKind: "Camping",
  see: "Via Claudiasee",
  regionLong: "Tiroler Oberland · Dreiländereck · Tirol",

  heroVariant: "center",

  claim: "Dein eigener Badesee im Dreiländereck Tirols",
  claimEmphasis: "eigener Badesee",
  emailDetail: "die abendliche Lichtershow am eigenen Badesee",
  intro:
    "Mitten im Tiroler Oberland, wo Österreich, die Schweiz und Italien zusammentreffen, liegt dein Stellplatz direkt am campingeigenen Via Claudiasee — Berge ringsum, der Inn nebenan und das ganze Jahr geöffnet.",

  statement: {
    text: "Der Badesee gehört zum Platz — vom Vorzelt gehst du einfach hinüber und springst hinein.",
    emphasis: "gehört zum Platz",
  },

  pillars: [
    { title: "Eigener Badesee", text: "Der campingeigene Via Claudiasee liegt mitten im Areal — mit Steg, Liegewiese und Lichtershow am Abend.", image: { src: `${IMG}/badesee-steg.webp`, alt: "Holzsteg am campingeigenen Via Claudiasee mit Bergpanorama" } },
    { title: "Plätze in den Bergen", text: "Ebene Stellplätze mit Strom, Wasser und Kanal — viele mit Bäumen und freiem Blick auf die Tiroler Berge.", image: { src: `${IMG}/stellplatz-baeume.webp`, alt: "Stellplatz mit Wohnwagen und Bergblick am Camping Via Claudiasee" } },
    { title: "Familiär geführt", text: "Familie Oberhofer führt den Platz persönlich — Anmeldung am Holzkiosk, 24-h-Check-In das ganze Jahr.", image: { src: `${IMG}/rezeption.webp`, alt: "Urige Holz-Rezeption des Camping Via Claudiasee" } },
  ],

  usps: ["Eigener Badesee am Platz", "Stellplätze mit Strom", "Ganzjährig geöffnet", "Hunde willkommen", "Brötchenservice", "Gratis WLAN"],

  trust: {
    heading: "Drei Länder, ein See, dein Platz",
    headingEmphasis: "ein See",
    intro: "Eigener Badesee, Berge in alle Richtungen und die Grenzen zu Italien und der Schweiz gleich nebenan: Der Via Claudiasee ist Sommerbad und Winterbasis in einem — und das ganze Jahr für dich offen.",
  },

  awards: [],

  hero: {
    aerial: { src: `${IMG}/hero-see-tal.webp`, alt: "Blick über den türkisen Via Claudiasee und den Campingplatz im Tiroler Bergtal" },
  },

  breather: {
    image: { src: `${IMG}/breather-luftbild-see.webp`, alt: "Luftbild des Via Claudiasee mit Zeltwiese und Bergen" },
    line: "Jeden Abend ab 21 Uhr taucht eine Lichtershow den See in Farbe.",
  },

  camping: {
    heading: "Dein Zuhause am Via Claudiasee",
    intro: "Vom Stellplatz zum Seeufer sind es nur ein paar Schritte — dazwischen alles, was du für einen entspannten Campingtag in Tirol brauchst.",
    features: [
      { title: "Stellplätze mit Bergblick", text: "Geräumige Plätze mit Strom-, Wasser- und Kanalanschluss, eingerahmt von Wald und Tiroler Bergpanorama.", image: { src: `${IMG}/stellplatz-bergblick.webp`, alt: "Wohnmobil-Stellplatz mit Bergblick am Camping Via Claudiasee" } },
      { title: "Abgetrennter Wohnmobilpark", text: "Ein eigener Bereich vor dem Gelände für Wohnmobile bis 20 Meter Länge — bequem an- und abreisen.", image: { src: `${IMG}/wohnmobilpark.webp`, alt: "Abgetrennter Wohnmobilpark vor dem Camping Via Claudiasee" } },
      { title: "Zeltplatz für Radler", text: "Eine eigene Zone nur für Zelte mit Fahrrad oder Motorrad, direkt am Fernradweg Via Claudia Augusta.", image: { src: `${IMG}/zeltplatz.webp`, alt: "Zeltplatz mit Fahrrädern am Camping Via Claudiasee" } },
      { title: "Minimarkt & Campingstüberl", text: "Grundnahrungsmittel, Snacks, Kaffee und täglich frische Brötchen vom Bäcker — alles direkt am Platz.", image: { src: `${IMG}/minimarkt-stueberl.webp`, alt: "Campingstüberl und Minimarkt am Camping Via Claudiasee" } },
      { title: "Spielplatz & Streichelzoo", text: "Großer Kinderspielplatz mit Schaukeln und Rutsche, dazu Tiere im Streichelzoo im Frühjahr und Herbst.", image: { src: `${IMG}/spielplatz.webp`, alt: "Kinder entdecken den Erlebnisweg beim Camping Via Claudiasee" } },
      { title: "Baden im Via Claudiasee", text: "Großzügige Liegeflächen, ein Holzsteg und klares Wasser — der Badesee gehört ganz den Campinggästen.", image: { src: `${IMG}/baden-sup.webp`, alt: "Badegäste mit SUP-Board auf dem Via Claudiasee" } },
    ],
  },

  aktivitaeten: {
    heading: "Tiroler Oberland vor dem Vorzelt",
    intro: "Wandern, Biken, Bouldern, Rafting im Inn oder ein Tag auf der Alm — rund um den Platz wartet die ganze Vielfalt der Dreiländerregion.",
    items: [
      { title: "Wandern", text: "Vom Pfundser Tschey bis in die Radurschlklamm führen Wege für jede Kondition direkt aus dem Tal.", image: { src: `${IMG}/aktiv-wandern.webp`, alt: "Wanderer auf einer Brücke in der Radurschlklamm bei Pfunds" } },
      { title: "Mountainbiken", text: "Trails und Touren für Genuss- und Downhill-Fahrer starten rund um Pfunds im Tiroler Oberland.", image: { src: `${IMG}/aktiv-biken.webp`, alt: "Mountainbiker auf einem Trail im Tiroler Oberland" } },
      { title: "Almen & Bergnatur", text: "Klare Bäche, Almhütten und Alpenrosen — die Bergwelt rund um den Platz lädt zum Durchatmen ein.", image: { src: `${IMG}/aktiv-alm.webp`, alt: "Almhütte und Gebirgsbach im Platzertal im Tiroler Oberland" } },
    ],
  },

  anreise: {
    heading: "Anreise ins Dreiländereck",
    modes: [
      { title: "Mit dem Auto", text: "Über die Inntalautobahn A12 bis zur Abfahrt Richtung Reschenpass, dann via Prutz und Ried nach Pfunds — der Platz liegt an der Reschenstraße rund 2 km außerhalb des Orts. Vignettenpflicht in Österreich beachten." },
      { title: "Mit Bahn & Bus", text: "Mit der Bahn bis Landeck-Zams, weiter mit dem Postbus Richtung Reschenpass — eine Bushaltestelle liegt direkt am Campingplatz." },
    ],
  },

  galerie: {
    heading: "Sommer am Via Claudiasee",
    headingEmphasis: "Via Claudiasee",
    intro: "Türkises Seewasser, Berge ringsum und lange Sommerabende am Wasser — ein paar Eindrücke direkt vom Platz.",
    tag: "Ganzjährig geöffnet",
    moreCount: 30,
    images: [
      { src: `${IMG}/galerie-seeblick.webp`, alt: "Blick vom Hang auf den Via Claudiasee mit Steg und Campinggelände im Tiroler Bergtal" },
      { src: `${IMG}/galerie-see-wasserfall.webp`, alt: "Via Claudiasee mit Wasserfall und Ruhebank am Ufer" },
      { src: `${IMG}/galerie-stellplaetze.webp`, alt: "Stellplätze mit Wohnwagen unter Bäumen am Camping Via Claudiasee" },
      { src: `${IMG}/galerie-dauercamper.webp`, alt: "Dauercamper-Stellplätze unter Bäumen am Camping Via Claudiasee" },
    ],
  },

  booking: {
    heading: "Sichere dir deinen Platz am See",
    headingEmphasis: "am See",
    intro: "Wähle Zeitraum und Stellplatz — Familie Oberhofer bestätigt deine Anfrage persönlich und schriftlich.",
    pricesArePlaceholder: false,
    priceNote: "Stellplatz: Pauschalpreis 2 Personen inkl. Orts- & Umwelttaxe, exkl. Strom (ab Nebensaison, Hochsaison bis € 43) · Wohnmobilpark: bis 18 Std, personenunabhängig · Hundegebühr € 3 pro Tag.",
    highlight: { title: "Direkt am Badesee", text: "Vom Stellplatz sind es nur ein paar Schritte zum campingeigenen Via Claudiasee." },
    categories: [
      { id: "stellplatz", label: "Stellplatz", perNight: 27, perExtraGuest: 7 },
      { id: "wohnmobilpark", label: "Wohnmobilpark", perNight: 15 },
    ],
  },

  kontakt: {
    tel: "+43 664 40 127 40",
    telHref: "tel:+436644012740",
    mail: "info@camping-pfunds.at",
    adresse: "Rauth 714 · 6542 Pfunds · Tirol",
    coords: { lat: 46.95405, lng: 10.51267 },
  },

  languages: ["DE", "EN"],

  nav: [
    { label: "Camping", href: "#camping", children: [
      { label: "Stellplätze", href: "#camping" },
      { label: "Baden", href: "#camping" },
    ]},
    { label: "Aktiv", href: "#aktivitaeten" },
    { label: "Galerie", href: "#galerie" },
    { label: "Preise & Lage", href: "#booking", children: [
      { label: "Preise", href: "#booking" },
      { label: "Anreise", href: "#anreise" },
    ]},
  ],
};

export default campingPfunds;
