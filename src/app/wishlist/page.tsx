import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { Container, Section } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { WishlistView } from "@/components/store/wishlist-view";
import { getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, { ...site.pages.wishlist.seo, path: "/wishlist" });
}

export default async function WishlistPage() {
  const site = await getSite();
  const { wishlist } = site.pages;

  return (
    <>
      <PageHeader
        title={wishlist.header.title}
        subtitle={wishlist.header.subtitle}
        breadcrumbLabel={site.ui.breadcrumb}
        breadcrumbs={[
          { name: site.ui.home, path: "/" },
          { name: wishlist.header.title, path: "/wishlist" },
        ]}
      />
      <Section>
        <Container>
          <WishlistView copy={wishlist} />
        </Container>
      </Section>
      <JsonLd
        data={breadcrumbJsonLd(site, [
          { name: site.ui.home, path: "/" },
          { name: wishlist.header.title, path: "/wishlist" },
        ])}
      />
    </>
  );
}
