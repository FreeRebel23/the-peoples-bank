# The Peoples Bank 2.0

**Dein Geld. Deine Bank. Dein Anteil.**

Der öffentliche Auftritt einer fiktiven deutschen Digital-Genossenschaftsbank. Die Demo zeigt Everyday Banking, verzinstes Guthaben, Geldanlage mit und ohne Beratung, Wohnen, drei Lebenswelten und eine Membership mit genossenschaftlicher Beteiligung. Konto, Depot und Login laufen als Beispiele ohne Datenerfassung.

[Öffentliche Demo](https://freerebel23.github.io/the-peoples-bank/) · [Sitemap](https://freerebel23.github.io/the-peoples-bank/sitemap.xml)

## Lokal starten

Voraussetzungen sind Node.js ab 22.20 und npm.

```sh
npm ci
npm run dev
```

[Lokale Website](http://localhost:3000)

```sh
npm run check
npm start
```

Der vollständige Check baut das Projekt, prüft TypeScript und führt die Rechner- und Exporttests aus. Die statische Vorschau liest die Ausgabe aus `out/`.

## Architektur

- **Build** · Next.js App Router, React, TypeScript und statischer Export. Jede der 21 öffentlichen Seiten liegt als eigenständiges HTML vor.
- **Inhalte** · `lib/content.ts` definiert Produkte, Lebenswelten und Kampagnen. `lib/routes.ts` verbindet sie mit stabilen URLs. `lib/terms.mjs` enthält die Produktkonditionen. `lib/membership.mjs` enthält Beteiligungsstufen, Vorteilsbeträge und Rechnerlogik.
- **Interaktivität** · Browserseitige React-Komponenten für Anteilsplanung, Vorteilsbudget, Kontoeröffnung und Login. Menü und FAQ verwenden native HTML-Elemente.
- **Design** · Eigene CSS-Design-Tokens, lokal gehostete Schriftdateien und responsive WebP-Motive.
- **SEO** · Semantische Inhalte, Canonical und Open Graph je Seite, JSON-LD, Sitemap, Robots und öffentlich erreichbare Medien. Der Einstieg für Supernara ist die öffentliche Startseite oder Sitemap.
- **Betrieb** · Mehrstufiges Docker-Image. Zur Laufzeit liefert Caddy den Export aus. Der Healthcheck liegt unter `/healthz`.

## Dokumentation

- [Marke](docs/BRAND.md)
- [Produkte](docs/PRODUCTS.md)
- [Lebenswelten](docs/AUDIENCES.md)
- [Membership](docs/MEMBERSHIP.md)
- [Kampagnen und Bildherkunft](docs/CAMPAIGNS.md)
- [Designsystem und Referenzanalyse](docs/DESIGN_SYSTEM.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Browser-Screenshots](docs/screenshots/)

Die visuellen und interaktiven Prüfungen lassen sich mit Browser Harness und `scripts/browser-qa.py` wiederholen. Als URL verwendet das Skript standardmäßig `http://127.0.0.1:4173/`. Setze `BANK_QA_URL`, um einen anderen statischen Export oder die öffentliche Demo zu prüfen.
