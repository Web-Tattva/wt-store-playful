import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { Button, Container, Grid, Icon, Section, SectionHeading } from "@/components/primitives";
import { ProductCard } from "@/components/store/product-card";
import type { Product, SectionCopy } from "@/lib/schema";

import type { SectionBaseProps } from "./types";

export function FeaturedProductsSection({
  id,
  tone = "default",
  copy,
  products,
  viewAllLabel,
  viewAllHref = "/shop",
}: SectionBaseProps & {
  copy: SectionCopy;
  products: Product[];
  viewAllLabel?: string;
  viewAllHref?: string;
}) {
  if (products.length === 0) return null;

  return (
    <Section id={id} tone={tone} aria-labelledby={`${id}-heading`}>
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            id={`${id}-heading`}
            eyebrow={copy.eyebrow}
            title={copy.title}
            subtitle={copy.subtitle}
            align="left"
          />
          {viewAllLabel ? (
            <Button asChild variant="outline" className="min-h-10 shrink-0">
              <Link href={viewAllHref}>
                {viewAllLabel}
                <Icon name="arrow-right" className="size-4" />
              </Link>
            </Button>
          ) : null}
        </div>

        <Grid cols={3} className="mt-12">
          {products.map((product, i) => (
            <Reveal key={product.slug} delay={i * 0.04}>
              <ProductCard
                product={product}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </Reveal>
          ))}
        </Grid>
      </Container>
    </Section>
  );
}
