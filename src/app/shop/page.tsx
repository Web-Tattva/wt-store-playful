import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { Container, Section } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { ShopCatalog } from "@/components/store/shop-catalog";
import { getProducts, getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, { ...site.pages.shop.seo, path: "/shop" });
}

export default async function ShopPage() {
  const [site, products] = await Promise.all([getSite(), getProducts()]);
  const { shop } = site.pages;

  return (
    <>
      <PageHeader
        title={shop.header.title}
        subtitle={shop.header.subtitle}
        breadcrumbLabel={site.ui.breadcrumb}
        breadcrumbs={[
          { name: site.ui.home, path: "/" },
          { name: shop.header.title, path: "/shop" },
        ]}
      />

      <Section>
        <Container>
          <ShopCatalog products={products} perPage={shop.perPage} ui={site.ui.store} />
        </Container>
      </Section>

      <JsonLd
        data={breadcrumbJsonLd(site, [
          { name: site.ui.home, path: "/" },
          { name: shop.header.title, path: "/shop" },
        ])}
      />
    </>
  );
}
