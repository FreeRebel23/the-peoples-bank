import { links } from "./site";
import { euro, percent } from "./format";
import { lifeTerms, productTerms } from "./terms.mjs";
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
  lifeBenefits?: { title: string; items: (Feature & { id: string; action: Action })[] };
};

type Audience = Detail & { teaser: string; lifeBenefits: NonNullable<Detail["lifeBenefits"]> };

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
    action: { label: "Konto eröffnen", href: links.open },
    heading: "Dein Alltag. Ein Konto.",
    intro: "Mach Everyday zu deinem Hauptkonto. Nutze dein Gehalt für Fixkosten, Sparziele und gemeinsame Ausgaben. Als Mitglied erhältst du mit regelmäßigem Gehaltseingang ein zusätzliches Vorteilsbudget.",
    features: [
      { title: "Zahlen, wie du willst", text: "Mit der Debitkarte, Apple Pay oder Google Pay bezahlst du online und unterwegs. In der App passt du Kartenlimits an und sperrst deine Karte bei Bedarf." },
      { title: "Geld in Echtzeit", text: "Überweise in Echtzeit, richte Daueraufträge ein und sieh Einnahmen, Fixkosten und Ausgaben in deiner Finanzübersicht." },
      { title: "Sparen, wenn es passt", text: "Lege nach Gehaltseingang automatisch etwas für Rücklagen zurück oder runde Kartenzahlungen auf. Du behältst die Kontrolle über deine Sparregeln." },
      { title: "Gemeinsam haushalten", text: "Ein separates Gemeinschaftskonto hält Miete, Einkäufe und Familienausgaben übersichtlich. Dein persönliches Konto bleibt daneben bestehen." },
      { title: "Digital starten", text: "Konto auswählen, Identität bestätigen und Karte in der App verwalten. Die Kontoeröffnung läuft digital." },
    ],
    related: [{ label: "Rücklagen mit Peoples Cash", href: links.cash }, { label: "Vorteile der Membership", href: links.membership }, { label: "Finanzen für Familien", href: links.family }],
  },
  cash: {
    label: "Peoples Cash", title: "Park dein Geld nicht. Lass es arbeiten.", image: "cash", theme: "peach", section: "Invest & Save",
    description: "Mit Peoples Cash bekommst du Zinsen auf deine Rücklage und kannst jederzeit darauf zugreifen. Mit verknüpftem Depot bezahlst du Wertpapierkäufe direkt aus deinem Guthaben.",
    text: "Deine Rücklage bringt dir Zinsen und bleibt verfügbar. Wenn du eine Anlagechance nutzen willst, steht dein Geld bereit.",
    action: { label: "Peoples Cash eröffnen", href: links.open }, heading: "Dein Geld bleibt griffbereit.",
    intro: "Leg Geld für die nächste Reise oder eine unerwartete Rechnung zurück. Wenn du später ETFs oder Aktien kaufen willst, kannst du direkt aus deinem Cash-Guthaben bezahlen. Dafür verbindest du Peoples Cash mit deinem Depot.",
    features: [
      { title: "Zinsen auf deine Rücklage", text: "Dein Guthabenzins folgt dem EZB-Einlagensatz. Mit Member+ und Signature bekommst du einen Aufschlag auf den Basiszins." },
      { title: "Bei Bedarf zurück aufs Alltagskonto", text: "Wenn du Geld brauchst, überträgst du es von Peoples Cash auf dein Everyday-Konto." },
      { title: "Verkaufserlöse weiter nutzen", text: "Erlöse aus Wertpapierverkäufen fließen auf Peoples Cash. Dort stehen sie dir für deine nächsten Pläne zur Verfügung." },
      { title: "Heute sparen, später entscheiden", text: "Peoples Cash kannst du auch ohne Depot nutzen. Wenn du investieren willst, hast du die Wahl zwischen Invest Direct und Invest Personal." },
    ],
    related: [{ label: "Invest Direct entdecken", href: links.direct }, { label: "Invest Personal entdecken", href: links.personal }],
  },
  direct: {
    label: "Peoples Invest Direct", title: "Dein Geld. Deine Entscheidungen.", image: "direct", theme: "sage", section: "Invest & Save",
    description: "Mit Peoples Invest Direct investierst du selbstständig in Aktien, ETFs und Fonds. Mit meinDepot Neo, Sparplänen und Peoples Cash.",
    text: "Du hast eigene Anlageideen? Handle Aktien, ETFs und Fonds, setze Sparpläne auf und triff deine Entscheidungen selbst.",
    action: { label: "Depot eröffnen", href: links.open }, heading: "Ein Depot für deinen eigenen Plan.",
    intro: `Invest Direct ist dein Depot für selbstständige Anlageentscheidungen. Das zugrunde liegende Depot ist ${productTerms.direct.underlyingProduct}. Du richtest Sparpläne ein, erteilst Onlineorders und behältst dein Portfolio digital im Blick.`,
    features: [
      { title: "Dein Anlageuniversum", text: "Kombiniere Aktien, ETFs und Fonds. Mit Wertpapiersparplänen kannst du regelmäßig investieren und die Rate an deinen Alltag anpassen." },
      { title: "Digitaler Depotstart", text: `Ab ${productTerms.direct.minimumAge} Jahren kannst du online ein Einzeldepot für dein eigenes Privatvermögen eröffnen. Peoples Cash dient als Verrechnungskonto. Deine Depotdokumente erhältst du im elektronischen Postfach.` },
      { title: "Transparente Kosten", text: "Bei Best Execution richtet sich die Wahl des Handelsplatzes nach den Ausführungsgrundsätzen. Wenn du einen Handelsplatz vorgibst, gilt ein anderes Orderentgelt. Vor der Order siehst du die Gesamtkosten." },
    ],
    note: "Wertpapiere können im Wert schwanken. Verluste bis zum Totalverlust sind je nach Produkt möglich. Vergangene Wertentwicklung sagt keine zukünftigen Erträge voraus.",
    related: [{ label: "Peoples Cash verstehen", href: links.cash }, { label: "Persönliche Anlageberatung", href: links.personal }, { label: "Investieren zum Berufseinstieg", href: links.young }],
  },
  personal: {
    label: "Peoples Invest Personal", title: "Deine Zukunft verdient mehr als einen Algorithmus.", image: "personal", theme: "lavender", section: "Invest & Save",
    description: "Peoples Invest Personal verbindet digitale Betreuung mit persönlicher Anlageberatung, Vermögensplanung und Altersvorsorge.",
    text: "Sprich über deine Ziele, deine Rücklagen und dein Gefühl für Risiko. Entwickle daraus einen Anlageplan, den du verstehst und digital im Blick behältst.",
    action: { label: "Ablauf der Beratung ansehen", href: links.help + "#beratung" }, heading: "Wir fangen mit deinen Zielen an.",
    intro: "Im Erstgespräch klärst du, was du erreichen möchtest. Daraus entwickelst du mit deiner Beratung eine Anlagestrategie und entscheidest selbst, ob du sie mit einem Depot umsetzt.",
    features: [
      { title: "Echte Zeit für deine Fragen", text: "Im Gespräch klärt ihr Anlass, Zeithorizont, finanzielle Situation und Risikobereitschaft. Daraus entwickelt ihr eine individuelle Strategie." },
      { title: "Mehr als Wertpapiere", text: "Plane langfristigen Vermögensaufbau und Altersvorsorge gemeinsam. Bei wichtigen Veränderungen kannst du die Strategie neu ausrichten." },
      { title: "Digital begleitet", text: "Über Peoples Cash hältst du Rücklagen bereit und rechnest Wertpapierkäufe und -verkäufe ab. Du siehst deine Anlage im digitalen Bereich und kannst persönlich Rücksprache halten." },
    ],
    note: "Wertpapierkurse schwanken. Du kannst einen Teil des investierten Geldes verlieren.",
    related: [{ label: "Ruhestand mit Peoples Future", href: links.future }, { label: "Selbst investieren", href: links.direct }],
  },
  home: {
    ...campaigns.home, section: "Home", title: "Mach’s zu deinem.",
    description: "Peoples Home begleitet Mitglieder beim Kauf, Bau, Modernisieren und bei der Anschlussfinanzierung. Ein Geschäftsanteil genügt für den Zugang.",
    text: "Dein erstes Zuhause. Mehr Platz. Weniger Energieverbrauch. Plane mit uns, was du aus deinen vier Wänden machen willst.",
    action: { label: "Finanzierungsgespräch vorbereiten", href: links.help + "#finanzierung" },
    heading: "Was hast du vor?",
    intro: "Baufinanzierungen sind exklusiv für Mitglieder. Ein Geschäftsanteil genügt grundsätzlich für den Zugang. Dein Zinssatz und die Kreditentscheidung hängen unter anderem von deinem Eigenkapital, dem Objekt und deiner Kreditwürdigkeit ab.",
    features: [
      { title: "Kaufen oder neu bauen", text: "Plane Kaufpreis oder Baukosten, Nebenkosten, Eigenkapital und eine Monatsrate, die auch Spielraum für deinen Alltag lässt." },
      { title: "Anschlussfinanzierung", text: "Kläre vor Ablauf der Zinsbindung, wie viel Restschuld bleibt und welche Laufzeit und Tilgung zu deinen nächsten Jahren passen." },
      { title: "Modernisieren und Energie sparen", text: "Ordne deine Vorhaben nach Kosten und Priorität. In der Beratung besprecht ihr, wie sich energetische Maßnahmen und mögliche Fördermittel einplanen lassen." },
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
      { title: "Kinderkonto und Sparziele", text: "Taschengeld eingehen lassen, ein Ziel aussuchen und selbst den Fortschritt sehen. Erziehungsberechtigte eröffnen das Kinderkonto und begleiten den Umgang mit Taschengeld und Sparzielen." },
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

const { young, family, best } = lifeTerms;

export const audiences = {
  young: {
    label: "Young Life", title: "Große Pläne. Kleines Budget. Na und?", image: "young", theme: "sage", section: "Life",
    description: `Young Life bietet Everyday für ${euro(0)} bis einschließlich ${young.freeUntilAge} Jahre, ${euro(young.etfStarterCredit)} Startguthaben für einen ETF-Sparplan nach ${young.etfRequiredMonths} Sparraten und ein Geldstart-Gespräch.`,
    text: "Erstes Gehalt, eigene Wohnung, raus in die Welt. Bring dein Geld in Form und mach Platz für deine Pläne.",
    teaser: `${euro(0)} Kontoführung bis einschließlich ${young.freeUntilAge} Jahre. Dazu ${euro(young.etfStarterCredit)} Startguthaben für deinen ETF-Sparplan.`,
    action: { label: "Young Life Vorteile ansehen", href: "#leistungen" }, heading: "Fang da an, wo du gerade bist.",
    intro: "Young Life begleitet den Start in die finanzielle Unabhängigkeit. Entscheidend ist, was du vorhast.",
    lifeBenefits: {
      title: "Mehr Spielraum für deinen Start.",
      items: [
        {
          id: "startvorteil", title: `Everyday für ${euro(0)} bis einschließlich ${young.freeUntilAge}`,
          text: `Von ${productTerms.direct.minimumAge} bis einschließlich ${young.freeUntilAge} Jahre kostet dein Peoples Everyday Konto ${euro(0)} Kontoführung – ohne Mindestgehaltseingang und ohne Ausbildungs- oder Studiennachweis. Ab dem 31. Lebensjahr gelten die regulären Everyday-Konditionen.`,
          action: { label: "Peoples Everyday ansehen", href: links.everyday },
        },
        {
          id: "etf-startguthaben", title: `${euro(young.etfStarterCredit)} Startguthaben für deinen ETF-Sparplan`,
          text: `Eröffnest du als Young-Life-Kundin oder -Kunde dein erstes Invest-Direct-Depot mit aktivem Everyday-Konto, bekommst du ${euro(young.etfStarterCredit)} Startguthaben in einen ETF-Sparplan deiner Wahl. Voraussetzung sind mindestens ${young.etfRequiredMonths} ausgeführte monatliche Sparraten von je mindestens ${euro(young.etfMonthlyMinimum)}. Die Gutschrift erfolgt nach der ${young.etfRequiredMonths}. ausgeführten Sparrate.`,
          action: { label: "Peoples Invest Direct ansehen", href: links.direct },
        },
        {
          id: "geldstart", title: `${young.moneyStartMinutes} Minuten für deinen Geldstart`,
          text: `Einmalig bekommst du ein Gespräch für ${euro(0)}. Du gehst mit einem Monatsbudget, einer Rücklagenrate für Peoples Cash und einem klaren Plan für deinen ersten ETF-Sparplan heraus.`,
          action: { label: "Rücklagen mit Peoples Cash", href: links.cash },
        },
      ],
    },
    features: [
      { title: "Vom ersten Gehalt zur ersten Rücklage", text: "Verschaffe dir mit Everyday einen Überblick über Miete, Fixkosten und Freizeit. Lege nach dem Gehalt automatisch Geld für Kaution, Reisen oder unerwartete Ausgaben zurück." },
      { title: "Investieren lernen", text: "Verstehe, wie ETFs, Streuung und Schwankungen zusammenhängen. Wenn du selbst entscheiden willst, kannst du mit Invest Direct einen Sparplan nach deinen Möglichkeiten planen." },
      { title: "Mit einem Anteil einsteigen", text: "Entdecke, welche Events, Bildungsangebote und Mitbestimmungsrechte dir die Membership eröffnet und welches Risiko ein Geschäftsanteil trägt." },
    ],
    related: [{ label: "Invest Direct", href: links.direct }, { label: "Membership-Einstieg", href: links.membership }, { label: "Flexible Rücklage", href: links.cash }],
  },
  family: {
    label: "Family Life", title: "Kleine Menschen. Große Zukunft.", image: "family", theme: "peach", section: "Life",
    description: `Family Life bietet den Familybonus von ${percent(family.familyBonusRate, 2)} p. a. der Finanzierungssumme als Sparzuschuss, ${euro(family.starterCredit)} Startguthaben fürs JuniorDepot und einen jährlichen Finanzcheck.`,
    text: "Zwischen Frühstück, Kita und dem Traum vom eigenen Zuhause. Organisiere das Geld gemeinsam und schaffe mehr Zeit für euer Leben.",
    teaser: `Familybonus von ${percent(family.familyBonusRate, 2)} p. a. auf die Baufinanzierung in deinen Sparplan. Dazu ${euro(family.starterCredit)} fürs JuniorDepot und jährlicher Finanzcheck.`,
    action: { label: "Family Life Vorteile ansehen", href: "#leistungen" }, heading: "Viele Pläne. Ein guter Überblick.",
    intro: "Family Life verbindet gemeinsame Ausgaben, eigene Rücklagen und den Vermögensaufbau für deine Kinder. Für jede Familie sieht der passende Plan anders aus.",
    lifeBenefits: {
      title: "Mehr für euer Familienbudget.",
      items: [
        {
          id: "familybonus", title: `Familybonus: ${percent(family.familyBonusRate, 2)} p. a. in deinen Sparplan`,
          text: `Als Mitglied mit einer Peoples Home Baufinanzierung erhältst du während der ersten Zinsbindung jährlich ${percent(family.familyBonusRate, 2)} der ursprünglichen Finanzierungssumme als monatlichen Zuschuss in einen Sparplan deiner Wahl – zum Beispiel in einen Bausparvertrag oder einen Fondssparplan im UnionDepot Komfort. Bei ${euro(family.familyBonusExampleLoan)} Finanzierungssumme und ${family.familyBonusExampleYears} Jahren Zinsbindung sind das ${euro(family.familyBonusExampleMonthly)} im Monat und ${euro(family.familyBonusExampleTotal)} insgesamt. Der Bonus ist ein freiwilliger Mitgliedervorteil ohne Abschlusszwang für das Sparprodukt und läuft, solange Finanzierung und Sparplan bestehen.`,
          action: { label: "Peoples Home ansehen", href: links.home },
        },
        {
          id: "junior-startguthaben", title: `${euro(family.starterCredit)} Startguthaben fürs JuniorDepot`,
          text: `Für das erste JuniorDepot deines Kindes gibt es einmalig ${euro(family.starterCredit)}. Voraussetzung sind ${family.requiredSavingsRuns} ausgeführte monatliche ETF-Sparraten von je mindestens ${euro(productTerms.kids.monthlySavingsMinimum)} in den ersten ${family.savingsWindowMonths} Monaten. Das Startguthaben geht auf das zum JuniorDepot gehörende Konto und gehört deinem Kind.`,
          action: { label: "JuniorDepot bei Peoples Kids", href: links.kids },
        },
        {
          id: "familien-finanzcheck", title: `${family.financeCheckMinutes} Minuten Familien-Finanzcheck`,
          text: `Mit einem Gemeinschaftskonto, JuniorDepot oder einer Peoples Home Finanzierung bekommt ihr pro Familie und Kalenderjahr einen Finanzcheck für ${euro(0)}. Ihr geht mit einer Übersicht über gemeinsame Fixkosten, Rücklagen und Sparraten für eure Kinder nach Hause.`,
          action: { label: "Peoples Kids ansehen", href: links.kids },
        },
      ],
    },
    features: [
      { title: "Gemeinsame Finanzen organisieren", text: "Nutze ein Gemeinschaftskonto für laufende Ausgaben und behalte getrennte Rücklagen für Notfälle. Klärt zusammen, welche Risiken ihr absichern wollt." },
      { title: "Für Kinder vorsorgen", text: "Mit Kinderkonto, Sparzielen und JuniorDepot kannst du finanzielle Bildung und langfristigen Vermögensaufbau verbinden." },
      { title: "Platz für mehr", text: "Prüfe, wie ein Eigenheim in euer Budget passt. Peoples Home ist exklusiv für Mitglieder. Über euer Vorteilsbudget könnt ihr auch Eintritt für Zoo, Museum oder Theater abrechnen." },
    ],
    related: [{ label: "Peoples Kids", href: links.kids }, { label: "Peoples Home", href: links.home }, { label: "Vorteile für Familien", href: links.membership + "#vorteilsbudget" }],
  },
  best: {
    label: "Best Life", title: "Das Beste kommt noch.", image: "best", theme: "lavender", section: "Life",
    description: `Best Life stellt die GoldCard mit ${best.goldCardInsuranceCount} Reiseversicherungen für ${euro(best.goldCardAnnualFee)} mit umsatzabhängiger Rückerstattung in den Fokus – plus jährlichen Ruhestandscheck und bis zu ${euro(best.energyAdviceReimbursement)} zur Energieberatung.`,
    text: "Mehr Zeit für deine Ideen. Mehr Freiheit für deine Entscheidungen. Mach dein Vermögen fit für das, worauf du dich freust.",
    teaser: `GoldCard mit ${best.goldCardInsuranceCount} Reiseversicherungen für ${euro(best.goldCardAnnualFee)} und umsatzabhängiger Rückerstattung. Dazu Ruhestandscheck und Energieberatungs-Zuschuss.`,
    action: { label: "Best Life Vorteile ansehen", href: "#leistungen" }, heading: "Dein nächstes Kapitel bestimmst du.",
    intro: "Best Life richtet sich an Menschen, die ihre Möglichkeiten für die nächsten Jahre bewusst gestalten. Das kann vor, während oder nach dem Berufsleben sein.",
    lifeBenefits: {
      title: "Gute Pläne für die nächsten Jahre.",
      items: [
        {
          id: "goldcard-reiseschutz", title: `GoldCard mit ${best.goldCardInsuranceCount} Reiseversicherungen für ${euro(best.goldCardAnnualFee)}`,
          text: `Mit der goldenen Kreditkarte (Mastercard oder Visa) reist du mit Auslandsreise-Krankenversicherung inklusive Rücktransport, Reiserücktrittskosten-Versicherung, Auslands-Schutzbrief, Verkehrsmittel-Unfallversicherung und Reise-Service-Versicherung. Die Jahresgebühr beträgt ${euro(best.goldCardAnnualFee)} mit umsatzabhängiger Rückerstattung: 50 % ab ${euro(best.goldCardHalfRefundSpend)} und 100 % ab ${euro(best.goldCardFullRefundSpend)} Jahresumsatz.`,
          action: { label: "Karten & Everyday ansehen", href: links.everyday },
        },
        {
          id: "ruhestandscheck", title: `${best.retirementCheckMinutes} Minuten Ruhestandscheck pro Jahr`,
          text: `Liegt dein Ruhestand in den nächsten ${best.yearsToRetirement} Jahren oder hat er schon begonnen? Einmal pro Kalenderjahr besprichst du für ${euro(0)} mit Peoples Future, wie viel du monatlich brauchst, welche Rücklage du behältst und welche Entnahmen du planen kannst.`,
          action: { label: "Peoples Future ansehen", href: links.future },
        },
        {
          id: "modernisierungszuschuss", title: `Bis zu ${euro(best.energyAdviceReimbursement)} für die Energieberatung`,
          text: `Als Mitglied bekommst du für ein mit Peoples Home modernisiertes Objekt einmalig bis zu ${euro(best.energyAdviceReimbursement)} Beratungskosten erstattet. Die Energieberatung muss dasselbe Objekt betreffen. Die Erstattung erfolgt gegen Rechnung, sobald die Modernisierungsfinanzierung ausgezahlt ist.`,
          action: { label: "Modernisieren mit Peoples Home", href: links.home },
        },
      ],
    },
    features: [
      { title: "Vorfreude in einen Plan verwandeln", text: "Plane verfügbare Mittel für Reisen, Hobbys und Alltag. Besprich mit Invest Personal, wie viel du investiert halten willst und welche Rücklage dir Sicherheit gibt." },
      { title: "Dein Zuhause weiterdenken", text: "Plane ein energieeffizientes oder komfortableres Zuhause. Als Mitglied kannst du deine Modernisierung mit Peoples Home finanzieren." },
      { title: "Weitergeben, was du aufgebaut hast", text: "Mit Peoples Future bereitest du Fragen zu Schenkungen, Erbe und Vermögensübergang für die Gespräche mit deiner Familie und Fachleuten vor." },
    ],
    related: [{ label: "Invest Personal", href: links.personal }, { label: "Modernisierung", href: links.home }, { label: "Peoples Future", href: links.future }],
  },
} satisfies Record<string, Audience>;

export const audienceTiles = (["young", "family", "best"] as const).map(key => {
  const audience = audiences[key];
  return { ...audience, text: audience.teaser, action: { label: `${audience.label} entdecken`, href: links[key] } };
});
