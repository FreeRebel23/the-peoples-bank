import { audiences, campaigns, membershipBenefits, products, type Campaign, type Detail } from "@/lib/content";
import { euro, percent } from "@/lib/format";
import { demoTerms, sharePrice, tiers } from "@/lib/membership.mjs";
import { links, origin, path } from "@/lib/site";
import { LoginDemo, OpenDemo } from "./demo";
import { BenefitTool, OwnershipTool } from "./membership-tools";
import { Breadcrumb, CampaignTiles, Closing, DetailHero, FeatureRows, Related, TextLink } from "./site";

function Terms({ detail }: { detail: Detail }) {
  if (detail === products.everyday) {
    return <aside className="terms theme--sage">
      <strong>Gehaltsvorteil im Demo-Modell</strong>
      <p>{euro(0)} Kontoführung ab {euro(demoTerms.minimumSalary)} regelmäßigem monatlichem Gehaltseingang. Ohne diesen Gehaltseingang {euro(demoTerms.everydayBaseMonthlyFee)} pro Monat. Für Mitglieder kann die aktive Hauptbankverbindung das Vorteilsbudget erhöhen.</p>
    </aside>;
  }
  if (detail === products.cash) {
    return <aside className="terms theme--peach">
      <strong>{percent(demoTerms.cashApr)} p. a. variabel · Demo-Zins</strong>
      <p>Bei konstant {euro(demoTerms.cashExampleBalance)} und unverändertem Zins wären das {euro(demoTerms.cashExampleBalance * demoTerms.cashApr / 100)} brutto für ein Jahr. Die Demo nimmt kein Guthaben entgegen.</p>
    </aside>;
  }
  return null;
}

export function DetailPage({ detail }: { detail: Detail }) {
  return (
    <>
      <DetailHero campaign={detail} section={detail.section} />
      <FeatureRows title={detail.heading} intro={detail.intro} features={detail.features}><Terms detail={detail} /></FeatureRows>
      {detail.note && <aside className="risk-note wrap"><p>{detail.note}</p></aside>}
      <Related items={detail.related} />
      {detail === products.home || detail === products.personal ? null : <Closing />}
    </>
  );
}

const audienceTiles = [
  { ...audiences.young, action: { label: "Young Life entdecken", href: links.young } },
  { ...audiences.family, action: { label: "Family Life entdecken", href: links.family } },
  { ...audiences.best, action: { label: "Best Life entdecken", href: links.best } },
];

export function OverviewPage({ type }: { type: "banking" | "invest" | "life" }) {
  if (type === "banking") return (
    <>
      <DetailHero section="Banking" campaign={{ ...campaigns.everyday, label: "Banking", title: "Dein Alltag. Dein Banking." }} />
      <FeatureRows title="Das Konto für jeden Tag." intro="Gehaltskonto, Karten und gemeinsame Ausgaben bilden den Kern von Peoples Everyday." features={[
        { title: "Zahlen & überweisen", text: "Nutze Debitkarte, Wallet und Echtzeitüberweisungen und verwalte deine Karte unterwegs." },
        { title: "Planen & sparen", text: "Mach deine Ausgaben sichtbar und leg mit automatischen Regeln etwas zur Seite." },
        { title: "Gemeinsam & persönlich", text: "Teile laufende Kosten im Gemeinschaftskonto. Nutze als Mitglied zusätzliche Gehaltsvorteile im Modell." },
      ]} />
      <Related items={[campaigns.everyday.action, { label: "Flexible Rücklagen", href: links.cash }, { label: "Familienfinanzen", href: links.family }]} />
      <Closing />
    </>
  );
  if (type === "invest") return (
    <>
      <DetailHero section="Invest & Save" campaign={{ ...campaigns.invest, label: "Invest & Save", action: { label: "Angebote vergleichen", href: "#anlagewege" } }} />
      <section className="section-spaced wrap" id="anlagewege">
        <div className="editorial-intro"><h2>Drei Wege für dein Geld.</h2><p>Halte Geld flexibel bereit. Investiere selbst oder entwickle einen Anlageplan mit persönlicher Beratung.</p></div>
        <CampaignTiles items={[
          { ...products.cash, action: { label: "Peoples Cash entdecken", href: links.cash } },
          { ...products.direct, action: { label: "Invest Direct entdecken", href: links.direct } },
          { ...products.personal, action: { label: "Invest Personal entdecken", href: links.personal } },
        ]} />
      </section>
      <aside className="risk-note wrap"><p>Wertpapieranlagen unterliegen Kursschwankungen und können zu Verlusten führen. Verzinstes Guthaben und Wertpapiervermögen haben unterschiedliche Eigenschaften und Risiken.</p></aside>
      <Related items={[{ label: "Vorsorge und Ruhestand", href: links.future }, { label: "JuniorDepot", href: links.kids }]} />
      <Closing />
    </>
  );
  return (
    <>
      <DetailHero section="Life" campaign={{
        label: "Life", title: "Das Leben hat viele Pläne.", image: "family", theme: "peach",
        text: "Manches planst du lange, anderes passiert einfach. Entdecke die Lebenswelten, die zu deinen nächsten Schritten passen.",
        action: { label: "Lebenswelten entdecken", href: "#lebenswelten" },
      }} />
      <section className="section-spaced wrap" id="lebenswelten">
        <div className="editorial-intro"><h2>Dein Leben. Dein Tempo.</h2><p>Finde Ideen für den Start, für deine Familie oder für die Freiheit im nächsten Kapitel.</p></div>
        <CampaignTiles items={audienceTiles} audience />
      </section>
      <Related items={[{ label: "Peoples Kids", href: links.kids }, { label: "Peoples Future", href: links.future }, { label: "Peoples Home", href: links.home }]} />
      <Closing />
    </>
  );
}

