import { notFound } from "next/navigation";
import { AboutPage, DemoPage, DetailPage, HelpPage, LegalPage, MembershipPage, OverviewPage } from "@/components/pages";
import { routes } from "@/lib/routes";
import { metadata } from "@/lib/site";

type Props = { params: Promise<{ slug: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(routes).map(route => ({ slug: route.split("/").filter(Boolean) }));
}

export async function generateMetadata({ params }: Props) {
  const route = `/${(await params).slug.join("/")}/`;
  const page = routes[route];
  if (!page) notFound();
  return metadata(page.title, page.description, route, page.image);
}

export default async function ContentPage({ params }: Props) {
  const page = routes[`/${(await params).slug.join("/")}/`];
  if (!page) notFound();
  switch (page.kind) {
    case "detail": return <DetailPage detail={page.content} />;
    case "overview": return <OverviewPage type={page.content} />;
    case "membership": return <MembershipPage />;
    case "about": return <AboutPage />;
    case "help": return <HelpPage />;
    case "open":
    case "login": return <DemoPage type={page.kind} />;
    case "legal":
    case "privacy": return <LegalPage type={page.kind} />;
  }
}
