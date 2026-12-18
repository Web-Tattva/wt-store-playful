import Link from "next/link";

import { CategoryIllustration } from "@/components/illustrations/category-illustration";
import { LottieBadge } from "@/components/motion/lottie-badge";
import { Reveal } from "@/components/motion/reveal";
import { Container, Icon, Image, Section, SectionHeading } from "@/components/primitives";
import { collectionPath } from "@/lib/routes";
import type { Collection, SectionCopy } from "@/lib/schema";
import { cn } from "@/lib/utils";

import type { SectionBaseProps } from "./types";

const ACCENT_BG: Record<NonNullable<Collection["accentTone"]>, string> = {
  amber: "bg-amber-50 border-amber-200/80 dark:bg-amber-950/30 dark:border-amber-800/40",
  coral: "bg-rose-50 border-rose-200/80 dark:bg-rose-950/30 dark:border-rose-800/40",
  sky: "bg-sky-50 border-sky-200/80 dark:bg-sky-950/30 dark:border-sky-800/40",
  mint: "bg-emerald-50 border-emerald-200/80 dark:bg-emerald-950/30 dark:border-emerald-800/40",
  lavender: "bg-violet-50 border-violet-200/80 dark:bg-violet-950/30 dark:border-violet-800/40",
  lemon: "bg-yellow-50 border-yellow-200/80 dark:bg-yellow-950/30 dark:border-yellow-800/40",
};

export function CollectionsSection({
  id,
  tone,
  copy,
  collections,
  learnMoreLabel,
}: SectionBaseProps & {
  copy: SectionCopy;
  collections: Collection[];
  learnMoreLabel: string;
}) {
  if (collections.length === 0) return null;

  return (
    <Section id={id} tone={tone} aria-labelledby={`${id}-heading`}>
      <Container className="space-y-10">
        <div className="flex flex-col items-center gap-2">
          <LottieBadge className="size-10" />
          <SectionHeading
            id={`${id}-heading`}
            eyebrow={copy.eyebrow}
            title={copy.title}
            subtitle={copy.subtitle}
            align="center"
          />
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((col, idx) => {
            const cardTone = ACCENT_BG[col.accentTone ?? "amber"];
            return (
              <Reveal key={col.slug} delay={idx * 0.05}>
                <Link
                  href={collectionPath(col.slug)}
                  className={cn(
                    "group relative flex h-full flex-col overflow-hidden rounded-3xl border-2 p-4 shadow-sm transition-all duration-300 ease-[var(--wt-easing)] hover:-translate-y-1.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    cardTone,
                  )}
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-background">
                    <Image
                      image={col.image}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute right-3 bottom-3 rounded-2xl border-2 border-background bg-background/95 p-1.5 shadow-md transition-transform duration-300 ease-[var(--wt-easing)] group-hover:scale-110 group-hover:-rotate-6">
                      <CategoryIllustration kind={col.illustration ?? "rainbow"} className="size-10" />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col gap-1.5 pt-4">
                    <p className="text-xs font-bold tracking-wider text-primary uppercase">
                      {col.subtitle}
                    </p>
                    <h3 className="font-heading text-xl font-bold text-foreground">{col.title}</h3>
                    <p className="line-clamp-2 text-sm text-muted-foreground">{col.description}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-sm font-bold text-primary">
                      {learnMoreLabel}
                      <Icon
                        name="arrow-right"
                        className="size-4 transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
