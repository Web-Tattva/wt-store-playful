import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { Container, Section } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { SearchView } from "@/components/store/search-view";
import { getProducts, getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, { ...site.pages.search.seo, path: "/search" });
}

export default async function SearchPage() {
  const [site, products] = await Promise.all([getSite(), getProducts()]);
  const { search } = site.pages;

  return (
    <>
      <PageHeader
        title={search.header.title}
        subtitle={search.header.subtitle}
        breadcrumbLabel={site.ui.breadcrumb}
        breadcrumbs={[
          { name: site.ui.home, path: "/" },
          { name: search.header.title, path: "/search" },
        ]}
      />
      <Section>
        <Container>
          <SearchView products={products} ui={site.ui.store} />
        </Container>
      </Section>
      <JsonLd
        data={breadcrumbJsonLd(site, [
          { name: site.ui.home, path: "/" },
          { name: search.header.title, path: "/search" },
        ])}
      />
    </>
  );
}
