import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/features/json-ld";
import { Container, Grid, Heading, Section } from "@/components/primitives";
import { ProductCard } from "@/components/store/product-card";
import { ProductDetailView } from "@/components/store/product-detail-view";
import { getCollection, getProduct, getProducts, getRelatedProducts, getSite } from "@/lib/data";
import { collectionPath, EMPTY_STATIC_PARAM, productPath, slugParams } from "@/lib/routes";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

export async function generateStaticParams() {
  const products = await getProducts();
  return slugParams(products.map((p) => p.slug));
}

export async function generateMetadata({
  params,
}: PageProps<"/product/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (slug === EMPTY_STATIC_PARAM) return {};
  const [site, product] = await Promise.all([getSite(), getProduct(slug)]);
  if (!product) return {};
  return pageMetadata(site, {
    ...(product.seo ?? { title: product.title, description: product.subtitle }),
    path: productPath(product.slug),
  });
}

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const { slug } = await params;
  if (slug === EMPTY_STATIC_PARAM) notFound();

  const [site, product] = await Promise.all([getSite(), getProduct(slug)]);
  if (!product) notFound();

  const [collection, related] = await Promise.all([
    getCollection(product.collection),
    getRelatedProducts(product, 3),
  ]);

  return (
    <>
      <Section size="sm">
        <Container className="space-y-8">
          <nav aria-label={site.ui.breadcrumb} className="text-xs text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="hover:text-foreground">
                  {site.ui.home}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              {collection ? (
                <>
                  <li>
                    <Link href={collectionPath(collection.slug)} className="hover:text-foreground">
                      {collection.title}
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                </>
              ) : null}
              <li className="font-medium text-foreground">{product.title}</li>
            </ol>
          </nav>

          <ProductDetailView
            product={product}
            storeConfig={site.store}
            storeUi={site.ui.store}
            whatsappDigits={site.contact.whatsapp}
            externalLabel={site.ui.externalLinkSuffix}
          />
        </Container>
      </Section>

      {related.length > 0 ? (
        <Section tone="surface">
          <Container className="space-y-8">
            <Heading level={2}>{site.ui.store.relatedTitle}</Heading>
            <Grid cols={3}>
              {related.map((item) => (
                <ProductCard
                  key={item.slug}
                  product={item}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              ))}
            </Grid>
          </Container>
        </Section>
      ) : null}

      <JsonLd
        data={breadcrumbJsonLd(site, [
          { name: site.ui.home, path: "/" },
          ...(collection
            ? [{ name: collection.title, path: collectionPath(collection.slug) }]
            : []),
          { name: product.title, path: productPath(product.slug) },
        ])}
      />
    </>
  );
}