const membershipHero: Campaign = {
  ...campaigns.membership, title: "Andere haben Kunden. Wir haben Teilhaber.", image: "membership",
  text: "Mit einem Geschäftsanteil wirst du im Modell Teil der Genossenschaft. Du entscheidest mit und bekommst Zugang zu Vorteilen für deinen Alltag und deine Zukunft.",
  action: { label: "Beteiligungsstufen ansehen", href: "#beteiligung" },
};

export function MembershipPage() {
  return (
    <>
      <DetailHero section="Membership" campaign={membershipHero} />
      <FeatureRows title="Deine Bank gehört dir mit." intro="Du bestimmst, wie du mitmachst. Mitgliedschaft, Höhe der Beteiligung und Hauptbankverbindung spielen unterschiedliche Rollen." features={[
        { title: "Membership · Mitglied werden", text: "Ein Geschäftsanteil öffnet den Zugang zu Mitbestimmung, Mitgliedervorteilen und exklusiven Produkten wie Peoples Home. Über Finanzierungen entscheidet die individuelle Kreditwürdigkeitsprüfung." },
        { title: "Ownership · Beteiligung ausbauen", text: "Du kannst weitere Geschäftsanteile zeichnen. Das verändert deine Beteiligungsstufe und ihre Vorteile. Jedes Mitglied hat eine Stimme, unabhängig von der Anzahl seiner Anteile." },
        { title: "Main Banking · Everyday aktiv nutzen", text: "Wenn dein Gehalt regelmäßig auf Everyday eingeht und du das Konto als Hauptbankverbindung nutzt, können zusätzliche Vorteile in jeder Beteiligungsstufe hinzukommen." },
      ]} />
      <section className="tiers-section theme--forest" id="beteiligung">
        <div className="wrap">
          <div className="editorial-intro"><h2>Dein Anteil. Deine Stufe.</h2><p>Jeder Geschäftsanteil entspricht im Modell {euro(sharePrice)} Geschäftsguthaben. Die Stufen ergeben sich aus deiner Beteiligung.</p></div>
          <div className="tier-grid">
            {tiers.map(tier => <article key={tier.name}>
              <h3>{tier.name}</h3>
              <p className="tier-price">{euro(tier.shares * sharePrice)}</p>
              <p>{tier.shares} {tier.shares === 1 ? "Geschäftsanteil" : "Geschäftsanteile"}</p>
              <ul>{[...tier.benefits, `${euro(tier.budget)} beispielhaftes Jahresvorteilsbudget`].map(value => <li key={value}>{value}</li>)}</ul>
            </article>)}
          </div>
          <p className="tier-risk"><strong>Ein Mitglied, eine Stimme.</strong> Geschäftsanteile sind risikotragendes Kapital. Sie sind keine Einlagen, unterliegen keiner gesetzlichen Einlagensicherung und sind nicht jederzeit verfügbar. Der Rückzahlungsbetrag kann geringer sein als deine Einzahlungen. Eine Dividende ist möglich und hängt vom Ergebnis und vom Beschluss der Genossenschaft ab. Die Stufen sind keine kostenpflichtigen Abonnements.</p>
        </div>
      </section>
      <FeatureRows title="Vorteile, die mit deinem Leben gehen." intro="Gemeinsame Kaufkraft könnte es ermöglichen, mit Partnern bessere Konditionen auszuhandeln. Das Modell zeigt, wie daraus ein individuelles Vorteilsangebot entsteht." features={membershipBenefits} />
      <div className="tools-wrap wrap"><OwnershipTool /><BenefitTool /></div>
      <Related items={[{ label: "Gehaltskonto und Hauptbankverbindung", href: links.everyday }, { label: "Exklusive Baufinanzierung kennenlernen", href: links.home }, { label: "Mitgliedschaft in der Produktdemo ansehen", href: links.open }]} />
      <Closing theme="forest" />
    </>
  );
}

