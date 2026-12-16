import type { Metadata } from "next";

import { Container, Section } from "@/components/primitives";
import { OrderSuccessView } from "@/components/store/order-success-view";
import { getSite } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, { ...site.pages.orderSuccess.seo, path: "/order-success" });
}

export default function OrderSuccessPage() {
  return (
    <Section>
      <Container>
        <OrderSuccessView />
      </Container>
    </Section>
  );
}
