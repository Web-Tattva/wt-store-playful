import type { Metadata } from "next";

import { Container, Section } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { CheckoutView } from "@/components/store/checkout-view";
import { getSite } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, { ...site.pages.checkout.seo, path: "/checkout" });
}

export default async function CheckoutPage() {
  const site = await getSite();
  const { checkout } = site.pages;

  return (
    <>
      <PageHeader
        title={checkout.header.title}
        subtitle={checkout.header.subtitle}
        breadcrumbLabel={site.ui.breadcrumb}
        breadcrumbs={[
          { name: site.ui.home, path: "/" },
          { name: checkout.header.title, path: "/checkout" },
        ]}
      />
      <Section>
        <Container>
          <CheckoutView />
        </Container>
      </Section>
    </>
  );
}