export function AboutPage() {
  return (
    <>
      <DetailHero section="Über uns" campaign={{
        label: "Über uns", title: "Eine Bank für dein ganzes finanzielles Leben.", theme: "sage", image: "hero",
        text: "Wir machen mehr aus deinem finanziellen Leben. Digital. Persönlich. Gemeinsam.",
        action: { label: "So funktioniert Teilhabe", href: links.membership },
      }} />
      <FeatureRows title="Wofür The Peoples Bank steht." intro="The Peoples Bank ist das fiktive Modell einer modernen deutschen Genossenschaftsbank. Wir denken Bankgeschäfte vom Alltag aus und entwickeln Angebote für Menschen, deren finanzielle Pläne sich verändern." features={[
        { title: "Einfach und digital", text: "Everyday ist der Einstieg. Gehalt, Rücklagen und Anlageoptionen greifen ineinander. Die Website und das Banking sollen verständlich, direkt und selbstbestimmt nutzbar sein." },
        { title: "Persönlich nach Bedarf", text: "Ob du selbst investieren oder wichtige Entscheidungen gemeinsam vorbereiten willst, bestimmst du. Digitale Übersicht gehört zu beiden Wegen." },
        { title: "Wirtschaftlich gemeinsam", text: "Mitglieder beteiligen sich am Geschäftsguthaben, erhalten eine Stimme und können Vorteile nutzen. Die Hauptbankverbindung schafft zusätzlichen Nutzen im Alltag." },
        { title: "Mutig und nahbar", text: "Wir sprechen dich direkt an. Wir zeigen finanzielle Themen an Situationen aus dem Leben und erklären Risiken und Voraussetzungen dort, wo sie für deine Entscheidung wichtig sind." },
      ]} />
      <Related items={[{ label: "Banking für jeden Tag", href: links.banking }, { label: "Zwei Wege zur Geldanlage", href: links.invest }, { label: "Welche Lebenswelt passt zu dir?", href: links.life }]} />
      <Closing />
    </>
  );
}

function SimplePage({ label, title, lead, children }: { label: string; title: string; lead: string; children: React.ReactNode }) {
  return (
    <>
      <Breadcrumb section={label} label={label} />
      <section className="simple-page wrap">
        <div className="simple-heading"><p className="eyebrow">{label}</p><h1>{title}</h1><p className="lede">{lead}</p></div>
        {children}
      </section>
    </>
  );
}

export function HelpPage() {
  return (
    <SimplePage label="Hilfe & Kontakt" title="Wie können wir dir helfen?" lead="Hier findest du Antworten zur Demo und siehst, wie ein persönliches Gespräch aussehen könnte.">
      <div className="help-jumps"><TextLink action={{ label: "Anlageberatung", href: "#beratung" }} /><TextLink action={{ label: "Finanzierungsgespräch", href: "#finanzierung" }} /></div>
      <section className="faq">
        <h2>Häufige Fragen</h2>
        <details><summary>Kann ich ein echtes Konto eröffnen?</summary><p>Du kannst den Ablauf mit Beispieldaten ansehen. The Peoples Bank ist fiktiv und eröffnet keine Konten. <a href={path(links.open)}>Kontoeröffnung ausprobieren</a></p></details>
        <details><summary>Brauche ich eine Membership für Everyday?</summary><p>Everyday ist im Modell auch ohne Mitgliedschaft verfügbar. Baufinanzierungen setzen die Mitgliedschaft voraus.</p></details>
        <details><summary>Habe ich mit mehr Anteilen mehr Stimmen?</summary><p>Jedes Mitglied hat genau eine Stimme. Die Anzahl der Anteile bestimmt die Beteiligung und kann Vorteile beeinflussen.</p></details>
        <details><summary>Wie hängen Peoples Cash und mein Depot zusammen?</summary><p>Wenn dein Depot verknüpft ist, laufen Geldbewegungen aus Wertpapierkäufen und -verkäufen über Peoples Cash. <a href={path(links.cash)}>Peoples Cash im Detail</a></p></details>
        <details><summary>Gibt es einen Bank-Support für Notfälle?</summary><p>Dieses Projekt betreibt keinen Bank-Support. Wenn es um ein echtes Konto oder eine Karte geht, nutze den offiziellen Kontakt deiner Bank.</p></details>
      </section>
      <section className="service-block theme--lavender" id="beratung"><h2>So kann Anlageberatung ablaufen.</h2><p>Im Beispielgespräch würdet ihr zuerst Ziele, Zeithorizont und Rücklagen besprechen. Dann könntet ihr verschiedene Anlagemöglichkeiten, Chancen, Risiken und Kosten einordnen. In dieser Demo kannst du keinen Termin buchen.</p><TextLink action={{ label: "Invest Personal ansehen", href: links.personal }} /></section>
      <section className="service-block theme--peach" id="finanzierung"><h2>So bereitest du dein Wohnprojekt vor.</h2><p>Notiere dein Vorhaben, den Kostenrahmen und das verfügbare Eigenkapital für dich. Im Modell ist eine Mitgliedschaft die erste Voraussetzung. Eine Finanzierungszusage setzt eine individuelle Kreditwürdigkeitsprüfung voraus. Über diese Website gehen keine Finanzierungsanträge ein.</p><TextLink action={{ label: "Peoples Home ansehen", href: links.home }} /></section>
      <TextLink action={{ label: "Kontakt zum Website-Projekt", href: links.legal + "#projektkontakt" }} />
    </SimplePage>
  );
}

