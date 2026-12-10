import type { Metadata } from "next";
import { images, type ImageName } from "./images";

export const name = "The Peoples Bank";
export const origin = new URL(process.env.NEXT_PUBLIC_SITE_ORIGIN || "http://localhost:3000").origin;
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const path = (route: string) => route.startsWith("#") ? route : base + route;
export const absolute = (route: string) => origin + path(route);

export function metadata(title: string, description: string, route: string, image: ImageName = "hero"): Metadata {
  return {
    title: route === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical: absolute(route) },
    openGraph: {
      title, description, url: absolute(route), siteName: name,
      locale: "de_DE", type: "website",
      images: [{ url: absolute(`/images/${image}.webp`), alt: images[image].alt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [absolute(`/images/${image}.webp`)] },
  };
}

export const links = {
  banking: "/banking/",
  everyday: "/banking/peoples-everyday/",
  invest: "/invest-save/",
  cash: "/invest-save/peoples-cash/",
  direct: "/invest-save/peoples-invest-direct/",
  personal: "/invest-save/peoples-invest-personal/",
  home: "/home/",
  life: "/life/",
  young: "/life/young-life/",
  family: "/life/family-life/",
  best: "/life/best-life/",
  kids: "/life/peoples-kids/",
  future: "/life/peoples-future/",
  membership: "/membership/",
  about: "/ueber-uns/",
  help: "/hilfe/",
  login: "/login/",
  open: "/konto-eroeffnen/",
  legal: "/impressum/",
  privacy: "/datenschutz/",
} as const;

export const nav = [
  ["Banking", links.banking], ["Invest & Save", links.invest], ["Home", links.home],
  ["Life", links.life], ["Membership", links.membership],
] as const;

export const footNav = [
  { title: "Deine Bank", items: [["Gehaltskonto", links.everyday], ["Peoples Cash", links.cash], ["Invest Direct", links.direct], ["Invest Personal", links.personal], ["Baufinanzierung", links.home]] },
  { title: "Dein Leben", items: [["Young Life", links.young], ["Family Life", links.family], ["Best Life", links.best], ["Peoples Kids", links.kids], ["Peoples Future", links.future]] },
  { title: "The Peoples Bank", items: [["Membership", links.membership], ["Über uns", links.about], ["Hilfe & Kontakt", links.help], ["Login", links.login]] },
] as const;
