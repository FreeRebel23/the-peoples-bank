import { audienceTiles, campaigns, products, type Campaign, type Detail } from "@/lib/content";
import { euro, percent } from "@/lib/format";
import { perks, salaryBudgetBonus, sharePrice, tiers } from "@/lib/membership.mjs";
import { cashRate, productTerms } from "@/lib/terms.mjs";
import { ProductTerms } from "./product-terms";
import { links, origin, path } from "@/lib/site";
import { LoginDemo, OpenDemo } from "./demo";
import { BenefitTool, OwnershipTool } from "./membership-tools";
import { Breadcrumb, CampaignTiles, Closing, DetailHero, FeatureRows, Related, TextLink } from "./site";

export function DetailPage({ detail }: { detail: Detail }) {
  const benefits = detail.lifeBenefits;
  return (
    <>
      <DetailHero campaign={detail} section={detail.section} />
      {benefits && (
        <section className={`life-benefits wrap theme--${detail.theme}`} id="leistungen">
          <h2>{benefits.title}</h2>
          <div className="life-benefits-grid">
            {benefits.items.map(benefit => (
              <article id={benefit.id} key={benefit.id}>
                <h3>{benefit.title}</h3>
                <p>{benefit.text}</p>
                <TextLink action={benefit.action} />
              </article>
            ))}
          </div>
        </section>
      )}
      <FeatureRows title={detail.heading} intro={detail.intro} features={detail.features}><ProductTerms detail={detail} /></FeatureRows>
      {detail.note && <aside className="risk-note wrap"><p>{detail.note}</p></aside>}
      <Related items={detail.related} />
      {detail === products.home || detail === products.personal ? null : <Closing />}
    </>
  );
}

