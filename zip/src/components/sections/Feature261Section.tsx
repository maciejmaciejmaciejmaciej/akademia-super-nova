import { Clock, Zap } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type Feature261Image = {
  src: string;
  alt: string;
};

export type Feature261Link = {
  label: string;
  href: string;
};

export type Feature261AudienceMember = Feature261Image & {
  fallback: string;
};

export type Feature261Content = {
  leadCard: {
    image: Feature261Image;
    caption: string;
  };
  supportingCard: {
    image: Feature261Image;
    title: string;
  };
  statCard: {
    value: string;
    suffix: string;
    descriptionLines: string[];
  };
  accentImage: Feature261Image;
  pricingCard: {
    price: string;
    label: string;
    cta: Feature261Link;
  };
  audienceCard: {
    value: string;
    suffix: string;
    description: string;
    members: Feature261AudienceMember[];
  };
  galleryImage: Feature261Image;
  focusCard: {
    image: Feature261Image;
    label: string;
    description: string;
    highlight: string;
  };
};

export const DEFAULT_FEATURE261_CONTENT: Feature261Content = {
  leadCard: {
    image: {
      src: "/images/hero166/cooking-6.jpg",
      alt: "Kucharz przygotowujacy danie",
    },
    caption: "Experience Design Excellence.",
  },
  supportingCard: {
    image: {
      src: "/images/hero166/cooking-2.jpg",
      alt: "Gotowanie w profesjonalnej kuchni",
    },
    title: "Build your interface with stunning components and modern design.",
  },
  statCard: {
    value: "95",
    suffix: "%",
    descriptionLines: [
      "Developers choose us",
      "for our exceptional quality",
    ],
  },
  accentImage: {
    src: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/placeholder-2.svg",
    alt: "shadcn UI components",
  },
  pricingCard: {
    price: "$299",
    label: "Premium Component Library",
    cta: {
      label: "Buy Now",
      href: "#buy-now",
    },
  },
  audienceCard: {
    value: "300",
    suffix: "+",
    description: "Delighted developers",
    members: [
      {
        src: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/avatar-2.webp",
        alt: "Developer avatar 1",
        fallback: "DEV1",
      },
      {
        src: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/avatar-3.webp",
        alt: "Developer avatar 2",
        fallback: "DEV2",
      },
      {
        src: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/avatar-4.webp",
        alt: "Developer avatar 3",
        fallback: "DEV3",
      },
      {
        src: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/avatar-5.webp",
        alt: "Developer avatar 4",
        fallback: "DEV4",
      },
      {
        src: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/avatar-6.webp",
        alt: "Developer avatar 5",
        fallback: "DEV5",
      },
    ],
  },
  galleryImage: {
    src: "/images/hero166/cooking-5.jpg",
    alt: "Przygotowywanie potraw przez zespol kucharzy",
  },
  focusCard: {
    image: {
      src: "/images/hero166/cooking-8.jpg",
      alt: "Zespol kucharzy przy pracy",
    },
    label: "Rapid Development",
    description: "Build your interface faster",
    highlight: "with ready-to-use components",
  },
};

interface Feature261SectionProps {
  content?: Feature261Content;
  className?: string;
}

