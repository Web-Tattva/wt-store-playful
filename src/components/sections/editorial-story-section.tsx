import { Reveal } from "@/components/motion/reveal";
import { Button, Container, Heading, Icon, Image, Section, SmartLink } from "@/components/primitives";
import type { Site } from "@/lib/schema";

import type { SectionBaseProps } from "./types";

export function EditorialStorySection({
  id,
  tone = "default",
  story,
  externalLabel,
}: SectionBaseProps & {
  story: Site["blocks"]["editorialStory"];
  externalLabel: string;
}) {
  return (
    <Section id={id} tone={tone} aria-labelledby={`${id}-heading`}>
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="overflow-hidden rounded-lg border bg-card shadow-md">
            <Image
              image={story.image}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-auto w-full object-cover"
            />
          </div>
        </Reveal>

        <div className="flex flex-col items-start gap-5">
          {story.eyebrow ? (
            <p className="text-xs font-semibold tracking-widest text-highlight uppercase">
              {story.eyebrow}
            </p>
          ) : null}
          <Heading level={2} id={`${id}-heading`}>
            {story.title}
          </Heading>
          {story.subtitle ? (
            <p className="text-lg leading-relaxed text-foreground/90">{story.subtitle}</p>
          ) : null}
          <div className="space-y-4 text-muted-foreground">
            {story.paragraphs.map((p) => (
              <p key={p} className="leading-relaxed">
                {p}
              </p>
            ))}
          </div>
          <Button asChild variant="outline" className="mt-2 min-h-11 px-6">
            <SmartLink href={story.cta.href} externalLabel={externalLabel}>
              {story.cta.label}
              <Icon name="arrow-right" className="size-4" />
            </SmartLink>
          </Button>
        </div>
      </Container>
    </Section>
  );
}
