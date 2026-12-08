import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "accent"
  | "outline"
  | "outline-light";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-light-primary text-white hover:bg-light-secondary focus-visible:ring-accent shadow-xs",
  secondary:
    "bg-accent text-on-accent hover:bg-light-secondary focus-visible:ring-white shadow-xs",
  accent:
    "bg-accent text-on-accent hover:bg-light-secondary focus-visible:ring-white shadow-xs",
  outline:
    "border border-light-primary bg-transparent text-light-primary hover:bg-light-primary hover:text-white focus-visible:ring-accent",
  "outline-light":
    "border border-white/85 bg-transparent text-white hover:bg-white hover:text-forest-deep focus-visible:ring-accent",
};

const BASE_CLASSES =
  "items-center justify-center gap-2 min-h-[46px] px-6 py-3 font-label text-label-lg transition-colors duration-200 ease-state-change cursor-pointer focus:outline-none focus-visible:ring-2";

interface BaseButtonProps {
  variant?: ButtonVariant;
  withArrow?: boolean;
  children: ReactNode;
  className?: string;
}

type ActionButtonProps = BaseButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> & {
    href?: undefined;
  };

type LinkButtonProps = BaseButtonProps & {
  href: string;
};

export type ButtonProps = ActionButtonProps | LinkButtonProps;

export function Button({
  variant = "primary",
  withArrow = false,
  children,
  className,
  ...props
}: ButtonProps) {
  const displayClass = /\b(hidden|block|flex|inline-flex|grid)\b/.test(
    className ?? ""
  )
    ? ""
    : "inline-flex";
  const radiusClass = /\brounded(-|\b)/.test(className ?? "") ? "" : "rounded-md";
  const classes = cn(
    displayClass,
    radiusClass,
    BASE_CLASSES,
    VARIANT_CLASSES[variant],
    className
  );
  const content = (
    <>
      <span>{children}</span>
      {withArrow ? <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" /> : null}
    </>
  );

  if ("href" in props && typeof props.href === "string") {
    return (
      <Link href={props.href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
}
