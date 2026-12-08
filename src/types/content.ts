export type ProductCategorySlug = "frozen" | "dried";

export type BrandSlug = "taste-n-pick" | "vanameya";

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProductSpecifications {
  origin: string;
  classification: string;
  packagingNote: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategorySlug;
  categoryLabel: string;
  subcategory: string;
  subcategorySlug: string;
  brand: BrandSlug;
  brandName: string;
  shortDescription: string;
  description: string;
  exportStatus: string;
  image: ImageAsset;
  galleryImages?: ImageAsset[];
  specifications?: ProductSpecifications;
  sourceAsset?: string;
  featured?: boolean;
}

export interface ProductCategory {
  slug: ProductCategorySlug;
  catalogFilterKey: "frozen" | "spices";
  indexLabel: string;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  ctaLabel: string;
  href: string;
  image: ImageAsset;
}

export interface BrandInfo {
  slug: BrandSlug;
  name: string;
  categoryLabel: string;
  description: string;
  image: ImageAsset;
}

export interface BusinessVertical {
  id: string;
  title: string;
  description: string;
  href: string;
  image: ImageAsset;
}

export interface TradeMarket {
  id: string;
  country: string;
  status: "active" | "expansion";
  statusLabel: string;
  description: string;
}

export interface ExportOriginConfig {
  id: string;
  countryName: string;
  cityLabel: string;
  isoCode: string;
  isoNumeric: string;
  coordinates: [number, number];
  flag: string;
  exportCategory: string;
  exportCategories?: string[];
  description?: string;
}

export interface ExportDestinationConfig {
  id: string;
  countryName: string;
  isoCode: string;
  isoNumeric: string;
  coordinates: [number, number];
  flag: string;
  status: "active" | "expansion";
  statusLabel: string;
  exportCategory: string;
  exportCategories?: string[];
  description?: string;
}

export interface ExportMarketsDataset {
  origin: ExportOriginConfig;
  destinations: ExportDestinationConfig[];
}

export interface BlogPost {
  id: string;
  slug: string;
  topic: "spices" | "documentation" | "seafood";
  topicLabel: string;
  title: string;
  summary: string;
  excerpt: string;
  paragraphs: string[];
  image: ImageAsset;
}

export interface LedgerPrinciple {
  title: string;
  description: string;
}

export interface OperationalPractice {
  id: string;
  title: string;
  description: string;
  icon: "public" | "verified" | "inventory_2" | "apartment";
}

export interface SupplyChainCapability {
  id: string;
  title: string;
  description: string;
  image: ImageAsset;
}

export interface NavItem {
  label: string;
  href: string;
  mobileLabel?: string;
}

export interface FooterColumn {
  title: string;
  links: NavItem[];
}