export function OverviewPage({ type }: { type: "banking" | "invest" | "life" }) {
  if (type === "banking") return (
    <>
      <DetailHero section="Banking" campaign={{ ...campaigns.everyday, label: "Banking", title: "Dein Alltag. Dein Banking." }} />
      <FeatureRows title="Das Konto für jeden Tag." intro="Gehaltskonto, Karten und gemeinsame Ausgaben bilden den Kern von Peoples Everyday." features={[
        { title: "Zahlen & überweisen", text: "Nutze Debitkarte, Wallet und Echtzeitüberweisungen und verwalte deine Karte unterwegs." },
        { title: "Planen & sparen", text: "Mach deine Ausgaben sichtbar und leg mit automatischen Regeln etwas zur Seite." },
        { title: "Gemeinsam & persönlich", text: "Teile laufende Kosten im Gemeinschaftskonto. Nutze als Mitglied das zusätzliche Vorteilsbudget mit deinem Gehaltskonto." },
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
  text: "Mit einem Geschäftsanteil wirst du Teil der Genossenschaft. Du entscheidest mit und bekommst Zugang zu Vorteilen für deinen Alltag und deine Zukunft.",
  action: { label: "Beteiligungsstufen ansehen", href: "#beteiligung" },
};

export function MembershipPage() {
  return (
    <>
      <DetailHero section="Membership" campaign={membershipHero} />
      <FeatureRows title="Deine Bank gehört dir mit." intro="Du bestimmst, wie du mitmachst. Mitgliedschaft, Höhe der Beteiligung und Hauptbankverbindung spielen unterschiedliche Rollen." features={[
        { title: "Membership · Mitglied werden", text: "Ein Geschäftsanteil öffnet den Zugang zu Mitbestimmung, Mitgliedervorteilen und exklusiven Produkten wie Peoples Home. Über Finanzierungen entscheidet die individuelle Kreditwürdigkeitsprüfung." },
        { title: "Ownership · Beteiligung ausbauen", text: "Du kannst weitere Geschäftsanteile zeichnen. Das verändert deine Beteiligungsstufe und ihre Vorteile. Jedes Mitglied hat eine Stimme, unabhängig von der Anzahl seiner Anteile." },
        { title: "Main Banking · Everyday als Gehaltskonto", text: `Du erhältst ${euro(salaryBudgetBonus)} zusätzliches Vorteilsbudget pro Kalenderjahr in jeder Stufe, wenn in den letzten drei Kalendermonaten jeweils mindestens ${euro(productTerms.everyday.salaryThreshold)} Gehalt auf Everyday eingegangen sind.` },
      ]} />
      <section className="tiers-section theme--forest" id="beteiligung">
        <div className="wrap">
          <div className="editorial-intro"><h2>Dein Anteil. Deine Stufe.</h2><p>Ein Geschäftsanteil entspricht {euro(sharePrice)} Geschäftsguthaben. Deine Stufe richtet sich nach der Anzahl deiner Anteile.</p></div>
          <div className="tier-grid">
            {tiers.map(tier => <article key={tier.name}>
              <h3>{tier.name}</h3>
              <p className="tier-price">{euro(tier.shares * sharePrice)}</p>
              <p>Ab {tier.shares} {tier.shares === 1 ? "Geschäftsanteil" : "Geschäftsanteilen"}</p>
              <ul>
                <li>{euro(tier.budget)} Vorteilsbudget pro Kalenderjahr</li>
                <li>{percent(cashRate(tier), 2)} p. a. variabel auf Peoples Cash bis {euro(productTerms.cash.interestLimit)}. EZB-Einlagensatz{tier.cashRateBonus > 0 ? ` plus ${tier.cashRateBonus.toLocaleString("de-DE")} Prozentpunkte` : ""}.</li>
                <li>Zugang zur Baufinanzierung und zu Mitgliederveranstaltungen</li>
                {tier.accountService && <li>{tier.accountService}</li>}
              </ul>
            </article>)}
          </div>
          <p className="tier-risk"><strong>Ein Mitglied, eine Stimme.</strong> Geschäftsanteile sind risikotragendes Kapital. Sie sind keine Einlagen, unterliegen keiner gesetzlichen Einlagensicherung und sind nicht jederzeit verfügbar. Der Rückzahlungsbetrag kann geringer sein als deine Einzahlungen. Eine Dividende ist möglich und hängt vom Ergebnis und vom Beschluss der Genossenschaft ab. Die Stufen sind keine kostenpflichtigen Abonnements.</p>
        </div>
      </section>
      <FeatureRows title="Vorteile, die mit deinem Leben gehen." intro="Du setzt dein Jahresbudget für die Leistungen ein, die du nutzt. Für jeden gewählten Vorteil bekommst du gegen Beleg bis zum angegebenen Betrag erstattet." features={[
        { title: "Financial Benefits", text: "Member+ und Signature erhalten einen Zinsaufschlag bei Peoples Cash. Alle Mitglieder haben Zugang zu Peoples Home und erhalten mit Everyday als Gehaltskonto ein zusätzliches Vorteilsbudget." },
        { title: "Everyday Benefits", text: `Setze bis zu ${euro(perks.mobility.cost)} für Bahn oder Leihrad, bis zu ${euro(perks.sport.cost)} für Sport und bis zu ${euro(perks.carsharing.cost)} für Carsharing ein.` },
        { title: "Life Benefits", text: `Nutze bis zu ${euro(perks.family.cost)} für Familie und Kultur, bis zu ${euro(perks.travel.cost)} für Gepäck und Sitzplatzreservierungen und bis zu ${euro(perks.stay.cost)} für Übernachtungen.` },
        { title: "Community", text: `Mitgliederveranstaltungen und Finanzworkshops stehen allen Stufen offen. Für Finanzkurse und Fachbücher kannst du bis zu ${euro(perks.learning.cost)} aus deinem Vorteilsbudget einsetzen.` },
        { title: "Ownership", text: "Du hast eine Stimme bei der Mitgliederversammlung und kannst bei entsprechendem Beschluss eine Dividende auf dein Geschäftsguthaben erhalten." },
      ]} />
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
      <FeatureRows title="Wofür The Peoples Bank steht." intro="The Peoples Bank verbindet die Leistungen einer digitalen Privatkundenbank mit dem genossenschaftlichen Prinzip. Wir entwickeln Angebote für Menschen, deren finanzielle Pläne sich verändern." features={[
        { title: "Einfach und digital", text: "Everyday ist der Einstieg. Gehalt, Rücklagen und Anlageoptionen greifen ineinander. Du kannst deine Finanzen selbst verwalten und bei größeren Entscheidungen Beratung hinzunehmen." },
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
    <SimplePage label="Hilfe & Kontakt" title="Wie können wir dir helfen?" lead="Hier findest du Antworten zu Konto, Mitgliedschaft, Anlageberatung und Finanzierung.">
      <div className="help-jumps"><TextLink action={{ label: "Anlageberatung", href: "#beratung" }} /><TextLink action={{ label: "Finanzierungsgespräch", href: "#finanzierung" }} /></div>
      <section className="faq">
        <h2>Häufige Fragen</h2>
        <details><summary>Kann ich ein echtes Konto eröffnen?</summary><p>Du kannst den Ablauf mit Beispieldaten ansehen. The Peoples Bank ist fiktiv und eröffnet keine Konten. <a href={path(links.open)}>Kontoeröffnung ausprobieren</a></p></details>
        <details><summary>Brauche ich eine Membership für Everyday?</summary><p>Everyday steht dir auch ohne Mitgliedschaft offen. Baufinanzierungen setzen die Mitgliedschaft voraus.</p></details>
        <details><summary>Habe ich mit mehr Anteilen mehr Stimmen?</summary><p>Jedes Mitglied hat genau eine Stimme. Die Anzahl der Anteile bestimmt die Beteiligung und kann Vorteile beeinflussen.</p></details>
        <details><summary>Wie hängen Peoples Cash und mein Depot zusammen?</summary><p>Wenn dein Depot verknüpft ist, laufen Geldbewegungen aus Wertpapierkäufen und -verkäufen über Peoples Cash. <a href={path(links.cash)}>Peoples Cash im Detail</a></p></details>
        <details><summary>Gibt es einen Bank-Support für Notfälle?</summary><p>Dieses Projekt betreibt keinen Bank-Support. Wenn es um ein echtes Konto oder eine Karte geht, nutze den offiziellen Kontakt deiner Bank.</p></details>
      </section>
      <section className="service-block theme--lavender" id="beratung"><h2>Dein erstes Anlagegespräch.</h2><p>Ihr besprecht zuerst Ziele, Zeithorizont und Rücklagen. Dann ordnet ihr Anlagemöglichkeiten, Chancen, Risiken und Kosten ein.</p><TextLink action={{ label: "Invest Personal ansehen", href: links.personal }} /></section>
      <section className="service-block theme--peach" id="finanzierung"><h2>So bereitest du dein Wohnprojekt vor.</h2><p>Notiere dein Vorhaben, den Kostenrahmen und das verfügbare Eigenkapital für dich. Für Peoples Home brauchst du mindestens einen Geschäftsanteil. Eine Finanzierungszusage setzt eine individuelle Kreditwürdigkeitsprüfung voraus.</p><TextLink action={{ label: "Peoples Home ansehen", href: links.home }} /></section>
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
        <p>Zinsen, Preise und Vorteile sind fest definierte Konditionen des fiktiven Angebots. Über diese Website werden keine Bankgeschäfte abgewickelt, keine Kundengelder entgegengenommen und keine Verträge abgeschlossen.</p>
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
