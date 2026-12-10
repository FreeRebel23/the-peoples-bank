import type { CSSProperties, ReactNode } from "react";
import { images, type ImageName } from "@/lib/images";
import type { Action, Campaign, Feature, Theme } from "@/lib/content";
import { footNav, links, name, nav, path } from "@/lib/site";

export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {diagonal ? <path d="M5 19 19 5M7 5h12v12" /> : <path d="M4 12h15m-6-6 6 6-6 6" />}
    </svg>
  );
}

export function Wordmark() {
  return (
    <a className="wordmark" href={path("/")} aria-label={name + " – Startseite"}>
      <svg className="brand-mark" viewBox="0 0 48 48" aria-hidden="true" fill="currentColor">
        <path d="M24 24C10 24 4 16 4 5c12 0 20 7 20 19Z" />
        <path d="M24 24C24 10 32 4 43 4c0 12-7 20-19 20Z" />
        <path d="M24 24c14 0 20 8 20 19-12 0-20-7-20-19Z" />
        <path d="M24 24c0 14-8 20-19 20 0-12 7-20 19-20Z" />
      </svg>
      <span>the peoples<br />bank<span className="wordmark-dot">.</span></span>
    </a>
  );
}

export function ButtonLink({ action, variant = "primary" }: { action: Action; variant?: "primary" | "outline" | "light" }) {
  return <a className={`button button--${variant}`} href={path(action.href)}>{action.label}<Arrow diagonal /></a>;
}

export function TextLink({ action }: { action: Action }) {
  return <a className="text-link" href={path(action.href)}>{action.label}<Arrow diagonal /></a>;
}

const openAccount = { label: "Konto eröffnen", href: links.open };

export function Header() {
  return (
    <>
      <a className="skip-link" href="#inhalt">Zum Inhalt springen</a>
      <header className="site-header">
        <div className="header-inner wrap">
          <Wordmark />
          <nav className="desktop-nav" aria-label="Hauptnavigation">
            {nav.map(([label, href]) => <a key={href} href={path(href)}>{label}</a>)}
          </nav>
          <div className="header-actions">
            <a className="utility-link" href={path(links.about)}>Über uns</a>
            <a className="utility-link" href={path(links.help)}>Hilfe</a>
            <a className="login-link" href={path(links.login)}>Login</a>
            <ButtonLink action={openAccount} />
          </div>
          <details className="mobile-nav">
            <summary><span>Menü</span><span className="menu-icon" aria-hidden="true" /></summary>
            <nav aria-label="Mobile Hauptnavigation">
              {nav.map(([label, href]) => <a key={href} href={path(href)}>{label}<Arrow diagonal /></a>)}
              <div className="mobile-utility">
                <a href={path(links.about)}>Über uns</a>
                <a href={path(links.help)}>Hilfe & Kontakt</a>
                <a href={path(links.login)}>Login</a>
              </div>
              <ButtonLink action={openAccount} />
            </nav>
          </details>
        </div>
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div><Wordmark /><p>Digital. Persönlich. Gemeinsam.</p></div>
          {footNav.map(group => (
            <nav key={group.title} aria-label={group.title}>
              <h2>{group.title}</h2>
              {group.items.map(([label, href]) => <a key={href} href={path(href)}>{label}</a>)}
            </nav>
          ))}
        </div>
        <div className="footer-bottom">
          <p>© The Peoples Bank · Fiktives Bankkonzept. Produkte und Konditionen zu Demozwecken.</p>
          <div><a href={path(links.legal)}>Impressum</a><a href={path(links.privacy)}>Datenschutz</a></div>
        </div>
      </div>
    </footer>
  );
}

export function CampaignImage({ image, eager = false, sizes = "(max-width: 720px) 100vw, 55vw" }: { image: ImageName; eager?: boolean; sizes?: string }) {
  const { alt, position } = images[image];
  return (
    <img
      className="campaign-image" alt={alt} src={path(`/images/${image}.webp`)}
      srcSet={`${path(`/images/${image}-720.webp`)} 720w, ${path(`/images/${image}.webp`)} 1440w`}
      sizes={sizes} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"}
      style={{ "--image-position": position } as CSSProperties}
    />
  );
}

