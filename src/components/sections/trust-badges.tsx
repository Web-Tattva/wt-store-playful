import { Container, Grid, Icon, Section, SectionHeading } from "@/components/primitives";
import type { SectionCopy, TrustBadge } from "@/lib/schema";

import type { SectionBaseProps } from "./types";

export function TrustBadgesSection({
  id,
  tone = "default",
  copy,
  badges,
}: SectionBaseProps & {
  copy: SectionCopy;
  badges: TrustBadge[];
}) {
  if (badges.length === 0) return null;

  return (
    <Section id={id} tone={tone} size="sm" aria-labelledby={`${id}-heading`}>
      <Container>
        <SectionHeading
          id={`${id}-heading`}
          eyebrow={copy.eyebrow}
          title={copy.title}
          subtitle={copy.subtitle}
          align="center"
        />
        <Grid cols={4} className="mt-10">
          {badges.map((badge) => (
            <div
              key={badge.title}
              className="flex flex-col items-center gap-2.5 rounded-lg border bg-card p-6 text-center shadow-sm"
            >
              <span className="flex size-11 items-center justify-center rounded-full bg-accent text-primary">
                <Icon name={badge.icon} className="size-5" />
              </span>
              <h3 className="font-heading text-lg font-semibold">{badge.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{badge.description}</p>
            </div>
          ))}
        </Grid>
      </Container>
    </Section>
  );
}