export function DemoPage({ type }: { type: "open" | "login" }) {
  return type === "open" ? (
    <SimplePage label="Konto eröffnen · Demo" title="Dein Start mit Peoples." lead="Spiele eine digitale Kontoeröffnung durch. Du brauchst keine persönlichen Daten und schließt keinen Vertrag ab.">
      <OpenDemo />
    </SimplePage>
  ) : (
    <SimplePage label="Login · Demo" title="Willkommen zurück." lead="Hier kannst du eine Beispielansicht öffnen. Onlinebanking für echte Konten ist nicht Teil dieses Projekts.">
      <LoginDemo />
    </SimplePage>
  );
}

export function LegalPage({ type }: { type: "legal" | "privacy" }) {
  if (type === "legal") return (
    <SimplePage label="Impressum" title="Über dieses Projekt." lead="The Peoples Bank ist eine fiktive Demonstrationsbank. Diese Website stellt ein Marken- und Produktkonzept vor.">
      <div className="prose-flow">
        <h2>Projektstatus</h2>
        <p>Die Website zeigt Modellprodukte. Über sie werden keine Bankgeschäfte abgewickelt, keine Kundengelder entgegengenommen und keine Verträge abgeschlossen. Angaben zu Zinsen, Preisen und Vorteilen sind unverbindliche Beispiele.</p>
        <h2>Marken und Referenzen</h2>
        <p>Erwähnte Wallet- und Depotnamen erklären konzeptionelle Funktionen. Sie stehen nicht für Kooperationen mit The Peoples Bank.</p>
        <h2 id="projektkontakt">Projektkontakt</h2>
        <p>Fragen zur Website können über das <a href="https://github.com/FreeRebel23/the-peoples-bank/issues">öffentliche Projekt-Repository</a> gestellt werden. GitHub-Issues sind öffentlich. Teile dort keine persönlichen Daten.</p>
      </div>
    </SimplePage>
  );
  return (
    <SimplePage label="Datenschutz" title="Deine Daten in der Demo." lead="Die Website funktioniert ohne Benutzerkonto. Rechner und Demo-Abläufe laufen lokal in deinem Browser.">
      <div className="prose-flow">
        <h2>Interaktionen</h2><p>Eingaben in Rechnern und Beispielstrecken bleiben im Arbeitsspeicher deines Browsers. Beim Schließen oder Neuladen der Seite werden sie verworfen. Die Website verwendet keine Analyse- oder Marketing-Cookies.</p>
        <h2>Technischer Abruf</h2><p>Beim Aufruf verarbeitet der Hostingdienst technische Verbindungsdaten wie die IP-Adresse, um die Seite auszuliefern. Bilder und Schriftdateien kommen von derselben Website.</p>
        {new URL(origin).hostname.endsWith(".github.io") && (
          <p>Diese Demo wird über GitHub Pages ausgeliefert. Weitere Informationen findest du in den <a href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement">Datenschutzhinweisen von GitHub</a>.</p>
        )}
        <h2>Externe Links</h2><p>Wenn du einem Link zum Projekt-Repository folgst, gelten beim Besuch die Hinweise des jeweiligen Dienstes.</p>
      </div>
    </SimplePage>
  );
}