export function Breadcrumb({ section, label }: { section: string; label: string }) {
  const parent = nav.find(([name]) => name === section);
  return (
    <nav className="breadcrumb wrap" aria-label="Brotkrumennavigation">
      <ol>
        <li><a href={path("/")}>Startseite</a></li>
        {parent && parent[0] !== label && <li><a href={path(parent[1])}>{section}</a></li>}
        <li aria-current="page">{label}</li>
      </ol>
    </nav>
  );
}

export function DetailHero({ campaign, section }: { campaign: Campaign; section: string }) {
  return (
    <>
      <Breadcrumb section={section} label={campaign.label} />
      <section className={`detail-hero wrap theme--${campaign.theme}${campaign.title.length > 32 ? " detail-hero--long" : ""}`}>
        <div className="detail-hero-copy">
          <p className="eyebrow">{campaign.label}</p>
          <h1>{campaign.title}</h1>
          <p className="lede">{campaign.text}</p>
          <ButtonLink action={campaign.action} variant={campaign.theme === "forest" ? "light" : "primary"} />
        </div>
        <div className="detail-hero-media"><CampaignImage image={campaign.image} eager /></div>
      </section>
    </>
  );
}

export function CampaignBand({ campaign, reverse = false, children }: { campaign: Campaign; reverse?: boolean; children?: ReactNode }) {
  return (
    <section className={`campaign-band theme--${campaign.theme}${reverse ? " campaign-band--reverse" : ""}`}>
      <div className="campaign-copy">
        <p className="eyebrow">{campaign.label}</p>
        <h2>{campaign.title}</h2>
        <p>{campaign.text}</p>
        {children}
        <ButtonLink action={campaign.action} variant={campaign.theme === "forest" ? "light" : "primary"} />
      </div>
      <div className="campaign-media"><CampaignImage image={campaign.image} /></div>
    </section>
  );
}

export function FeatureRows({ title, intro, features, children }: { title: string; intro: string; features: Feature[]; children?: ReactNode }) {
  return (
    <section className="feature-section wrap">
      <div className="section-lead"><h2>{title}</h2><p className="lede">{intro}</p>{children}</div>
      <dl className="feature-list">
        {features.map(({ title, text }) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}
      </dl>
    </section>
  );
}

export function CampaignTiles({ items, audience = false }: { items: Campaign[]; audience?: boolean }) {
  return (
    <div className={`tiles${audience ? " tiles--audience" : ""}`}>
      {items.map(item => (
        <article className={`tile theme--${item.theme}`} key={item.action.href + item.label}>
          <div className="tile-image"><CampaignImage image={item.image} sizes="(max-width: 640px) 94vw, (max-width: 900px) 48vw, 31vw" /></div>
          <div className="tile-copy">
            <p className="eyebrow">{item.label}</p>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <TextLink action={item.action} />
          </div>
        </article>
      ))}
    </div>
  );
}

export function Related({ items }: { items: Action[] }) {
  return (
    <section className="related wrap">
      <h2>Das könnte zu dir passen.</h2>
      <ul>{items.map(action => <li key={action.href}><TextLink action={action} /></li>)}</ul>
    </section>
  );
}

export function Closing({ title = "Bereit für eine andere Bank?", theme = "lime" }: { title?: string; theme?: Theme }) {
  return (
    <section className={`closing theme--${theme}`}>
      <div className="wrap">
        <div><h2>{title}</h2><p>Digital. Persönlich. Gemeinsam.</p></div>
        <ButtonLink action={{ label: "Jetzt loslegen", href: links.open }} variant={theme === "forest" ? "light" : "primary"} />
      </div>
    </section>
  );
}
