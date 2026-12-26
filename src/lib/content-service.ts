import { PRODUCT_CATEGORIES } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import {
  ABOUT_PRINCIPLES,
  BLOG_POSTS,
  BRANDS,
  BUSINESS_VERTICALS,
  OPERATIONAL_PRACTICES,
  SUPPLY_CHAIN_CAPABILITIES,
  TRADE_MARKETS,
  WHY_MERAL_PILLARS,
} from "@/data/site-content";
import type {
  BlogPost,
  BrandInfo,
  BusinessVertical,
  LedgerPrinciple,
  OperationalPractice,
  Product,
  ProductCategory,
  ProductCategorySlug,
  SupplyChainCapability,
  TradeMarket,
} from "@/types/content";

/**
 * Static content service abstraction.
 * Designed so future CMS/API integrations can replace the underlying data source
 * without changing page or component interfaces.
 */
export const contentService = {
  async getCategories(): Promise<ProductCategory[]> {
    return PRODUCT_CATEGORIES;
  },

  async getCategoryBySlug(slug: string): Promise<ProductCategory | undefined> {
    return PRODUCT_CATEGORIES.find((c) => c.slug === slug);
  },

  async getProducts(category?: ProductCategorySlug): Promise<Product[]> {
    if (!category) return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === category);
  },

  async getFeaturedProducts(): Promise<Product[]> {
    return PRODUCTS.filter((p) => p.featured);
  },

  async getProductBySlug(
    category: string,
    slug: string
  ): Promise<Product | undefined> {
    return PRODUCTS.find((p) => p.category === category && p.slug === slug);
  },

  async getBrands(): Promise<BrandInfo[]> {
    return BRANDS;
  },

  async getBusinessVerticals(): Promise<BusinessVertical[]> {
    return BUSINESS_VERTICALS;
  },

  async getTradeMarkets(): Promise<TradeMarket[]> {
    return TRADE_MARKETS;
  },

  async getBlogPosts(): Promise<BlogPost[]> {
    return BLOG_POSTS;
  },

  async getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
    return BLOG_POSTS.find((p) => p.slug === slug);
  },

  async getWhyMeralPillars(): Promise<LedgerPrinciple[]> {
    return WHY_MERAL_PILLARS;
  },

  async getAboutPrinciples(): Promise<LedgerPrinciple[]> {
    return ABOUT_PRINCIPLES;
  },

  async getOperationalPractices(): Promise<OperationalPractice[]> {
    return OPERATIONAL_PRACTICES;
  },

  async getSupplyChainCapabilities(): Promise<SupplyChainCapability[]> {
    return SUPPLY_CHAIN_CAPABILITIES;
  },
};
