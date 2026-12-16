import type { Metadata } from "next";

import { ContactForm } from "@/components/features/contact-form";
import { JsonLd } from "@/components/features/json-ld";
import { MapEmbed } from "@/components/features/map-embed";
import { Container, Section, SectionHeading } from "@/components/primitives";
import { ContactDetails } from "@/components/sections/contact-details";
import { PageHeader } from "@/components/sections/page-header";
import { getLegalPages, getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";
import { directionsHref, mapEmbedSrc } from "@/lib/site-utils";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, { ...site.pages.contact.seo, path: "/contact" });
}

export default async function ContactPage() {
  const [site, legalPages] = await Promise.all([getSite(), getLegalPages()]);
  const { contact } = site.pages;
  const privacyPage = legalPages.find((p) => p.key === "privacy");

  return (
    <>
      <PageHeader
        title={contact.header.title}
        subtitle={contact.header.subtitle}
        breadcrumbLabel={site.ui.breadcrumb}
        breadcrumbs={[
          { name: site.ui.home, path: "/" },
          { name: contact.header.title, path: "/contact" },
        ]}
      />

      <Section>
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <SectionHeading
              eyebrow={contact.form.eyebrow}
              title={contact.form.title}
              subtitle={contact.form.subtitle}
              align="left"
            />
            <ContactForm
              copy={site.ui.form}
              services={site.store.inquirySubjects.map((s) => ({ value: s, label: s }))}
              privacy={{
                label: site.ui.cookie.policyLink,
                href: privacyPage ? `/legal/${privacyPage.slug}` : null,
              }}
              endpoint={site.forms.endpoint}
            />
          </div>

          <div className="space-y-8 lg:col-span-5">
            <SectionHeading eyebrow={contact.info.eyebrow} title={contact.info.title} align="left" />
            <ContactDetails site={site} />
          </div>
        </Container>
      </Section>

      <Section tone="surface" size="sm">
        <Container className="space-y-6">
          <SectionHeading eyebrow={contact.map.eyebrow} title={contact.map.title} align="left" />
          <MapEmbed
            src={mapEmbedSrc(site)}
            title={site.ui.map.iframeTitle}
            loadLabel={site.ui.map.load}
            note={site.ui.map.note}
            directionsHref={directionsHref(site)}
            directionsLabel={site.ui.getDirections}
            externalLabel={site.ui.externalLinkSuffix}
          />
        </Container>
      </Section>

      <JsonLd
        data={breadcrumbJsonLd(site, [
          { name: site.ui.home, path: "/" },
          { name: contact.header.title, path: "/contact" },
        ])}
      />
    </>
  );
}
