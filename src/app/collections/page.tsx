import type { Metadata } from "next";
import Link from "next/link";

import { JsonLd } from "@/components/features/json-ld";
import { Container, Grid, Icon, Image, Section } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { getCollections, getSite } from "@/lib/data";
import { collectionPath } from "@/lib/routes";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, { ...site.pages.collections.seo, path: "/collections" });
}

export default async function CollectionsPage() {
  const [site, collections] = await Promise.all([getSite(), getCollections()]);
  const { collections: pageCopy } = site.pages;

  return (
    <>
      <PageHeader
        title={pageCopy.header.title}
        subtitle={pageCopy.header.subtitle}
        breadcrumbLabel={site.ui.breadcrumb}
        breadcrumbs={[
          { name: site.ui.home, path: "/" },
          { name: pageCopy.header.title, path: "/collections" },
        ]}
      />

      <Section>
        <Container>
          <Grid cols={2}>
            {collections.map((collection) => (
              <Link
                key={collection.slug}
                href={collectionPath(collection.slug)}
                className="group grid overflow-hidden rounded-lg border bg-card shadow-sm transition-shadow hover:shadow-md sm:grid-cols-2"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-surface">
                  <Image
                    image={collection.image}
                    sizes="(max-width: 640px) 100vw, 300px"
                    className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-between gap-4 p-6">
                  <div className="space-y-2">
                    <h2 className="font-heading text-2xl font-semibold group-hover:text-primary">
                      {collection.title}
                    </h2>
                    <p className="text-sm font-medium text-highlight">{collection.subtitle}</p>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {collection.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wider text-primary uppercase">
                    {site.ui.learnMore}
                    <Icon
                      name="arrow-right"
                      className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </Grid>
        </Container>
      </Section>

      <JsonLd
        data={breadcrumbJsonLd(site, [
          { name: site.ui.home, path: "/" },
          { name: pageCopy.header.title, path: "/collections" },
        ])}
      />
    </>
  );
}
