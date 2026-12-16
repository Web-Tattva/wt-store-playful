import { Button, Container, Heading, Icon, Image, SmartLink } from "@/components/primitives";
import type { Site } from "@/lib/schema";

type HeroProps = {
  hero: Site["pages"]["home"]["hero"];
  externalLabel: string;
};

/** Home page hero. No reveal animation here: it holds the LCP element and must paint immediately. */
export function Hero({ hero, externalLabel }: HeroProps) {
  return (
    <section className="relative overflow-hidden border-b bg-surface">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_88%_12%,var(--accent)_0%,transparent_45%)] opacity-60"
      />
      <Container className="relative grid items-center gap-10 py-section lg:grid-cols-2 lg:gap-14">
        <div className="flex flex-col items-start gap-6">
          {hero.eyebrow ? (
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-primary/20 bg-background px-3.5 py-1.5 shadow-sm">
              <Icon name="sparkles" className="size-4 text-highlight" />
              <p className="text-sm font-bold text-primary">{hero.eyebrow}</p>
            </div>
          ) : null}
          <Heading level={1}>{hero.title}</Heading>
          <p className="max-w-xl text-lg text-muted-foreground sm:text-xl">{hero.subtitle}</p>
          <div className="flex flex-wrap gap-3">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-full px-7 text-base font-bold shadow-md transition-transform hover:-translate-y-0.5"
            >
              <SmartLink href={hero.primaryCta.href} externalLabel={externalLabel}>
                {hero.primaryCta.label}
                <Icon name="arrow-right" className="size-4" />
              </SmartLink>
            </Button>
            {hero.secondaryCta ? (
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-full border-2 bg-background px-7 text-base font-bold transition-transform hover:-translate-y-0.5"
              >
                <SmartLink href={hero.secondaryCta.href} externalLabel={externalLabel}>
                  {hero.secondaryCta.label}
                </SmartLink>
              </Button>
            ) : null}
          </div>
          {hero.highlights.length > 0 ? (
            <ul className="flex flex-wrap gap-2.5 text-sm font-medium text-foreground">
              {hero.highlights.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border bg-background/90 px-3.5 py-1.5 shadow-sm"
                >
                  <Icon name="circle-check" className="size-4 text-success" />
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        {hero.image ? (
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-3 -rotate-2 rounded-3xl border-2 border-dashed border-primary/25 bg-accent/35"
            />
            <Image
              image={hero.image}
              preload
              fetchPriority="high"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="relative h-auto w-full rounded-3xl border-2 border-background shadow-lg"
            />
          </div>
        ) : null}
      </Container>
    </section>
  );
}
