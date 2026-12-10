# Deployment

Die Laufzeit besteht aus einem unprivilegierten Caddy-Prozess auf Port 8080. Docker baut den Next.js-Export, führt die Tests aus und übernimmt ausschließlich die statische Ausgabe in das Laufzeit-Image. Caddy liefert normale HTTP-Statuscodes sowie gzip und Zstandard aus. Der Healthcheck prüft die statische Datei unter `/healthz`.

## Lokaler Container

```sh
docker compose build
docker compose up -d --wait
curl -fsS http://localhost:8080/healthz
docker compose ps
```

`docker compose down` entfernt die Container und das Netzwerk dieses Compose-Projekts. Der Port ist standardmäßig nur am Loopback-Interface gebunden.

## Vor dem Hetzner-Deployment

1. Bestätige SSH-Ziel und freigegebenen Hostnamen. Prüfe auf dem Ziel Debian- oder Ubuntu-Version, Architektur, RAM, freie Platte, laufende Container und Listener mit `uname -m`, `free -h`, `df -h`, `docker ps` und `ss -ltn`.
2. Lies den vorhandenen Reverse Proxy und verifiziere, wie Supernara, Verksum und Gameday angebunden sind. Prüfe DNS, TLS-Zuständigkeit und einen freien Loopback-Port.
3. Erfasse vorab die bekannten Health- oder HTTP-Endpunkte bestehender Anwendungen. Verwende ein eigenes Verzeichnis und das bestehende Compose-Projektlabel `the-peoples-bank`.
4. Ergänze die freigegebenen Betreiber- und Hostingangaben für den tatsächlichen öffentlichen Betrieb. Die Website enthält die Projektoffenlegung für die fiktive Bank. [§ 5 DDG](https://www.gesetze-im-internet.de/ddg/__5.html)
5. Baue am Rechner oder in der CI, wenn der Server während eines Builds zu wenig freien Speicher hat. Die gepinnten Basis-Images unterstützen mehrere Architekturen. Verwende für ein extern gebautes Image die Architektur des Zielservers.

## Betrieb auf einem freigegebenen Host

Aktualisiere den EZB-Einlagensatz vor dem Build mit `npm run refresh:cash-rate`. Der Befehl liest den zuletzt wirksam gewordenen Satz aus der offiziellen EZB-Datenreihe und schreibt ihn mit Wirksamkeitsdatum in `lib/ecb-deposit-rate.json`. Der statische Build verwendet diesen Stand.

Setze `SITE_ORIGIN` beim Build auf die erwartete öffentliche HTTPS-Origin. Der Wert geht in Canonical, Sitemap, Robots und Open Graph ein. Ändere `BANK_PORT` auf den geprüften Loopback-Port und `IMAGE_TAG` auf die gewünschte Git-Revision.

```sh
export SITE_ORIGIN=https://bank.example.com
export BANK_PORT=8187
export IMAGE_TAG="$(git rev-parse --short HEAD)"
docker compose build
docker compose up -d --no-build --wait
curl -fsS "http://127.0.0.1:$BANK_PORT/healthz"
```

Der bestehende Reverse Proxy erhält einen eigenen Host-Eintrag. Beispiele stehen unter `deploy/`. Bei einem Proxy in einem Container benötigt der Bankdienst eine vom jeweiligen Proxy erreichbare Netzwerkanbindung. Ein Loopback-Port des Hosts ist für einen Proxy-Container nicht automatisch erreichbar. Validierung und Reload erfolgen mit dem vorhandenen Proxy-Workflow.

Prüfe öffentlich HTTPS, `/healthz`, `/robots.txt`, `/sitemap.xml`, eine tiefe Produkt-URL, ein Bild und eine unbekannte URL mit Status 404. Wiederhole die Statusprüfungen der vorhandenen Anwendungen. Bei Bedarf stellt ein früheres Image mit passender `IMAGE_TAG` den vorherigen Bank-Stand wieder her.

## Öffentliche Demo über GitHub Pages

Der manuelle Workflow **Public demo** ruft vor dem Export den maßgeblichen EZB-Einlagensatz ab und führt den Website-Check aus. Ein Abruffehler beendet den laufenden Deploy. Die vorige Website bleibt erreichbar. Die statisch sichtbaren Werte aktualisieren sich bei einer erfolgreichen Veröffentlichung. Projektseiten akzeptieren den durch den Workflow gesetzten `NEXT_PUBLIC_BASE_PATH`. Inhalte, Bilder und Metadaten bleiben unter diesem Pfad erreichbar. `robots.txt` liegt auf Projektseiten unter dem veröffentlichten Projektpfad. Für Crawler ist die öffentlich abrufbare Sitemap der direkte Einstieg.

Die Demo verarbeitet keine Transaktionen und fordert keine Zugangsdaten an. [GitHub-Pages-Nutzungsgrenzen](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
