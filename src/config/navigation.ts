import type { FooterColumn, NavItem } from "@/types/content";

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Our Brands", href: "/our-brands" },
  { label: "Global Presence", href: "/global-presence" },
  { label: "Insights", mobileLabel: "Trade Insights", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Products", href: "/products" },
      { label: "Trade Insights", href: "/blog" },
    ],
  },
  {
    title: "Our Business",
    links: [
      { label: "Food Exports", href: "/#business" },
      { label: "Global Logistics & Shipping", href: "/global-presence" },
      { label: "Food Brands", href: "/our-brands" },
      { label: "Request a Quote", href: "/contact" },
    ],
  },
  {
    title: "Brands & Contact",
    links: [
      { label: "Taste n Pick", href: "/our-brands#brands" },
      { label: "Vanameya", href: "/our-brands#brands" },
    ],
  },
];
