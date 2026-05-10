# Alleschrift.de

Kostenlose Schriftarten zum Download – ueber 7.200 Fonts in OTF, TTF und WOFF.

## Tech-Stack

- **Astro 6** – Static Site Generation, 9.425 Seiten in ~5s
- **CSS** – Custom Properties, Mobile-First, Dark/Light Theme
- **AdSense** – integriert (`ca-pub-9598635653538680`)

## Daten

| Typ | Anzahl | Quelle |
|-----|--------|--------|
| Schriftarten | 7.222 | `src/data/fonts.json` |
| Tags | 1.842 | `src/data/tags.json` |
| Artikel | 20 | `src/data/articles.json` |

Die Daten wurden per Node.js-Skript aus dem statischen HTML der alten Seite extrahiert.

## Seitenstruktur

```
/                           Startseite mit Empfehlungen + Bento-Grid
/page/[page]                Paginierung (24 Fonts pro Seite)
/fonts/[slug]               Font-Detailseite mit Download + JSON-LD
/tags                       Alle Tags als Karten
/tags/[slug]                Fonts pro Tag
/tags/page/[page]           Tag-Paginierung
/articles                   Alle Artikel
/articles/[slug]            Artikel-Detailseite
```

## Projektstruktur

```
src/
  components/   FontCard, AdBanner, Pagination
  data/         fonts.json, tags.json, articles.json, load.ts
  layouts/      BaseLayout.astro (SEO, Favicons, Theme, AdSense)
  pages/        Alle Routen
  styles/       global.css (Design-System)
public/
  favicon*      Alle Favicon-Groessen (16–512px)
  logo.svg      Logo (hell), logo-white.svg (dunkel)
  site.webmanifest
  ads.txt
  robots.txt
```

## Befehle

```bash
npm install        # Abhaengigkeiten installieren
npm run dev        # Dev-Server starten
npm run build      # Statische Seiten generieren → dist/
npm run preview    # Build lokal testen
```

## Design

Indie-2026-Aesthetic: warme Farbpalette (#FFFCF2 / #E8553A), Korn-Textur, 2px Borders, Offset-Shadows, Bento-Grid-Layout. Automatischer Dark-Mode basierend auf Systemeinstellung.

## SEO

- Open Graph + Twitter Card Meta-Tags
- Canonical URLs
- `<meta name="robots" content="index, follow">`
- JSON-LD Structured Data auf Font-Seiten (Product-Schema)
- `site.webmanifest` + PWA-Meta-Tags
- `robots.txt` + `ads.txt`
- Aktiver/passiver Favicon-Wechsel bei Tab-Fokus

## Sprache

Die gesamte Seite ist auf Deutsch (`lang="de"`). Sprachwechsel zu EN/RU/FR ueber Footer-Links.
