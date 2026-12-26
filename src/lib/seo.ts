import type { Metadata } from "next";
import { getSiteUrl, SITE_CONFIG } from "@/config/site";
import type { BlogPost, Product } from "@/types/content";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

interface BuildPageMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: {
    url: string;
    width?: number;
    height?: number;
    alt?: string;
  };
  type?: "website" | "article";
  absoluteTitle?: boolean;
}

export function buildAbsoluteUrl(path: string): string {
  const base = getSiteUrl();
  if (!path || path === "/") return `${base}/`;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  image,
  type = "website",
  absoluteTitle = false,
}: BuildPageMetadataInput): Metadata {
  const canonicalUrl = buildAbsoluteUrl(path);
  const ogImage = image ?? {
    url: "/images/hero/hero_meral_trade.jpg",
    width: 1376,
    height: 768,
    alt: `${SITE_CONFIG.shortName} — Indian Food Exporters`,
  };
  const resolvedTitle = absoluteTitle ? { absolute: title } : title;
  const fullOgTitle = absoluteTitle ? title : `${title} — ${SITE_CONFIG.name}`;

  return {
    title: resolvedTitle,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: path === "/" ? "/" : path,
    },
    openGraph: {
      type,
      locale: "en_US",
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      title: fullOgTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullOgTitle,
      description,
      images: [ogImage.url],
    },
  };
}

export function buildOrganizationJsonLd() {
  const baseUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${baseUrl}/#organization`,
    name: SITE_CONFIG.name,
    alternateName: SITE_CONFIG.shortName,
    url: `${baseUrl}/`,
    logo: {
      "@type": "ImageObject",
      url: buildAbsoluteUrl(SITE_CONFIG.logo.src),
      width: SITE_CONFIG.logo.width,
      height: SITE_CONFIG.logo.height,
    },
    description: SITE_CONFIG.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Kaithakkad, Pattimattam",
      addressLocality: "Ernakulam",
      addressRegion: "Kerala",
      postalCode: "683562",
      addressCountry: "IN",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: SITE_CONFIG.emails.procurement,
        telephone: `+${SITE_CONFIG.whatsapp.number}`,
        areaServed: "Worldwide",
        availableLanguage: ["English"],
      },
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: SITE_CONFIG.emails.general,
        availableLanguage: ["English"],
      },
      {
        "@type": "ContactPoint",
        contactType: "logistics",
        email: SITE_CONFIG.emails.logistics,
        availableLanguage: ["English"],
      },
    ],
  };
}

export function buildWebsiteJsonLd() {
  const baseUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    name: SITE_CONFIG.name,
    url: `${baseUrl}/`,
    publisher: {
      "@id": `${baseUrl}/#organization`,
    },
  };
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: buildAbsoluteUrl(item.path),
    })),
  };
}

export function buildProductJsonLd(product: Product) {
  const baseUrl = getSiteUrl();
  const productUrl = buildAbsoluteUrl(
    `/products/${product.category}/${product.slug}`
  );

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${productUrl}#product`,
    name: product.name,
    description: product.description,
    image: [buildAbsoluteUrl(product.image.src)],
    sku: product.id,
    category: product.subcategory,
    brand: {
      "@type": "Brand",
      name: product.brandName,
    },
    manufacturer: {
      "@id": `${baseUrl}/#organization`,
    },
    countryOfOrigin: {
      "@type": "Country",
      name: "India",
    },
    url: productUrl,
  };
}

export function buildBlogPostingJsonLd(post: BlogPost) {
  const baseUrl = getSiteUrl();
  const postUrl = buildAbsoluteUrl(`/blog/${post.slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${postUrl}#article`,
    headline: post.title,
    description: post.summary,
    articleSection: post.topicLabel,
    image: buildAbsoluteUrl(post.image.src),
    url: postUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },
    author: {
      "@id": `${baseUrl}/#organization`,
    },
    publisher: {
      "@id": `${baseUrl}/#organization`,
    },
    articleBody: post.paragraphs.join("\n\n"),
  };
}

export function buildFaqJsonLd(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
