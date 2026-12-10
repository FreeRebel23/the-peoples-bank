import { Arrow, ButtonLink, CampaignBand, CampaignImage, CampaignTiles, Closing, TextLink } from "@/components/site";
import { audiences, campaigns, products } from "@/lib/content";
import { links, metadata as pageMetadata, path } from "@/lib/site";

const metadataHome = {
  title: "The Peoples Bank – Dein Geld. Deine Bank. Dein Anteil.",
  description: "Entdecke The Peoples Bank. Digitales Gehaltskonto, verzinstes Guthaben, Geldanlage, Wohnen und echte Teilhabe im Modell einer Genossenschaftsbank.",
};
export const metadata = pageMetadata(metadataHome.title, metadataHome.description, "/");

const life = [
  { ...audiences.young, text: "Erstes Gehalt, erste Wohnung, eigene Entscheidungen.", action: { label: "Young Life entdecken", href: links.young } },
  { ...audiences.family, text: "Gemeinsame Finanzen, Zeit für euch und Platz für große Träume.", action: { label: "Family Life entdecken", href: links.family } },
  { ...audiences.best, text: "Mehr Freiheit für all das, was du noch vorhast.", action: { label: "Best Life entdecken", href: links.best } },
];

const quickLinks = [
  { label: "Konto & Karte", hint: "Banking für jeden Tag", href: links.everyday },
  { label: "Sparen & Anlegen", hint: "Dein Geld in Bewegung", href: links.invest },
  { label: "Baufinanzierung", hint: "Dein Plan vom Eigenheim", href: links.home },
  { label: "Mitglied werden", hint: "Eine Bank, die dir mitgehört", href: links.membership },
];

export default function Home() {
  return (
    <>
      <section className="home-hero wrap">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true" />Deine digitale Genossenschaftsbank</p>
          <h1>Dein Geld.<br />Deine Bank.<br /><span>Dein Anteil.</span></h1>
          <p className="hero-subline">Banking, das zu deinem Leben passt.</p>
          <div className="hero-actions">
            <ButtonLink action={{ label: "Jetzt Konto eröffnen", href: links.open }} />
            <TextLink action={{ label: "Entdecke deine neue Bank", href: "#entdecken" }} />
          </div>
        </div>
        <div className="hero-media">
          <CampaignImage image="hero" eager />
        </div>
      </section>

      <nav className="quick-nav wrap" aria-label="Wichtige Angebote" id="entdecken">
        {quickLinks.map(link => (
          <a key={link.href} href={path(link.href)}>
            <span><strong>{link.label}</strong><small>{link.hint}</small></span><Arrow diagonal />
          </a>
        ))}
      </nav>

      <div className="editorial wrap">
        <div className="editorial-intro">
          <h2>Mehr aus deinem<br />Geld machen.</h2>
          <p>Alles für deinen finanziellen Alltag. Und für die Dinge, die du als Nächstes vorhast.</p>
        </div>
        <CampaignBand campaign={campaigns.everyday}>
          <ul className="inline-list"><li>Debitkarte & Wallet</li><li>Sparregeln</li><li>Echtzeitüberweisungen</li></ul>
        </CampaignBand>
        <CampaignBand campaign={campaigns.invest} reverse>
          <ul className="inline-list">
            {([["cash", links.cash], ["direct", links.direct], ["personal", links.personal]] as const).map(([key, href]) => (
              <li key={key}><a href={path(href)}>{products[key].label}</a></li>
            ))}
          </ul>
        </CampaignBand>
        <CampaignBand campaign={campaigns.home} />
      </div>

      <section className="life-feature wrap">
        <div className="editorial-intro">
          <div><p className="eyebrow">Peoples Life</p><h2>Das Leben hat viele Pläne.</h2></div>
          <p>Wo du gerade stehst, entscheidest du. Finde Banking für das, was dich jetzt bewegt.</p>
        </div>
        <CampaignTiles items={life} audience />
      </section>

      <div className="home-membership wrap"><CampaignBand campaign={campaigns.membership} reverse /></div>
      <Closing />
    </>
  );
}
