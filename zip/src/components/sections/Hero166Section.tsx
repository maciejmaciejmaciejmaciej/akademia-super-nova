import { ArrowRight } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type Hero166Image = {
  src: string;
  alt: string;
};

export type Hero166Link = {
  label: string;
  href: string;
};

export type Hero166FrameKey = "leftTop" | "leftBottom" | "rightTop" | "rightBottom";

export type Hero166Frame = {
  key: Hero166FrameKey;
  images: Hero166Image[];
};

export type Hero166Content = {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: Hero166Link;
  secondaryCta: Hero166Link;
  frames: Hero166Frame[];
};

export const DEFAULT_HERO166_CONTENT: Hero166Content = {
  eyebrow: "Akademia Nowa",
  title: "Nowoczesna przestrzen dla pasjonatow gotowania.",
  description:
    "Warsztaty, kursy i kulinarne doswiadczenia zebrane w szybkim, nowoczesnym serwisie opartym o Astro i modularne bloki.",
  primaryCta: {
    label: "Zobacz warsztaty",
    href: "/warsztaty",
  },
  secondaryCta: {
    label: "Sprawdz oferte",
    href: "/oferta",
  },
  frames: [
    {
      key: "leftTop",
      images: [
        {
          src: "/images/hero166/cooking-1.jpg",
          alt: "Dwie osoby gotujace razem w kuchni",
        },
        {
          src: "/images/hero166/cooking-2.jpg",
          alt: "Kobieta probujaca potrawy podczas gotowania",
        },
      ],
    },
    {
      key: "leftBottom",
      images: [
        {
          src: "/images/hero166/cooking-3.jpg",
          alt: "Kobieta przygotowujaca ciasto do pieczenia",
        },
        {
          src: "/images/hero166/cooking-4.jpg",
          alt: "Dwie kobiety gotujace razem przy kuchence",
        },
        {
          src: "/images/hero166/cooking-5.jpg",
          alt: "Dwaj kucharze przygotowujacy dania w restauracyjnej kuchni",
        },
      ],
    },
    {
      key: "rightTop",
      images: [
        {
          src: "/images/hero166/cooking-6.jpg",
          alt: "Kucharz probujacy potrawy w nowoczesnej kuchni",
        },
      ],
    },
    {
      key: "rightBottom",
      images: [
        {
          src: "/images/hero166/cooking-7.jpg",
          alt: "Ojciec i syn piekacy razem w kuchni",
        },
        {
          src: "/images/hero166/cooking-8.jpg",
          alt: "Ojciec z dzieckiem gotujacy wspolnie w kuchni",
        },
        {
          src: "/images/hero166/cooking-2.jpg",
          alt: "Kobieta probujaca potrawy podczas gotowania",
        },
      ],
    },
  ],
};

const frameClassNames: Record<Hero166FrameKey, string> = {
  leftTop: "animate-[transform1_15s_ease-in-out_infinite] aspect-[10/12]",
  leftBottom: "animate-[transform2_15s_ease-in-out_infinite] aspect-[10/12]",
  rightTop: "animate-[transform4_15s_ease-in-out_infinite] aspect-[10/11]",
  rightBottom: "animate-[transform3_15s_ease-in-out_infinite] aspect-[10/13]",
};

const imageAnimationClassNames = [
  "animate-[image1_15s_ease-in-out_infinite]",
  "animate-[image2_15s_ease-in-out_infinite]",
  "animate-[image3_15s_ease-in-out_infinite]",
] as const;

interface Hero166SectionProps {
  content?: Hero166Content;
  className?: string;
}

const renderFrame = (frame: Hero166Frame) => {
  return (
    <div
      key={frame.key}
      className={cn(
        "relative w-full overflow-hidden rounded-lg",
        frameClassNames[frame.key],
      )}
    >
      {frame.images.map((image, index) => (
        <img
          key={`${frame.key}-${image.alt}-${index}`}
          src={image.src}
          alt={image.alt}
          className={cn(
            "absolute inset-0 block h-full w-full object-cover object-center",
            imageAnimationClassNames[index] ?? imageAnimationClassNames[imageAnimationClassNames.length - 1],
          )}
        />
      ))}
    </div>
  );
};

export const Hero166Section = ({
  content = DEFAULT_HERO166_CONTENT,
  className,
}: Hero166SectionProps) => {
  const framesByKey = new Map(content.frames.map((frame) => [frame.key, frame]));

  return (
    <section
      className={cn(
        "relative overflow-hidden bg-background pb-8 pt-20 md:pb-10 md:pt-28",
        className,
      )}
    >
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, transparent, transparent 32px, var(--muted) 32px, var(--muted) 33px), repeating-linear-gradient(135deg, transparent, transparent 32px, var(--muted) 32px, var(--muted) 33px)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 80% at 0% 0%, #000 50%, transparent 90%)",
          maskImage:
            "radial-gradient(ellipse 80% 80% at 0% 0%, #000 50%, transparent 90%)",
        }}
      />
      <div className="container relative z-10 max-w-[111rem]">
        <div className="grid w-full grid-cols-1 items-center justify-between gap-14 lg:grid-cols-2">
          <div className="flex flex-col items-center py-10 text-center lg:items-start lg:px-0 lg:text-left xl:pl-[100px]">
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-primary">
              {content.eyebrow}
            </p>
            <h1 className="my-6 max-w-3xl text-4xl font-bold text-foreground text-pretty lg:text-6xl">
              {content.title}
            </h1>
            <p className="mb-8 max-w-xl text-muted-foreground lg:text-xl">
              {content.description}
            </p>
            <div className="flex w-full flex-col justify-center gap-2 sm:flex-row lg:justify-start">
              <a
                href={content.primaryCta.href}
                className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto")}
              >
                <ArrowRight className="mr-2 size-4" />
                {content.primaryCta.label}
              </a>
              <a
                href={content.secondaryCta.href}
                className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-full sm:w-auto")}
              >
                {content.secondaryCta.label}
              </a>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[52.875rem] lg:mx-0">
            <div className="aspect-[1.049627792/1]">
              <div className="grid h-full w-full grid-cols-2 items-center justify-center gap-4">
                <div className="flex flex-col items-end justify-center gap-4">
                  {framesByKey.get("leftTop") ? renderFrame(framesByKey.get("leftTop") as Hero166Frame) : null}
                  {framesByKey.get("leftBottom") ? renderFrame(framesByKey.get("leftBottom") as Hero166Frame) : null}
                </div>
                <div className="flex flex-col items-start justify-center gap-4">
                  {framesByKey.get("rightTop") ? renderFrame(framesByKey.get("rightTop") as Hero166Frame) : null}
                  {framesByKey.get("rightBottom") ? renderFrame(framesByKey.get("rightBottom") as Hero166Frame) : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export type { Hero166SectionProps };