"use client";

import { Button, type ButtonProps } from "@/components/common/Button";

interface ScrollToRfqButtonProps {
  targetId?: string;
  children: React.ReactNode;
  variant?: ButtonProps["variant"];
  withArrow?: boolean;
  className?: string;
}

export function ScrollToRfqButton({
  targetId = "rfq-form",
  children,
  variant = "secondary",
  withArrow = true,
  className,
}: ScrollToRfqButtonProps) {
  function handleClick() {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <Button
      type="button"
      variant={variant}
      withArrow={withArrow}
      onClick={handleClick}
      className={className}
    >
      {children}
    </Button>
  );
}
