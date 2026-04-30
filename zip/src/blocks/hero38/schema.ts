import { createElement } from "react";
import { z } from "zod";

import {
  DEFAULT_HERO38_CONTENT,
  Hero38Section,
  type Hero38Content,
} from "../../components/sections/Hero38Section";
import type { PageBuilderBlockDefinition } from "../registry/types";

const hero38LinkSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
});

export const hero38DataSchema = z.object({
  eyebrow: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  primaryCta: hero38LinkSchema,
  secondaryCta: hero38LinkSchema,
});

export type Hero38Data = Hero38Content;

export const hero38DefaultData: Hero38Data = hero38DataSchema.parse(
  DEFAULT_HERO38_CONTENT,
);

export const hero38ExampleData: readonly Hero38Data[] = [
  hero38DefaultData,
  hero38DataSchema.parse({
    eyebrow: "Studio Launch",
    title: "A bold hero with editorial copy and geometric accents.",
    description:
      "Use this block when the page needs a clean split layout, a concise message, and two prominent CTAs.",
    primaryCta: {
      label: "Explore",
      href: "/explore",
    },
    secondaryCta: {
      label: "Contact",
      href: "/kontakt",
    },
  }),
];

export const hero38BlockDefinition: PageBuilderBlockDefinition<typeof hero38DataSchema> = {
  blockKey: "hero38",
  version: 1,
  name: "Hero 38",
  description: "Direct-edit split hero with simple copy, two CTA buttons, and a fixed geometric decorative panel.",
  schema: hero38DataSchema,
  defaultData: hero38DefaultData,
  render: {
    kind: "existing-react-component",
    componentName: "Hero38Section",
    componentImportPath: "src/components/sections/Hero38Section.tsx",
    notes: "Content-only block. Source must remain null in MVP.",
  },
  runtime: {
    renderSection: (section) =>
      createElement(Hero38Section, {
        key: section.id,
        content: section.data as Hero38Data,
      }),
  },
  exampleData: hero38ExampleData,
  tags: ["hero", "cta", "content"],
};