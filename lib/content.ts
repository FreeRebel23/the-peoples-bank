import { links } from "./site";
import type { ImageName } from "./images";

export type Theme = "lime" | "sage" | "lavender" | "peach" | "forest" | "cream";
export type Action = { label: string; href: string };
export type Feature = { title: string; text: string };
export type Campaign = {
  label: string; title: string; text: string; image: ImageName; theme: Theme; action: Action;
};
export type Detail = Campaign & {
  section: string; description: string; heading: string; intro: string;
  features: Feature[]; note?: string; related: Action[];
};

export const campaigns = {
  everyday: {
    label: "Peoples Everyday", title: "Dein Gehalt kann mehr.", image: "everyday", theme: "lavender",
    text: "Das Konto, das mitdenkt. Bezahle in Sekunden, leg automatisch etwas zurück und behalte im Blick, was dir wichtig ist.",
    action: { label: "Gehaltskonto entdecken", href: links.everyday },
  },
  invest: {
    label: "Peoples Invest & Save", title: "Dein Geld macht keine Pause.", image: "invest", theme: "forest",
    text: "Mach mehr aus dem, was übrig bleibt. Mit verzinstem Guthaben, einem Depot für deine eigenen Ideen oder persönlicher Beratung.",
    action: { label: "Invest & Save entdecken", href: links.invest },
  },
  home: {
    label: "Peoples Home", title: "Miete war gestern.", image: "home", theme: "peach",
    text: "Kaufen, bauen oder modernisieren. Mach aus deinen Wohnplänen ein Zuhause. Unsere Baufinanzierung ist exklusiv für Mitglieder.",
    action: { label: "Wohnen & Finanzieren", href: links.home },
  },
  membership: {
    label: "Peoples Membership", title: "Warum nur Kunde sein?", image: "member-teaser", theme: "lime",
    text: "Werde Teilhaber. Wähle Vorteile, die zu dir passen, und entscheide, wie viel Bank dir gehören soll.",
    action: { label: "Membership entdecken", href: links.membership },
  },
} satisfies Record<string, Campaign>;

