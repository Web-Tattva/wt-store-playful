import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { Container, Section } from "@/components/primitives";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqList } from "@/components/sections/faq-list";
import { PageHeader } from "@/components/sections/page-header";
import { getFaqs, getSite } from "@/lib/data";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, { ...site.pages.faq.seo, path: "/faq" });
}

export default async function FaqPage() {
  const [site, faqs] = await Promise.all([getSite(), getFaqs()]);
  const { faq } = site.pages;
  const { cta } = site.blocks;

  return (
    <>
      <PageHeader
        title={faq.header.title}
        subtitle={faq.header.subtitle}
        breadcrumbLabel={site.ui.breadcrumb}
        breadcrumbs={[
          { name: site.ui.home, path: "/" },
          { name: faq.header.title, path: "/faq" },
        ]}
      />

      <Section>
        <Container>
          <FaqList faqs={faqs} />
        </Container>
      </Section>

      <Section tone="surface" size="sm">
        <Container>
          <CtaBand
            title={cta.title}
            subtitle={cta.subtitle}
            primary={cta.primary}
            secondary={cta.secondary}
            externalLabel={site.ui.externalLinkSuffix}
          />
        </Container>
      </Section>

      <JsonLd
        data={[
          breadcrumbJsonLd(site, [
            { name: site.ui.home, path: "/" },
            { name: faq.header.title, path: "/faq" },
          ]),
          faqJsonLd(faqs),
        ]}
      />
    </>
  );
}
