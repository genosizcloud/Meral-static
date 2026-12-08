import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  as?: "h1" | "h2";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  as = "h2",
  theme = "light",
  className,
}: SectionHeadingProps) {
  const HeadingTag = as;
  const isDark = theme === "dark";

  return (
    <div className={cn("flex flex-col gap-4 max-w-2xl", className)}>
      {eyebrow ? (
        <p
          className={cn(
            "font-label text-label-md uppercase tracking-widest",
            isDark ? "text-peach-light" : "text-light-secondary"
          )}
        >
          {eyebrow}
        </p>
      ) : null}

      <HeadingTag
        className={cn(
          "font-display text-balance",
          as === "h1"
            ? "text-display-xl-mobile lg:text-display-xl"
            : "text-display-lg-mobile lg:text-display-lg",
          isDark ? "text-white" : "text-light-primary"
        )}
      >
        {title}
      </HeadingTag>

      {description ? (
        <p
          className={cn(
            "font-body text-body-lg text-pretty max-w-prose",
            isDark ? "text-warm-sand" : "text-slate-muted"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
