import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/features/json-ld";
import { Container, Grid, Image, Section } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { ProductCard } from "@/components/store/product-card";
import { getCollection, getCollections, getProductsByCollection, getSite } from "@/lib/data";
import { collectionPath, EMPTY_STATIC_PARAM, slugParams } from "@/lib/routes";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

export async function generateStaticParams() {
  const collections = await getCollections();
  return slugParams(collections.map((c) => c.slug));
}

export async function generateMetadata({
  params,
}: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (slug === EMPTY_STATIC_PARAM) return {};
  const [site, collection] = await Promise.all([getSite(), getCollection(slug)]);
  if (!collection) return {};
  return pageMetadata(site, {
    ...(collection.seo ?? { title: collection.title, description: collection.subtitle }),
    path: collectionPath(collection.slug),
  });
}

export default async function CollectionDetailPage({ params }: PageProps<"/collections/[slug]">) {
  const { slug } = await params;
  if (slug === EMPTY_STATIC_PARAM) notFound();

  const [site, collection, products] = await Promise.all([
    getSite(),
    getCollection(slug),
    getProductsByCollection(slug),
  ]);
  if (!collection) notFound();

  return (
    <>
      <PageHeader
        title={collection.title}
        subtitle={collection.subtitle}
        breadcrumbLabel={site.ui.breadcrumb}
        breadcrumbs={[
          { name: site.ui.home, path: "/" },
          { name: site.pages.collections.header.title, path: "/collections" },
          { name: collection.title, path: collectionPath(collection.slug) },
        ]}
      />

      <Section size="sm" tone="surface">
        <Container className="grid items-center gap-8 md:grid-cols-12">
          <div className="overflow-hidden rounded-lg border bg-card md:col-span-4">
            <Image
              image={collection.image}
              sizes="(max-width: 768px) 100vw, 320px"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <p className="text-base leading-relaxed text-muted-foreground md:col-span-8 md:text-lg">
            {collection.description}
          </p>
        </Container>
      </Section>

      <Section>
        <Container>
          <Grid cols={3}>
            {products.map((product) => (
              <ProductCard
                key={product.slug}
                product={product}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            ))}
          </Grid>
        </Container>
      </Section>

      <JsonLd
        data={breadcrumbJsonLd(site, [
          { name: site.ui.home, path: "/" },
          { name: site.pages.collections.header.title, path: "/collections" },
          { name: collection.title, path: collectionPath(collection.slug) },
        ])}
      />
    </>
  );
}