export const products: Record<string, Detail> = {
  everyday: {
    ...campaigns.everyday, section: "Banking",
    description: "Peoples Everyday ist das digitale Gehaltskonto mit Debitkarte, Echtzeitüberweisungen, Sparregeln und optionalem Gemeinschaftskonto.",
    text: "Dein Gehalt kommt an. Du entscheidest, was daraus wird. Mit App, Debitkarte und smarter Übersicht hast du deinen finanziellen Alltag in der Hand.",
    action: { label: "Kontoeröffnung ausprobieren", href: links.open },
    heading: "Dein Alltag. Ein Konto.",
    intro: "Mach Everyday zu deinem Hauptkonto. Wenn regelmäßig Gehalt eingeht, greifen die Vorteile des Gehaltsmodells. Als Mitglied kannst du zusätzlich Vorteile aus Hauptbankverbindung und Beteiligung kombinieren.",
    features: [
      { title: "Zahlen, wie du willst", text: "Mit der Debitkarte, Apple Pay oder Google Pay bezahlst du online und unterwegs. In der App passt du Kartenlimits an und sperrst deine Karte bei Bedarf." },
      { title: "Geld in Echtzeit", text: "Überweise in Echtzeit, richte Daueraufträge ein und sieh Einnahmen, Fixkosten und Ausgaben in deiner Finanzübersicht." },
      { title: "Sparen, wenn es passt", text: "Lege nach Gehaltseingang automatisch etwas für Rücklagen zurück oder runde Kartenzahlungen auf. Du behältst die Kontrolle über deine Sparregeln." },
      { title: "Gemeinsam haushalten", text: "Ein separates Gemeinschaftskonto hält Miete, Einkäufe und Familienausgaben übersichtlich. Dein persönliches Konto bleibt daneben bestehen." },
      { title: "Digital starten", text: "Die konzipierte Kontoeröffnung ist vollständig digital. Die öffentliche Demo zeigt den Ablauf mit Beispieldaten." },
    ],
    related: [{ label: "Rücklagen mit Peoples Cash", href: links.cash }, { label: "Vorteile der Membership", href: links.membership }, { label: "Finanzen für Familien", href: links.family }],
  },
  cash: {
    label: "Peoples Cash", title: "Park dein Geld nicht. Lass es arbeiten.", image: "cash", theme: "peach", section: "Invest & Save",
    description: "Peoples Cash verbindet flexibles verzinstes Guthaben mit dem Depot. Entdecke das Giro- und Verrechnungskonto von The Peoples Bank.",
    text: "Halte deine Rücklagen flexibel und dein Geld für den nächsten Schritt bereit. Verzinstes Guthaben und Wertpapierabrechnung laufen über dasselbe Konto.",
    action: { label: "Kontodemo ansehen", href: links.open }, heading: "Flexibel bleiben. Bereit sein.",
    intro: "Peoples Cash fühlt sich im Alltag wie flexibles Tagesgeld an. In der Produktarchitektur ist es ein verzinstes Girokonto, das nach Depotverknüpfung als Verrechnungskonto dient.",
    features: [
      { title: "Rücklagen verzinst halten", text: "Halte Geld für Ausgaben und Anlageideen bereit. Rechne im Beispiel mit einem variablen Jahreszins." },
      { title: "Geld flexibel bewegen", text: "Verschiebe Geld zwischen deinem Everyday-Konto und Peoples Cash. Plane deine Rücklage und deinen nächsten Wertpapierkauf aus einem Guthaben." },
      { title: "Wertpapiere abrechnen", text: "Nach der Depotverknüpfung werden Käufe von hier bezahlt. Erlöse aus Verkäufen fließen zurück auf Peoples Cash." },
      { title: "Mit und ohne Beratung", text: "Peoples Cash ist mit Invest Direct und Invest Personal kombinierbar. Dein Guthaben bleibt vom Wertpapierbestand getrennt." },
    ],
    related: [{ label: "Invest Direct entdecken", href: links.direct }, { label: "Invest Personal entdecken", href: links.personal }],
  },
  direct: {
    label: "Peoples Invest Direct", title: "Dein Geld. Deine Entscheidungen.", image: "direct", theme: "sage", section: "Invest & Save",
    description: "Mit Peoples Invest Direct investierst du selbstständig in Aktien, ETFs und Fonds. Mit digitalem Depot, Sparplänen und Peoples Cash.",
    text: "Du hast eigene Anlageideen? Handle Aktien, ETFs und Fonds, setze Sparpläne auf und triff deine Entscheidungen selbst.",
    action: { label: "Depotdemo ansehen", href: links.open }, heading: "Ein Depot für deinen eigenen Plan.",
    intro: "Invest Direct ist als digitales Selbstentscheider-Depot nach dem Konzept von meinDepot neo gedacht. Die Produktmarke und das digitale Erlebnis gehören zur fiktiven The Peoples Bank.",
    features: [
      { title: "Dein Anlageuniversum", text: "Kombiniere Aktien, ETFs und Fonds. Mit Wertpapiersparplänen kannst du regelmäßig investieren und die Rate an deinen Alltag anpassen." },
      { title: "Digitaler Depotstart", text: "Im Modell eröffnest du dein Depot digital. Peoples Cash hält das Guthaben für Käufe bereit und übernimmt die Verrechnung." },
      { title: "Transparente Kosten", text: "Die Produktoberfläche soll Orderentgelt, laufende Produktkosten und gegebenenfalls Handelsplatzkosten vor der Order verständlich ausweisen." },
    ],
    note: "Wertpapiere können im Wert schwanken. Verluste bis zum Totalverlust sind je nach Produkt möglich. Vergangene Wertentwicklung sagt keine zukünftigen Erträge voraus.",
    related: [{ label: "Peoples Cash verstehen", href: links.cash }, { label: "Persönliche Anlageberatung", href: links.personal }, { label: "Investieren zum Berufseinstieg", href: links.young }],
  },
  personal: {
    label: "Peoples Invest Personal", title: "Deine Zukunft verdient mehr als einen Algorithmus.", image: "personal", theme: "lavender", section: "Invest & Save",
    description: "Peoples Invest Personal verbindet digitale Betreuung mit persönlicher Anlageberatung, Vermögensplanung und Altersvorsorge.",
    text: "Sprich über deine Ziele, deine Rücklagen und dein Gefühl für Risiko. Entwickle daraus einen Anlageplan, den du verstehst und digital im Blick behältst.",
    action: { label: "Beratungsdemo ansehen", href: links.help + "#beratung" }, heading: "Wir fangen mit deinen Zielen an.",
    intro: "Technische Referenz für das Depotmodell ist das UnionDepot Komfort (UDK) von Union Investment. Das Referenzmodell begründet keine Partnerschaft.",
    features: [
      { title: "Echte Zeit für deine Fragen", text: "Im Beratungskonzept klärt ihr Anlass, Zeithorizont, finanzielle Situation und Risikobereitschaft. Daraus entwickelt ihr eine individuelle Strategie." },
      { title: "Mehr als Wertpapiere", text: "Plane langfristigen Vermögensaufbau und Altersvorsorge gemeinsam. Bei wichtigen Veränderungen kannst du die Strategie neu ausrichten." },
      { title: "Digital begleitet", text: "Peoples Cash ist für Rücklagen und Abrechnung mitgedacht. Du siehst deine Anlage im digitalen Bereich und kannst persönlich Rücksprache halten." },
    ],
    note: "Die Demo enthält keine individuelle Anlageberatung. Wertpapierkurse schwanken und Verluste sind möglich.",
    related: [{ label: "Ruhestand mit Peoples Future", href: links.future }, { label: "Selbst investieren", href: links.direct }],
  },
  home: {
    ...campaigns.home, section: "Home", title: "Mach’s zu deinem.",
    description: "Peoples Home begleitet Mitglieder beim Kauf, Bau, Modernisieren und bei der Anschlussfinanzierung. Entdecke das Baufinanzierungsmodell.",
    text: "Dein erstes Zuhause. Mehr Platz. Weniger Energieverbrauch. Plane mit uns, was du aus deinen vier Wänden machen willst.",
    action: { label: "Finanzierungsdemo ansehen", href: links.help + "#finanzierung" },
    heading: "Was hast du vor?",
    intro: "Baufinanzierungen sind exklusiv für Mitglieder. Ein Geschäftsanteil genügt grundsätzlich für den Zugang. Ob und zu welchen Konditionen eine Finanzierung möglich wäre, hängt von der individuellen Kreditwürdigkeitsprüfung ab.",
    features: [
      { title: "Kaufen oder neu bauen", text: "Plane Kaufpreis oder Baukosten, Nebenkosten, Eigenkapital und eine Monatsrate, die auch Spielraum für deinen Alltag lässt." },
      { title: "Anschlussfinanzierung", text: "Kläre vor Ablauf der Zinsbindung, wie viel Restschuld bleibt und welche Laufzeit und Tilgung zu deinen nächsten Jahren passen." },
      { title: "Modernisieren und Energie sparen", text: "Ordne deine Vorhaben nach Kosten und Priorität. Im Beratungskonzept besprecht ihr, wie sich energetische Maßnahmen und mögliche Fördermittel einplanen lassen." },
    ],
    related: [{ label: "Mitglied werden verstehen", href: links.membership }, { label: "Wohnen und Familienfinanzen", href: links.family }, { label: "Modernisieren im Best Life", href: links.best }],
  },
  kids: {
    label: "Peoples Kids", title: "Kleine Menschen. Große Zukunft.", image: "family", theme: "peach", section: "Life",
    description: "Peoples Kids verbindet Kinderkonto, JuniorDepot, Sparziele und finanzielle Bildung für Kinder und Eltern.",
    text: "Vom ersten Taschengeld bis zum Start ins eigene Leben. Gib deinem Kind heute Raum zum Lernen und morgen mehr Möglichkeiten.",
    action: { label: "Das Familienangebot entdecken", href: links.family }, heading: "Geld verstehen lernt man beim Machen.",
    intro: "Mit einem Kinderkonto übt dein Kind, Geld einzuteilen. Ein JuniorDepot und langfristige Sparpläne können Vermögen für spätere Vorhaben aufbauen.",
    features: [
      { title: "Kinderkonto und Sparziele", text: "Taschengeld eingehen lassen, ein Ziel aussuchen und selbst den Fortschritt sehen. Erziehungsberechtigte begleiten das Konto im vorgesehenen Rahmen." },
      { title: "JuniorDepot", text: "Mit regelmäßigen Sparraten und einem langen Anlagehorizont kannst du den Vermögensaufbau unterstützen. Ein Depot auf den Namen des Kindes gehört dem Kind." },
      { title: "Gemeinsam über Geld reden", text: "Alltagsfragen zu Wünschen, Budgets und Risiken liefern mehr Gesprächsstoff als abstrakte Regeln." },
    ],
    note: "Auch langfristige Anlagen können an Wert verlieren.",
    related: [{ label: "Family Life entdecken", href: links.family }, { label: "Gemeinsames Banking", href: links.everyday }],
  },
  future: {
    label: "Peoples Future", title: "Das Beste kommt noch.", image: "best", theme: "sage", section: "Life",
    description: "Peoples Future steht für Altersvorsorge, Ruhestandsplanung, Vermögensstrukturierung und einen bewussten Vermögensübergang.",
    text: "Du entscheidest, wie dein nächstes Kapitel aussieht. Plane dein Vermögen so, dass es dir die Freiheit dafür gibt.",
    action: { label: "Vorsorgeberatung entdecken", href: links.personal }, heading: "Ein Plan, der mit dir weitergeht.",
    intro: "Peoples Future bündelt langfristige Planung, persönliche Anlageberatung und die Organisation eines späteren Vermögensübergangs.",
    features: [
      { title: "Ruhestand planen", text: "Stelle erwartete Einnahmen deinen Fixkosten und Wünschen gegenüber. Plane Rücklagen und mögliche Entnahmen passend zur Lebensphase." },
      { title: "Vermögen strukturieren", text: "Ordne Kapital nach Aufgaben. Halte Reserven für heute, plane dein Einkommen für später und bestimme, welchen Teil du langfristig anlegst." },
      { title: "Erben und Vererben", text: "Bereite Gespräche über einen Vermögensübergang vor. Bei rechtlichen und steuerlichen Fragen gehören unabhängige Fachleute dazu." },
    ],
    related: [{ label: "Best Life entdecken", href: links.best }, { label: "Anlage persönlich besprechen", href: links.personal }, { label: "Eigenheim modernisieren", href: links.home }],
  },
};

