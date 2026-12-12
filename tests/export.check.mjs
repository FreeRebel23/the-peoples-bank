import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { resolve, extname } from "node:path";
import { test } from "node:test";
import { tiers } from "../lib/membership.mjs";
import { cashRate, productTerms } from "../lib/terms.mjs";

const root = resolve("out");
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
const origin = new URL(process.env.NEXT_PUBLIC_SITE_ORIGIN || "http://localhost:3000").origin;
const site = origin + base;
const sitemap = await readFile(resolve(root, "sitemap.xml"), "utf8");
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url);
const pages = new Map(await Promise.all(urls.map(async url => {
  assert.ok(url.startsWith(site + "/"), url);
  const route = url.slice(site.length);
  return [route, await readFile(resolve(root, "." + route, "index.html"), "utf8")];
})));
const stripBase = pathname => {
  assert.ok(pathname.startsWith(base + "/"), pathname);
  return pathname.slice(base.length);
};
const extract = (text, pattern) => [...text.matchAll(pattern)].map(([, value]) => value);

test("Sitemap includes every public route and robots references the same origin", async () => {
  const expected = [
    "/", "/banking/", "/banking/peoples-everyday/", "/invest-save/", "/invest-save/peoples-cash/",
    "/invest-save/peoples-invest-direct/", "/invest-save/peoples-invest-personal/", "/home/",
    "/life/", "/life/young-life/", "/life/family-life/", "/life/best-life/", "/life/peoples-kids/",
    "/life/peoples-future/", "/membership/", "/ueber-uns/", "/hilfe/", "/login/", "/konto-eroeffnen/",
    "/impressum/", "/datenschutz/",
  ];
  assert.equal(new Set(urls).size, urls.length);
  assert.deepEqual([...pages.keys()].sort(), expected.sort());
  const robots = await readFile(resolve(root, "robots.txt"), "utf8");
  assert.match(robots, /User-Agent: \*/);
  assert.ok(robots.includes(`Sitemap: ${site}/sitemap.xml`));
  assert.equal((await readFile(resolve(root, "healthz"), "utf8")).trim(), "ok");
});

test("Every public page has server-rendered German content and unique SEO metadata", () => {
  const titles = new Set();
  for (const [route, html] of pages) {
    assert.match(html, /<html lang="de">/, route);
    assert.equal(extract(html, /(<h1(?:\s[^>]*)?>)/g).length, 1, route);
    assert.match(html, /<main\b[^>]*\bid="inhalt"/, route);
    assert.match(html, /<meta name="description" content=".{40,}?"\/>/, route);
    assert.ok(html.includes(`<link rel="canonical" href="${site}${route}"`), route);
    assert.match(html, /<meta property="og:image" content="https?:\/\/[^"]+\.webp"/, route);
    assert.match(html, /application\/ld\+json/, route);
    const [title] = extract(html, /<title>(.*?)<\/title>/g);
    assert.ok(title && !titles.has(title), route);
    titles.add(title);
    assert.match(html, /Fiktive Bankdemo/, route);
  }
});

