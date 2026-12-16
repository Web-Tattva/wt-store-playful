import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { Container, Heading, Image, Section } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { ValuesGrid } from "@/components/sections/values-grid";
import { getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, { ...site.pages.about.seo, path: "/about" });
}

export default async function AboutPage() {
  const [site, shared] = await Promise.all([getSite(), sharedSections()]);
  const { about } = site.pages;

  return (
    <>
      <PageHeader
        title={about.header.title}
        subtitle={about.header.subtitle}
        breadcrumbLabel={site.ui.breadcrumb}
        breadcrumbs={[
          { name: site.ui.home, path: "/" },
          { name: about.header.title, path: "/about" },
        ]}
      />

      <SectionList
        order={about.sections}
        sections={{
          ...shared,
          story: (ctx) => (
            <Section id={ctx.id} tone={ctx.tone} aria-labelledby={`${ctx.id}-heading`}>
              <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div className="space-y-5">
                  <Heading level={2} id={`${ctx.id}-heading`}>
                    {about.story.title}
                  </Heading>
                  {about.story.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="leading-relaxed text-muted-foreground">
                      {paragraph}
                    </p>
                  ))}
                </div>
                {about.story.image ? (
                  <div className="overflow-hidden rounded-lg border bg-card shadow-md">
                    <Image
                      image={about.story.image}
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="h-auto w-full object-cover"
                    />
                  </div>
                ) : null}
              </Container>
            </Section>
          ),
          values: (ctx) => (
            <Section id={ctx.id} tone={ctx.tone} aria-labelledby={`${ctx.id}-heading`}>
              <Container className="space-y-10">
                <Heading level={2} id={`${ctx.id}-heading`} className="text-center">
                  {about.values.title}
                </Heading>
                <ValuesGrid items={about.values.items} />
              </Container>
            </Section>
          ),
        }}
      />

      <JsonLd
        data={breadcrumbJsonLd(site, [
          { name: site.ui.home, path: "/" },
          { name: about.header.title, path: "/about" },
        ])}
      />
    </>
  );
}
