import { CountryFlagSvg } from "@/components/common/CountryFlagSvg";
import { cn } from "@/lib/utils";
import type { TradeMarket } from "@/types/content";

interface MarketCardProps {
  market: TradeMarket;
  className?: string;
}

export function MarketCard({ market, className }: MarketCardProps) {
  const isActive = market.status === "active";

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-xl bg-white p-4 sm:p-5 flex flex-col justify-between gap-2.5 transition-all duration-200",
        isActive
          ? "border-[1.5px] border-light-primary shadow-[0_6px_18px_-8px_rgba(0,57,28,0.16)] hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-10px_rgba(0,57,28,0.22)]"
          : "border border-border-subtle shadow-[0_2px_10px_-6px_rgba(29,27,26,0.06)] hover:-translate-y-0.5 hover:border-light-primary/40 hover:shadow-[0_10px_22px_-10px_rgba(29,27,26,0.12)]",
        className
      )}
    >
      {/* Masked Right-Side SVG Flag Backdrop — keeps left text crisp while showcasing the flag */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden"
        style={{
          WebkitMaskImage:
            "linear-gradient(106deg, rgba(0,0,0,0.14) 8%, rgba(0,0,0,0.68) 46%, rgba(0,0,0,1) 100%)",
          maskImage:
            "linear-gradient(106deg, rgba(0,0,0,0.14) 8%, rgba(0,0,0,0.68) 46%, rgba(0,0,0,1) 100%)",
        }}
      >
        <div
          className="w-full h-full transition-transform duration-500 ease-surface-enter group-hover:scale-[1.05]"
          style={{ opacity: isActive ? 0.56 : 0.5 }}
        >
          <CountryFlagSvg countryId={market.id} />
        </div>
      </div>

      {/* Subtle White Readability Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/95 via-white/65 to-white/10"
      />

      {/* Foreground Content */}
      <h3
        className={cn(
          "relative z-10 font-headline text-[17px] leading-[22px] font-semibold",
          isActive ? "text-light-primary" : "text-charcoal"
        )}
      >
        {market.country}
      </h3>

      <p className="relative z-10 font-body text-[13px] leading-[19px] font-medium text-charcoal/85 text-pretty max-w-[92%]">
        {market.description}
      </p>
    </article>
  );
}