test("All internal links, fragments and responsive campaign images resolve from the export", async () => {
  for (const [route, html] of pages) {
    const anchors = extract(html, /<a\b[^>]*\bhref="([^"]+)"/g);
    for (const target of anchors) {
      const url = new URL(target.replaceAll("&amp;", "&"), site + route);
      if (url.origin !== origin) continue;
      const linkedRoute = stripBase(url.pathname);
      if (extname(linkedRoute)) {
        await stat(resolve(root, "." + linkedRoute));
        continue;
      }
      const linkedPage = pages.get(linkedRoute);
      assert.ok(linkedPage, `${route} → ${target}`);
      if (url.hash) assert.ok(linkedPage.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`), `${route} → ${target}`);
    }
    const images = extract(html, /(<img\b[^>]+>)/g);
    for (const tag of images) {
      assert.match(tag, /alt="[^"]{12,}"/);
      for (const src of extract(tag, /([^\s,="]+\.webp)/g)) {
        await stat(resolve(root, "." + stripBase(src)));
      }
    }
  }
});

test("Campaign claims, membership conditions and demo privacy are present in public HTML", () => {
  const claims = [
    "Dein Gehalt kann mehr.", "Dein Geld macht keine Pause.", "Park dein Geld nicht. Lass es arbeiten.",
    "Dein Geld. Deine Entscheidungen.", "Miete war gestern.", "Große Pläne. Kleines Budget. Na und?",
    "Kleine Menschen. Große Zukunft.", "Das Beste kommt noch.", "Warum nur Kunde sein?",
    "Andere haben Kunden. Wir haben Teilhaber.",
  ];
  claims.forEach(claim => assert.ok([...pages.values()].some(html => html.includes(claim)), claim));
  const membership = pages.get("/membership/");
  assert.match(membership, /Ein Mitglied, eine Stimme/);
  assert.match(membership, /risikotragendes Kapital/);
  assert.match(membership, /keiner gesetzlichen Einlagensicherung/);
  assert.match(pages.get("/home/"), /Baufinanzierungen sind exklusiv für Mitglieder/);
  assert.doesNotMatch(pages.get("/login/") + pages.get("/konto-eroeffnen/"), /<(input|form)\b/);
});

test("Product pages display concrete conditions and keep demo labels out of the commercial copy", () => {
  const interestRates = tiers.map(tier => new Intl.NumberFormat("de-DE", {
    minimumFractionDigits: 2, maximumFractionDigits: 2,
  }).format(cashRate(tier)));
  const conditions = [
    ["/banking/peoples-everyday/", ["1.000", "4,90", "30 "]],
    ["/invest-save/peoples-cash/", ["EZB-Einlagensatz", "0,1 Prozentpunkte", "0,25 Prozentpunkte", "50.000", ...interestRates]],
    ["/invest-save/peoples-invest-direct/", ["meinDepot Neo", "0,90", "0,25", "49,99", "GENO Broker"]],
    ["/invest-save/peoples-invest-personal/", ["30 Minuten Erstgespräch", "0,60", "0,15"]],
    ["/home/", ["10, 15 und 20 Jahren", "Sondertilgungen bis zu 5"]],
    ["/life/peoples-kids/", ["ab 7 Jahren", "ab der Geburt", "10 "]],
    ["/life/peoples-future/", ["60 Minuten Vorsorgegespräch"]],
    ["/membership/", ["60 ", "150 ", "350 ", "gegen Beleg", "Kalenderjahr", ...interestRates]],
  ];
  for (const [route, values] of conditions) {
    const main = pages.get(route).match(/<main\b[^>]*>(.*?)<\/main>/s)[1].replace(/<!--.*?-->/g, "").replaceAll(" ", " ");
    for (const value of values) assert.ok(main.includes(value), `${route} · ${value}`);
    assert.doesNotMatch(main, /beispielhaft|Demo-Zins|Demo-Modell|im Modell|Beispielbudget/i, route);
  }
  assert.ok(pages.get("/invest-save/peoples-cash/").includes(`dateTime="${productTerms.cash.benchmark.effectiveFrom}"`));
  assert.doesNotMatch(pages.get("/membership/"), /Orders pro Monat für|pro Einzelorder/);
  assert.match(pages.get("/impressum/"), /keine Bankgeschäfte abgewickelt/);
});

test("Peoples Cash explains access and depot settlement in customer language", () => {
  const html = pages.get("/invest-save/peoples-cash/");
  assert.match(html, /direkt aus deinem Cash-Guthaben bezahlen/);
  assert.match(html, /Erlöse aus Wertpapierverkäufen fließen auf Peoples Cash/);
  assert.match(html, /Peoples Cash kannst du auch ohne Depot nutzen/);
  assert.doesNotMatch(html, /Produktarchitektur|fühlt sich im Alltag wie flexibles Tagesgeld/);
});

test("Each Life page exposes its own benefits and eligibility in the static HTML", () => {
  const expected = [
    ["/life/young-life/", ["Everyday für 0 € bis einschließlich 30", "ohne Mindestgehaltseingang", "150 € Startguthaben", "24 ausgeführte monatliche Sparraten", "je mindestens 25 €", "30 Minuten"]],
    ["/life/family-life/", ["Familybonus: 0,10 % p. a.", "300.000 €", "25 € im Monat", "3.000 € insgesamt", "UnionDepot Komfort", "25 € Startguthaben", "6 ausgeführte monatliche ETF-Sparraten", "45 Minuten"]],
    ["/life/best-life/", ["GoldCard mit 5 Reiseversicherungen für 84 €", "Auslandsreise-Krankenversicherung", "Reiserücktrittskosten-Versicherung", "Auslands-Schutzbrief", "Verkehrsmittel-Unfallversicherung", "Reise-Service-Versicherung", "4.000 €", "8.000 €", "60 Minuten Ruhestandscheck pro Jahr", "bis zu 150 €"]],
  ];

  for (const [route, conditions] of expected) {
    const html = pages.get(route);
    const benefits = html.match(/<section\b[^>]*id="leistungen"[^>]*>(.*?)<\/section>/s)[1]
      .replace(/<!--.*?-->/g, "").replaceAll(" ", " ");
    assert.match(html, /href="#leistungen"/, route);
    assert.equal(extract(benefits, /(<h3>)/g).length, 3, route);
    for (const condition of conditions) assert.ok(benefits.includes(condition), `${route} · ${condition}`);
  }
});

test("Life benefits are discoverable from overviews and the relevant product terms", () => {
  for (const route of ["/", "/life/"]) {
    const html = pages.get(route).replace(/<!--.*?-->/g, "").replaceAll(" ", " ");
    assert.match(html, /0 € Kontoführung bis einschließlich 30 Jahre/);
    assert.match(html, /150 € Startguthaben/);
    assert.match(html, /Familybonus von 0,10 % p\. a\./);
    assert.match(html, /GoldCard mit 5 Reiseversicherungen für 84 €/);
  }
  const productLinks = [
    ["/banking/peoples-everyday/", "/life/young-life/#startvorteil"],
    ["/banking/peoples-everyday/", "/life/best-life/#goldcard-reiseschutz"],
    ["/invest-save/peoples-invest-direct/", "/life/young-life/#etf-startguthaben"],
    ["/home/", "/life/family-life/#familybonus"],
    ["/home/", "/life/best-life/#modernisierungszuschuss"],
    ["/life/peoples-kids/", "/life/family-life/#junior-startguthaben"],
    ["/life/peoples-future/", "/life/best-life/#ruhestandscheck"],
  ];
  for (const [route, target] of productLinks) {
    assert.ok(pages.get(route).includes(`href="${base}${target}"`), route);
  }
});
