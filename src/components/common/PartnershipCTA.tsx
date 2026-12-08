"use client";

import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { useInquiryModal } from "@/components/common/InquiryModal";
import { ShaderArt } from "@/components/ui/shader-art";

interface PartnershipCTAProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  buttonLabel?: string;
  actionMode?: "modal" | "link";
  href?: string;
  withShader?: boolean;
}

export function PartnershipCTA({
  id = "contact",
  eyebrow = "PARTNER WITH MERAL",
  title = "Let's Build Global Opportunities Together.",
  description = "Looking for a reliable partner for international sourcing, exports or food business opportunities? Let's connect.",
  buttonLabel = "Start a Conversation",
  actionMode = "modal",
  href = "/contact",
  withShader = false,
}: PartnershipCTAProps) {
  const { openInquiryModal } = useInquiryModal();

  const inner = (
    <Container className="relative z-10 max-w-4xl text-center flex flex-col items-center gap-6">
      <p className="font-label text-label-md uppercase tracking-widest text-peach-light">
        {eyebrow}
      </p>
      <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-on-forest-deep text-balance">
        {title}
      </h2>
      <p className="font-body text-body-lg text-warm-sand text-pretty max-w-2xl">
        {description}
      </p>
      <div className="pt-4">
        {actionMode === "modal" ? (
          <Button
            variant="secondary"
            withArrow
            onClick={() => openInquiryModal()}
            className="px-7 py-3.5"
          >
            {buttonLabel}
          </Button>
        ) : (
          <Button
            href={href}
            variant="secondary"
            withArrow
            className="px-7 py-3.5"
          >
            {buttonLabel}
          </Button>
        )}
      </div>
    </Container>
  );

  if (withShader) {
    return (
      <section id={id} className="relative overflow-hidden text-on-forest-deep">
        <ShaderArt
          className="relative py-14 sm:py-16 lg:py-24"
          colors={{ base: "#00391C", accent: "#A64B2A", ink: "#F0C4A8" }}
          intensity={0.5}
          scale={1.2}
          speed={0.75}
        >
          {inner}
        </ShaderArt>
      </section>
    );
  }

  return (
    <section id={id} className="bg-forest-deep text-on-forest-deep py-14 sm:py-16 lg:py-24">
      {inner}
    </section>
  );
}
