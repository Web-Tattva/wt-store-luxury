import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { Container, Grid, Icon, Image, Section, SectionHeading } from "@/components/primitives";
import { collectionPath } from "@/lib/routes";
import type { Collection, SectionCopy } from "@/lib/schema";

import type { SectionBaseProps } from "./types";

export function CollectionsSection({
  id,
  tone = "default",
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
      <Container>
        <SectionHeading
          id={`${id}-heading`}
          eyebrow={copy.eyebrow}
          title={copy.title}
          subtitle={copy.subtitle}
          align="center"
        />
        <Grid cols={4} className="mt-12">
          {collections.map((collection, i) => (
            <Reveal key={collection.slug} delay={i * 0.05}>
              <Link
                href={collectionPath(collection.slug)}
                className="group flex h-full flex-col overflow-hidden rounded-lg border bg-card shadow-sm transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-surface">
                  <Image
                    image={collection.image}
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                    className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-2 p-5">
                  <div>
                    <h3 className="font-heading text-xl font-semibold group-hover:text-primary">
                      {collection.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {collection.subtitle}
                    </p>
                  </div>
                  <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium tracking-wider text-primary uppercase">
                    {learnMoreLabel}
                    <Icon
                      name="arrow-right"
                      className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </Grid>
      </Container>
    </Section>
  );
}
