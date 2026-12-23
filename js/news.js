// STRUBER PaintTech – News
// Neuer Eintrag = neuen Block ganz oben einfügen, Bild in img/news/ ablegen, hochladen.
// Die Startseite zeigt automatisch die 4 neuesten Einträge (nach Datum sortiert).
//
// Felder:
//   datum      "JJJJ-MM-TT" (Veröffentlichung)
//   typ        "artikel"   -> Link führt auf eine eigene Seite in news/ (öffnet im selben Tab)
//              "instagram" -> Link führt zum Instagram-Post (öffnet im neuen Tab, Insta-Icon)
//              "extern"    -> Link auf eine andere Seite (neuer Tab)
//   kategorie  kurze Zeile neben dem Datum, z. B. "Messe", "Produkt", "Presse"
//   titel      Headline der Karte
//   text       Teaser, 1–2 Sätze
//   bild       Pfad zum Bild (querformat, ca. 1200 × 750 px, WebP/JPG), selbst gespeichert – keine Insta-Bild-URLs
//   bildAlt    Bildbeschreibung (Barrierefreiheit)
//   link       Ziel der Karte
//
// Beispiel Instagram-Eintrag (zum Kopieren):
//   { datum: "2026-12-05", typ: "instagram", kategorie: "Instagram",
//     titel: "Kurze Headline", text: "Ein Satz dazu.",
//     bild: "img/news/2026-12-instagram.jpg", bildAlt: "Beschreibung",
//     link: "https://www.instagram.com/p/XXXXXXXX/" },

const NEWS = [
  {
    datum: "2026-12-23",
    typ: "artikel",
    kategorie: "Gruß",
    titel: "Frohe Weihnachten und ein gutes Jahr 2027.",
    text: "STRUBER PaintTech wünscht frohe Weihnachten und freut sich mit Zuversicht auf das Jahr 2027.",
    bild: "img/news/2026-12-weihnachten.webp",
    bildAlt: "PaintGo-Lackierroboter mit Weihnachtsmütze und Tannenzweigen",
    link: "news/2026-12-weihnachten.html"
  },
  {
    datum: "2026-11-27",
    typ: "artikel",
    kategorie: "Partnerschaft",
    titel: "Neuer exklusiver Partner für Österreich.",
    text: "STRUBER PaintTech ist ab 2027 exklusiver Vertriebspartner der BLUTECH AG für Österreich.",
    bild: "img/news/2027-01-blutech.webp",
    bildAlt: "BLUTECH Total Shop Solutions",
    link: "news/2027-01-blutech.html"
  },
  {
    datum: "2026-11-29",
    typ: "artikel",
    kategorie: "Messe",
    titel: "Wir sehen uns auf der AutoZum.",
    text: "BLUTECH zeigt PaintGo® live in Salzburg, wir sind am Stand dabei. 20.–23. Jänner 2027, Halle 10, Stand 10-0512.",
    bild: "img/news/2027-01-autozum.webp",
    bildAlt: "AutoZum Salzburg",
    link: "news/2027-01-autozum.html"
  }
];
