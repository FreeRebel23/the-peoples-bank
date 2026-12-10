import { audiences, campaigns, products, type Detail } from "./content";
import type { ImageName } from "./images";
import { links } from "./site";

type Page = { title: string; description: string; image?: ImageName };
type Route = Page & (
  | { kind: "detail"; content: Detail }
  | { kind: "overview"; content: "banking" | "invest" | "life" }
  | { kind: "membership" | "about" | "help" | "open" | "login" | "legal" | "privacy" }
);

function detail(content: Detail): Route {
  return { kind: "detail", content, title: content.label, image: content.image, description: content.description };
}

export const routes: Readonly<Record<string, Route>> = {
  [links.banking]: { kind: "overview", content: "banking", title: "Banking", image: "everyday", description: products.everyday.description },
  [links.everyday]: detail(products.everyday),
  [links.invest]: { kind: "overview", content: "invest", title: "Invest & Save", image: "invest", description: campaigns.invest.text },
  [links.cash]: detail(products.cash),
  [links.direct]: detail(products.direct),
  [links.personal]: detail(products.personal),
  [links.home]: detail(products.home),
  [links.life]: { kind: "overview", content: "life", title: "Life", image: "family", description: "Banking für die Pläne deines Lebens. Entdecke Young Life, Family Life, Best Life, Peoples Kids und Peoples Future." },
  [links.young]: detail(audiences.young),
  [links.family]: detail(audiences.family),
  [links.best]: detail(audiences.best),
  [links.kids]: detail(products.kids),
  [links.future]: detail(products.future),
  [links.membership]: { kind: "membership", title: "Peoples Membership", image: "membership", description: "Werde Teilhaber im Modell von The Peoples Bank. Entdecke Stufen, Stimmrecht, Vorteile und den interaktiven Membership Builder." },
  [links.about]: { kind: "about", title: "Über uns", image: "hero", description: "The Peoples Bank verbindet digitales Banking, persönliche Beratung und genossenschaftliche Teilhabe in einem fiktiven Bankkonzept." },
  [links.help]: { kind: "help", title: "Hilfe & Kontakt", image: "personal", description: "Antworten zu Konto, Membership, Anlage und Finanzierung. Lerne beispielhafte Beratungsabläufe der fiktiven Bank kennen." },
  [links.open]: { kind: "open", title: "Konto eröffnen · Demo", description: "Probiere den Ablauf einer digitalen Kontoeröffnung für The Peoples Bank mit einem fiktiven Beispielprofil aus." },
  [links.login]: { kind: "login", title: "Login · Demo", description: "Öffne eine Banking-Beispielansicht mit fiktiven Daten. Für diese Demo brauchst du keine Zugangsdaten." },
  [links.legal]: { kind: "legal", title: "Impressum & Projektstatus", description: "Impressum und Informationen zum fiktiven Demonstrationsprojekt The Peoples Bank." },
  [links.privacy]: { kind: "privacy", title: "Datenschutz", description: "Informationen zu Formularen, Browserfunktionen und Hosting der Website von The Peoples Bank." },
};
