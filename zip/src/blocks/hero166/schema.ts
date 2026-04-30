import { createElement } from "react";
import { z } from "zod";

import {
  DEFAULT_HERO166_CONTENT,
  Hero166Section,
  type Hero166Content,
} from "../../components/sections/Hero166Section";
import { imageAssetSchema } from "../registry/common";
import type { PageBuilderBlockDefinition } from "../registry/types";

const hero166LinkSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
});

const hero166FrameSchema = z.object({
  key: z.enum(["leftTop", "leftBottom", "rightTop", "rightBottom"]),
  images: z.array(imageAssetSchema).min(1),
});

export const hero166DataSchema = z.object({
  eyebrow: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  primaryCta: hero166LinkSchema,
  secondaryCta: hero166LinkSchema,
  frames: z.array(hero166FrameSchema).length(4),
});

export type Hero166Data = Hero166Content;

export const hero166DefaultData: Hero166Data = hero166DataSchema.parse(
  DEFAULT_HERO166_CONTENT,
);

export const hero166ExampleData: readonly Hero166Data[] = [
  hero166DefaultData,
  hero166DataSchema.parse({
    ...DEFAULT_HERO166_CONTENT,
    eyebrow: "Bulwar Studio",
    title: "Warsztaty i wydarzenia zbudowane z modularnych blokow.",
    primaryCta: {
      label: "Rezerwuj miejsce",
      href: "/rezerwacje",
    },
  }),
];

export const hero166BlockDefinition: PageBuilderBlockDefinition<typeof hero166DataSchema> = {
  blockKey: "hero166",
  version: 1,
  name: "Hero 166",
  description: "Direct-edit split hero with patterned backdrop, two CTA buttons, and four animated image frames.",
  schema: hero166DataSchema,
  defaultData: hero166DefaultData,
  render: {
    kind: "existing-react-component",
    componentName: "Hero166Section",
    componentImportPath: "src/components/sections/Hero166Section.tsx",
    notes: "Content-only block. Source must remain null in MVP.",
  },
  runtime: {
    renderSection: (section) =>
      createElement(Hero166Section, {
        key: section.id,
        content: section.data as Hero166Data,
      }),
  },
  exampleData: hero166ExampleData,
  tags: ["hero", "editorial", "content"],
};