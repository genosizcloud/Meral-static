import type { Metadata } from "next";
import Script from "next/script";
import type { ReactNode } from "react";
import { AppMotionProvider } from "@/components/animations/MotionPrimitives";
import { InquiryModalProvider } from "@/components/common/InquiryModal";
import { JsonLd } from "@/components/common/JsonLd";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { getSiteUrl, SITE_CONFIG } from "@/config/site";
import { manrope, syne } from "@/lib/fonts";
import { buildOrganizationJsonLd, buildWebsiteJsonLd } from "@/lib/seo";
import "./globals.css";

const siteUrl = getSiteUrl();
const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE_CONFIG.shortName} — Indian Food Exporters | Frozen & Dried Foods`,
    template: `%s — ${SITE_CONFIG.shortName}`,
  },
  description: SITE_CONFIG.description,
  ...(gscVerification ? { verification: { google: gscVerification } } : {}),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    images: [
      {
        url: "/images/hero/hero_meral_trade.jpg",
        width: 1376,
        height: 768,
        alt: SITE_CONFIG.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    images: ["/images/hero/hero_meral_trade.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${syne.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased selection:bg-light-primary selection:text-light-on-primary">
        <JsonLd data={[buildOrganizationJsonLd(), buildWebsiteJsonLd()]} />
        {gaMeasurementId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaMeasurementId}');`}
            </Script>
          </>
        ) : null}
        <AppMotionProvider>
          <InquiryModalProvider>
            <Header />
            <main className="flex-1 overflow-x-clip">{children}</main>
            <Footer />
            <WhatsAppButton />
          </InquiryModalProvider>
        </AppMotionProvider>
      </body>
    </html>
  );
}
