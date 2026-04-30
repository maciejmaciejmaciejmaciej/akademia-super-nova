import { createElement } from "react";
import { z } from "zod";

import {
  DEFAULT_FEATURE261_CONTENT,
  Feature261Section,
  type Feature261Content,
} from "../../components/sections/Feature261Section";
import { imageAssetSchema } from "../registry/common";
import type { PageBuilderBlockDefinition } from "../registry/types";

const feature261LinkSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
});

const feature261AudienceMemberSchema = imageAssetSchema.extend({
  fallback: z.string().min(1),
});

export const feature261DataSchema = z.object({
  leadCard: z.object({
    image: imageAssetSchema,
    caption: z.string().min(1),
  }),
  supportingCard: z.object({
    image: imageAssetSchema,
    title: z.string().min(1),
  }),
  statCard: z.object({
    value: z.string().min(1),
    suffix: z.string().min(1),
    descriptionLines: z.array(z.string().min(1)).min(1),
  }),
  accentImage: imageAssetSchema,
  pricingCard: z.object({
    price: z.string().min(1),
    label: z.string().min(1),
    cta: feature261LinkSchema,
  }),
  audienceCard: z.object({
    value: z.string().min(1),
    suffix: z.string().min(1),
    description: z.string().min(1),
    members: z.array(feature261AudienceMemberSchema).min(1),
  }),
  galleryImage: imageAssetSchema,
  focusCard: z.object({
    image: imageAssetSchema,
    label: z.string().min(1),
    description: z.string().min(1),
    highlight: z.string().min(1),
  }),
});

export type Feature261Data = Feature261Content;

export const feature261DefaultData: Feature261Data = feature261DataSchema.parse(
  DEFAULT_FEATURE261_CONTENT,
);

export const feature261ExampleData: readonly Feature261Data[] = [
  feature261DefaultData,
  feature261DataSchema.parse({
    ...DEFAULT_FEATURE261_CONTENT,
    leadCard: {
      ...DEFAULT_FEATURE261_CONTENT.leadCard,
      caption: "Showcase premium culinary sessions in one visual grid.",
    },
    pricingCard: {
      ...DEFAULT_FEATURE261_CONTENT.pricingCard,
      price: "$349",
      label: "Premium Workshop Pass",
      cta: {
        label: "Reserve Now",
        href: "/warsztaty/premium-pass",
      },
    },
  }),
];

export const feature261BlockDefinition: PageBuilderBlockDefinition<typeof feature261DataSchema> = {
  blockKey: "feature261",
  version: 1,
  name: "Feature 261",
  description: "Direct-edit editorial feature mosaic with stat, pricing, audience, and image-led highlight cards.",
  schema: feature261DataSchema,
  defaultData: feature261DefaultData,
  render: {
    kind: "existing-react-component",
    componentName: "Feature261Section",
    componentImportPath: "src/components/sections/Feature261Section.tsx",
    notes: "Content-only block. Source must remain null in MVP.",
  },
  runtime: {
    renderSection: (section) =>
      createElement(Feature261Section, {
        key: section.id,
        content: section.data as Feature261Data,
      }),
  },
  exampleData: feature261ExampleData,
  tags: ["feature", "mosaic", "content"],
};