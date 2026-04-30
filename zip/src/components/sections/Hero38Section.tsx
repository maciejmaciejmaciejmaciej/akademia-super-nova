import { ArrowRight } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type Hero38Link = {
  label: string;
  href: string;
};

export type Hero38Content = {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: Hero38Link;
  secondaryCta: Hero38Link;
};

export const DEFAULT_HERO38_CONTENT: Hero38Content = {
  eyebrow: "New Release",
  title: "Welcome to Our Website",
  description:
    "Lorem ipsum dolor sit amet consectetur adipisicing elit. Elig doloremque mollitia fugiat omnis! Porro facilis quo animi consequatur. Explicabo.",
  primaryCta: {
    label: "Primary",
    href: "#primary",
  },
  secondaryCta: {
    label: "Secondary",
    href: "#secondary",
  },
};

interface Hero38SectionProps {
  content?: Hero38Content;
  className?: string;
}

export const Hero38Section = ({
  content = DEFAULT_HERO38_CONTENT,
  className,
}: Hero38SectionProps) => {
  return (
    <section className={cn(className)}>
      <div className="container">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div className="flex flex-col items-center py-32 text-center lg:mx-auto lg:items-start lg:px-0 lg:text-left">
            <p>{content.eyebrow}</p>
            <h1 className="my-6 text-4xl font-bold text-pretty lg:text-6xl">
              {content.title}
            </h1>
            <p className="mb-8 max-w-xl text-muted-foreground lg:text-xl">
              {content.description}
            </p>
            <div className="flex w-full flex-col justify-center gap-2 sm:flex-row lg:justify-start">
              <a
                href={content.primaryCta.href}
                className={cn(buttonVariants(), "w-full sm:w-auto")}
              >
                <ArrowRight className="mr-2 size-4" />
                {content.primaryCta.label}
              </a>
              <a
                href={content.secondaryCta.href}
                className={cn(buttonVariants({ variant: "outline" }), "w-full sm:w-auto")}
              >
                {content.secondaryCta.label}
              </a>
            </div>
          </div>
          <div className="relative aspect-3/4">
            <div className="absolute inset-0 flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                version="1.1"
                viewBox="0 0 800 800"
                className="h-full w-full text-muted-foreground opacity-20"
              >
                {Array.from(Array(720).keys()).map((dot, index, array) => {
                  const angle = 0.2 * index;
                  const scalar = 40 + index * (360 / array.length);
                  const x = Math.round(Math.cos(angle) * scalar);
                  const y = Math.round(Math.sin(angle) * scalar);

                  return (
                    <circle
                      key={dot}
                      r={(3 * index) / array.length}
                      cx={400 + x}
                      cy={400 + y}
                      opacity={1 - Math.sin(angle)}
                    />
                  );
                })}
              </svg>
            </div>
            <div className="absolute left-[8%] top-[10%] flex aspect-5/6 w-[38%] justify-center rounded-lg border border-border bg-accent" />
            <div className="absolute right-[12%] top-[20%] flex aspect-square w-[20%] justify-center rounded-lg border border-border bg-accent" />
            <div className="absolute bottom-[24%] right-[24%] flex aspect-5/6 w-[38%] justify-center rounded-lg border border-border bg-accent" />
          </div>
        </div>
      </div>
    </section>
  );
};

export type { Hero38SectionProps };