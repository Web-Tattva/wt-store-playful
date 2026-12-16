import { Fragment, type ReactNode } from "react";

import { Container, Section, SectionHeading } from "@/components/primitives";
import {
  getFeaturedCollections,
  getFeaturedProducts,
  getFaqs,
  getSite,
  getStats,
  getTeam,
  getTestimonials,
  getTrustBadges,
} from "@/lib/data";
import type { SharedSectionKey } from "@/lib/schema";

import { CollectionsSection } from "./collections-section";
import { CtaBand } from "./cta-band";
import { EditorialStorySection } from "./editorial-story-section";
import { FaqList } from "./faq-list";
import { FeaturedProductsSection } from "./featured-products-section";
import { StatsBand } from "./stats-band";
import { TeamGrid } from "./team-grid";
import { Testimonials } from "./testimonials";
import { TrustBadgesSection } from "./trust-badges";
import type { SectionTone } from "./types";

export type SectionContext = { tone: SectionTone; id: string };
export type SectionRender = (ctx: SectionContext) => ReactNode;

export function SectionList<K extends string>({
  order,
  sections,
}: {
  order: readonly K[];
  sections: Record<K, SectionRender>;
}) {
  return (
    <>
      {order.map((key, i) => (
        <Fragment key={key}>
          {sections[key]({ tone: i % 2 === 1 ? "surface" : "default", id: `section-${key}` })}
        </Fragment>
      ))}
    </>
  );
}

export async function sharedSections(): Promise<Record<SharedSectionKey, SectionRender>> {
  const [site, collections, products, badges, stats, team, reviews, faqs] = await Promise.all([
    getSite(),
    getFeaturedCollections(),
    getFeaturedProducts(),
    getTrustBadges(),
    getStats(),
    getTeam(),
    getTestimonials(),
    getFaqs(),
  ]);
  const { ui, blocks } = site;

  return {
    trustBadges: (ctx) => <TrustBadgesSection {...ctx} copy={blocks.trustBadges} badges={badges} />,
    collections: (ctx) => (
      <CollectionsSection
        {...ctx}
        copy={blocks.collections}
        collections={collections}
        learnMoreLabel={ui.learnMore}
      />
    ),
    featuredProducts: (ctx) => (
      <FeaturedProductsSection
        {...ctx}
        copy={blocks.featuredProducts}
        products={products}
        viewAllLabel={ui.viewAll}
        viewAllHref="/shop"
      />
    ),
    editorialStory: (ctx) => (
      <EditorialStorySection
        {...ctx}
        story={blocks.editorialStory}
        externalLabel={ui.externalLinkSuffix}
      />
    ),
    stats: (ctx) =>
      stats.length ? (
        <Section id={ctx.id} tone="primary" size="sm" aria-labelledby={`${ctx.id}-heading`}>
          <Container>
            <StatsBand stats={stats} title={blocks.stats.title} />
          </Container>
        </Section>
      ) : null,
    reviews: (ctx) =>
      reviews.length ? (
        <Section id={ctx.id} tone={ctx.tone} aria-labelledby={`${ctx.id}-heading`}>
          <Container className="space-y-10">
            <SectionHeading
              id={`${ctx.id}-heading`}
              eyebrow={blocks.reviews.eyebrow}
              title={blocks.reviews.title}
              subtitle={blocks.reviews.subtitle}
              align="center"
            />
            <Testimonials testimonials={reviews} sampleLabel={ui.sampleBadge} />
          </Container>
        </Section>
      ) : null,
    faq: (ctx) =>
      faqs.length ? (
        <Section id={ctx.id} tone={ctx.tone} aria-labelledby={`${ctx.id}-heading`}>
          <Container className="space-y-10">
            <SectionHeading
              id={`${ctx.id}-heading`}
              eyebrow={blocks.faq.eyebrow}
              title={blocks.faq.title}
              subtitle={blocks.faq.subtitle}
              align="center"
            />
            <FaqList faqs={faqs} />
          </Container>
        </Section>
      ) : null,
    team: (ctx) =>
      team.length ? (
        <Section id={ctx.id} tone={ctx.tone} aria-labelledby={`${ctx.id}-heading`}>
          <Container className="space-y-10">
            <SectionHeading
              id={`${ctx.id}-heading`}
              eyebrow={blocks.team.eyebrow}
              title={blocks.team.title}
              subtitle={blocks.team.subtitle}
              align="center"
            />
            <TeamGrid team={team} sampleLabel={ui.sampleBadge} />
          </Container>
        </Section>
      ) : null,
    cta: (ctx) => (
      <Section id={ctx.id} tone={ctx.tone} size="sm">
        <Container>
          <CtaBand
            title={blocks.cta.title}
            subtitle={blocks.cta.subtitle}
            primary={blocks.cta.primary}
            secondary={blocks.cta.secondary}
            externalLabel={ui.externalLinkSuffix}
          />
        </Container>
      </Section>
    ),
  };
}
