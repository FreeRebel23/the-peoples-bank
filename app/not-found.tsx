import { ButtonLink } from "@/components/site";

export default function NotFound() {
  return (
    <section className="simple-page wrap">
      <div className="simple-heading">
        <p className="eyebrow">Seite nicht gefunden</p><h1>Hier geht’s gerade nicht weiter.</h1>
        <p className="lede">Vielleicht wurde die Seite verschoben. Auf der Startseite findest du alle Angebote.</p>
        <ButtonLink action={{ label: "Zur Startseite", href: "/" }} />
      </div>
    </section>
  );
}