export const audiences: Record<string, Detail> = {
  young: {
    label: "Young Life", title: "Große Pläne. Kleines Budget. Na und?", image: "young", theme: "sage", section: "Life",
    description: "Young Life begleitet Berufseinstieg, erstes Gehalt, erste Wohnung, Reisen und den Einstieg in Sparpläne und Membership.",
    text: "Erstes Gehalt, eigene Wohnung, raus in die Welt. Bring dein Geld in Form und mach Platz für deine Pläne.",
    action: { label: "Dein erstes Gehaltskonto", href: links.everyday }, heading: "Fang da an, wo du gerade bist.",
    intro: "Young Life begleitet den Start in die finanzielle Unabhängigkeit. Entscheidend ist, was du vorhast.",
    features: [
      { title: "Vom ersten Gehalt zur ersten Rücklage", text: "Verschaffe dir mit Everyday einen Überblick über Miete, Fixkosten und Freizeit. Lege nach dem Gehalt automatisch Geld für Kaution, Reisen oder unerwartete Ausgaben zurück." },
      { title: "Investieren lernen", text: "Verstehe, wie ETFs, Streuung und Schwankungen zusammenhängen. Wenn du selbst entscheiden willst, kannst du mit Invest Direct einen Sparplan nach deinen Möglichkeiten planen." },
      { title: "Mit einem Anteil einsteigen", text: "Entdecke, welche Events, Bildungsangebote und Mitbestimmungsrechte dir die Membership eröffnet und welches Risiko ein Geschäftsanteil trägt." },
    ],
    related: [{ label: "Invest Direct", href: links.direct }, { label: "Membership-Einstieg", href: links.membership }, { label: "Flexible Rücklage", href: links.cash }],
  },
  family: {
    label: "Family Life", title: "Kleine Menschen. Große Zukunft.", image: "family", theme: "peach", section: "Life",
    description: "Family Life bringt gemeinsame Finanzen, Kinderdepot, Absicherung, Eigenheim und Familienvorteile zusammen.",
    text: "Zwischen Frühstück, Kita und dem Traum vom eigenen Zuhause. Organisiere das Geld gemeinsam und schaffe mehr Zeit für euer Leben.",
    action: { label: "Familienbanking entdecken", href: links.everyday }, heading: "Viele Pläne. Ein guter Überblick.",
    intro: "Family Life verbindet gemeinsame Ausgaben, eigene Rücklagen und den Vermögensaufbau für deine Kinder. Für jede Familie sieht der passende Plan anders aus.",
    features: [
      { title: "Gemeinsame Finanzen organisieren", text: "Nutze ein Gemeinschaftskonto für laufende Ausgaben und behalte getrennte Rücklagen für Notfälle. Klärt zusammen, welche Risiken ihr absichern wollt." },
      { title: "Für Kinder vorsorgen", text: "Mit Kinderkonto, Sparzielen und JuniorDepot kannst du finanzielle Bildung und langfristigen Vermögensaufbau verbinden." },
      { title: "Platz für mehr", text: "Prüfe, wie ein Eigenheim in euer Budget passt. Peoples Home ist exklusiv für Mitglieder. Das Vorteilsbudget zeigt beispielhaft, wie ihr Familienangebote wählen könnt." },
    ],
    related: [{ label: "Peoples Kids", href: links.kids }, { label: "Peoples Home", href: links.home }, { label: "Vorteile für Familien", href: links.membership + "#vorteilsbudget" }],
  },
  best: {
    label: "Best Life", title: "Das Beste kommt noch.", image: "best", theme: "lavender", section: "Life",
    description: "Best Life begleitet Ruhestand, Vermögensanlage, Reisen, Modernisierung und Vermögensübertragung mit persönlicher Beratung.",
    text: "Mehr Zeit für deine Ideen. Mehr Freiheit für deine Entscheidungen. Mach dein Vermögen fit für das, worauf du dich freust.",
    action: { label: "Ruhestand und Vermögen planen", href: links.future }, heading: "Dein nächstes Kapitel bestimmst du.",
    intro: "Best Life richtet sich an Menschen, die ihre Möglichkeiten für die nächsten Jahre bewusst gestalten. Das kann vor, während oder nach dem Berufsleben sein.",
    features: [
      { title: "Vorfreude in einen Plan verwandeln", text: "Plane verfügbare Mittel für Reisen, Hobbys und Alltag. Besprich mit Invest Personal, wie viel du investiert halten willst und welche Rücklage dir Sicherheit gibt." },
      { title: "Dein Zuhause weiterdenken", text: "Plane ein energieeffizientes oder komfortableres Zuhause. Als Mitglied kannst du das Modernisierungskonzept von Peoples Home kennenlernen." },
      { title: "Weitergeben, was du aufgebaut hast", text: "Mit Peoples Future bereitest du Fragen zu Schenkungen, Erbe und Vermögensübergang für die Gespräche mit deiner Familie und Fachleuten vor." },
    ],
    related: [{ label: "Invest Personal", href: links.personal }, { label: "Modernisierung", href: links.home }, { label: "Peoples Future", href: links.future }],
  },
};

export const membershipBenefits: Feature[] = [
  { title: "Financial Benefits", text: "Im Modell können Guthabenzinsboni, günstigere Bankleistungen, Depotvorteile und exklusive Produkte wie Peoples Home dazugehören." },
  { title: "Everyday Benefits", text: "Wähle passende Vorteile rund um Mobilität, den gemeinsamen Einkauf, Fitness und Sport." },
  { title: "Life Benefits", text: "Plane Vorteile für Familie, Reisen, Kultur und besondere Gelegenheiten mit einem persönlichen Jahresbudget." },
  { title: "Community", text: "Triff andere Mitglieder bei Veranstaltungen, lerne mehr über Geld und profitiere perspektivisch von regionalen und überregionalen Partnerangeboten." },
  { title: "Ownership", text: "Beteilige dich am Geschäftsguthaben, stimme mit und kannst bei entsprechendem Beschluss eine Dividende erhalten." },
];
