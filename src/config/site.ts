import type { ImageAsset } from "@/types/content";

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return configured.replace(/\/+$/, "");

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) return `https://${vercelProd.replace(/\/+$/, "")}`;

  const vercelPreview = process.env.VERCEL_URL?.trim();
  if (vercelPreview) return `https://${vercelPreview.replace(/\/+$/, "")}`;

  return "https://meralexports.com";
}

export const SITE_CONFIG = {
  name: "Meral Exports & Imports Pvt. Ltd.",
  shortName: "Meral Exports",
  tagline: "Connecting Quality. Across Borders.",
  description:
    "Meral Exports & Imports Pvt. Ltd. is an international food, exports, and global sourcing company headquartered in Kochi, Kerala, India.",
  headquarters: "Kochi, Kerala, India",
  officeAddress: "Kaithakkad, Pattimattam, Ernakulam, Kerala 683562, India",
  mapsUrl:
    "https://www.google.com/maps/place/meral+exports+and+imports+pvt+ltd/@10.0335318,76.4454895,17z/data=!3m1!4b1!4m6!3m5!1s0x3b080b33d0a8c6bd:0xceaa3458a216f004!8m2!3d10.0335318!4d76.4480698!16s%2Fg%2F11z7qltdxj",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=10.0335318,76.4480698&hl=en&z=15&output=embed",
  officeHours: "Monday – Saturday · 09:00 – 18:00 IST",
  emails: {
    general: "trade@meralexports.com",
    procurement: "procurement@meralexports.com",
    logistics: "logistics@meralexports.com",
  },
  whatsapp: {
    number: "919495965955",
    display: "+91 9495965955",
    url: "https://wa.me/919495965955",
  },
  logo: {
    src: "/images/logo/meral-wordmark.png",
    alt: "Meral Exports & Imports Pvt. Ltd.",
    width: 1784,
    height: 727,
  } satisfies ImageAsset,
  copyright: "© 2026 Meral Exports & Imports Pvt. Ltd. All rights reserved.",
} as const;
