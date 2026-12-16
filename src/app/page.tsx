import type { Metadata } from "next";

import { Hero } from "@/components/sections/hero";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getSite } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, { ...site.pages.home.seo, path: "/" });
}

export default async function HomePage() {
  const [site, shared] = await Promise.all([getSite(), sharedSections()]);
  const { home } = site.pages;

  return (
    <SectionList
      order={home.sections}
      sections={{
        ...shared,
        hero: () => <Hero hero={home.hero} externalLabel={site.ui.externalLinkSuffix} />,
      }}
    />
  );
}