export const Feature261Section = ({
  content = DEFAULT_FEATURE261_CONTENT,
  className,
}: Feature261SectionProps) => {
  return (
    <section className={cn("mx-auto w-full py-32", className)}>
      <div className="container mx-auto">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
          <div className="relative h-60 overflow-hidden rounded-3xl md:col-span-2 md:row-span-2 md:h-[400px] lg:col-span-4 lg:h-full">
            <img
              src={content.leadCard.image.src}
              alt={content.leadCard.image.alt}
              className="absolute inset-0 h-full w-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-white/18" />
            <div className="absolute bottom-6 left-6 z-10 text-white">
              <p className="text-lg font-medium">{content.leadCard.caption}</p>
            </div>
            <div className="absolute right-6 top-6 z-10">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                <Zap className="h-5 w-5 text-white" />
              </div>
            </div>
          </div>

          <div className="relative h-60 overflow-hidden rounded-3xl border md:col-span-2 md:row-span-2 md:h-[400px] lg:col-span-4 lg:h-full">
            <img
              src={content.supportingCard.image.src}
              alt={content.supportingCard.image.alt}
              className="absolute inset-0 h-full w-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-white/22" />
            <div className="absolute bottom-6 left-6 right-6 z-10">
              <h2 className="text-sm font-medium leading-tight md:text-base lg:text-xl">
                {content.supportingCard.title}
              </h2>
            </div>
          </div>

          <div className="col-span-1 rounded-3xl border bg-background md:col-span-2 md:row-span-1 md:h-[192px] lg:col-span-2">
            <div className="flex h-full flex-col justify-center p-4 md:p-6">
              <div className="mb-2 text-4xl font-bold md:text-4xl lg:text-6xl">
                {content.statCard.value}
                <span className="align-top text-2xl md:text-xl lg:text-3xl">
                  {content.statCard.suffix}
                </span>
              </div>
              <p className="text-sm leading-tight md:text-sm">
                {content.statCard.descriptionLines.map((line, index) => (
                  <span key={`${line}-${index}`}>
                    {line}
                    {index < content.statCard.descriptionLines.length - 1 ? <br /> : null}
                  </span>
                ))}
              </p>
            </div>
          </div>

          <div className="relative col-span-1 h-60 overflow-hidden rounded-3xl border md:col-span-2 md:row-span-1 md:h-[192px] lg:col-span-2">
            <img
              src={content.accentImage.src}
              alt={content.accentImage.alt}
              className="absolute inset-0 h-full w-full object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-white/20" />
          </div>

          <div className="col-span-1 rounded-3xl bg-muted md:col-span-4 md:row-span-1 md:h-[300px] lg:col-span-4">
            <div className="h-full p-4 md:p-5">
              <div className="flex h-full flex-col justify-end">
                <div className="space-y-2">
                  <div className="text-4xl font-normal md:text-5xl lg:text-6xl">
                    {content.pricingCard.price}
                  </div>
                  <div className="text-muted-foreground">{content.pricingCard.label}</div>
                  <a
                    href={content.pricingCard.cta.href}
                    className={buttonVariants({ variant: "default", size: "default" })}
                  >
                    {content.pricingCard.cta.label}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div
            className="col-span-1 rounded-3xl border-0 text-white md:col-span-2 md:row-span-1 md:h-[300px] lg:col-span-3"
            style={{ backgroundColor: "#b5174a" }}
          >
            <div className="flex h-full flex-col justify-center p-4 md:p-5">
              <div className="mb-3">
                <span className="text-4xl font-bold md:text-3xl lg:text-6xl">
                  {content.audienceCard.value}
                </span>
                <span className="align-top text-2xl font-bold md:text-xl lg:text-3xl">
                  {content.audienceCard.suffix}
                </span>
              </div>
              <p className="mb-4 text-sm text-white/90 md:text-sm">
                {content.audienceCard.description}
              </p>
              <div className="flex -space-x-2">
                {content.audienceCard.members.map((member, index) => (
                  <div
                    key={`${member.alt}-${index}`}
                    className="h-8 w-8 border-2 border-white/25 md:h-8 md:w-8 lg:h-10 lg:w-10"
                  >
                    <img
                      src={member.src}
                      alt={member.alt}
                      className="h-full w-full rounded-full object-cover"
                    />
                    <span className="sr-only">{member.fallback}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative col-span-1 h-60 overflow-hidden rounded-3xl md:col-span-3 md:row-span-1 md:h-[300px] lg:col-span-5">
            <img
              src={content.galleryImage.src}
              alt={content.galleryImage.alt}
              className="absolute inset-0 h-full w-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-white/22" />
          </div>

          <div className="relative col-span-1 h-60 overflow-hidden rounded-3xl md:col-span-3 md:row-span-1 md:h-[300px] lg:col-span-4">
            <img
              src={content.focusCard.image.src}
              alt={content.focusCard.image.alt}
              className="absolute inset-0 h-full w-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-white/12" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/38 via-black/18 to-transparent" />
            <div className="absolute inset-0 z-10 flex items-center justify-start p-4 md:p-6">
              <div className="text-white">
                <div className="mb-2 flex items-center gap-2 md:gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 md:h-7 md:w-7">
                    <Clock className="h-3 w-3 md:h-4 md:w-4" />
                  </div>
                  <span className="text-base font-semibold md:text-lg">
                    {content.focusCard.label}
                  </span>
                </div>
                <p className="text-sm opacity-90 md:text-sm">
                  {content.focusCard.description}
                  <br />
                  <span className="text-sm font-semibold md:text-sm">
                    {content.focusCard.highlight}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export type { Feature261SectionProps };