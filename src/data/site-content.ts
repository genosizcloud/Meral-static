import exportMarketsData from "@/data/export-markets.json";
import type {
  BlogPost,
  BrandInfo,
  BusinessVertical,
  ExportMarketsDataset,
  LedgerPrinciple,
  OperationalPractice,
  SupplyChainCapability,
  TradeMarket,
} from "@/types/content";

export const HERO_MEDIA = {
  homepage: {
    src: "/images/hero/hero_meral_trade.jpg",
    alt: "Indian agricultural spices and grains with international maritime shipping port on the horizon",
    width: 1376,
    height: 768,
  },
  about: {
    src: "/images/about/intro_kerala_sourcing.jpg",
    alt: "Authentic agricultural sourcing and whole spices in Kerala, India",
    width: 896,
    height: 1200,
  },
  logistics: {
    src: "/images/banners/biz_imports_sourcing.jpg",
    alt: "International maritime container port at golden hour",
    width: 1200,
    height: 896,
  },
  contact: {
    src: "/images/banners/biz_global_solutions.jpg",
    alt: "Meral international trade coordination and port logistics",
    width: 1200,
    height: 896,
  },
} as const;

export const BUSINESS_VERTICALS: BusinessVertical[] = [
  {
    id: "food-exports",
    title: "Food Exports",
    description:
      "Exporting carefully selected Indian agricultural produce, spices, and frozen food specialties to international retail and foodservice partners.",
    href: "/products",
    image: {
      src: "/images/banners/biz_food_exports.jpg",
      alt: "Export-grade Indian agricultural produce and food shipments",
      width: 1200,
      height: 896,
    },
  },
  {
    id: "imports-global-sourcing",
    title: "Imports & Global Sourcing",
    description:
      "Identifying and procuring quality international food products and ingredients through vetted global supplier networks.",
    href: "/global-presence",
    image: {
      src: "/images/banners/biz_imports_sourcing.jpg",
      alt: "International maritime container terminal for global sourcing",
      width: 1200,
      height: 896,
    },
  },
  {
    id: "food-brands",
    title: "Food Brands",
    description:
      "Developing and scaling authentic consumer food brands—including Taste n Pick and Vanameya—for domestic and overseas shelves.",
    href: "/our-brands",
    image: {
      src: "/images/banners/biz_food_brands.jpg",
      alt: "Curated South Indian food brands and culinary heritage",
      width: 1200,
      height: 896,
    },
  },
  {
    id: "global-business-solutions",
    title: "Global Business Solutions",
    description:
      "Providing structured trade facilitation, market-entry coordination, and end-to-end supply chain partnerships across borders.",
    href: "/contact",
    image: {
      src: "/images/banners/biz_global_solutions.jpg",
      alt: "Modern international food logistics and distribution coordination",
      width: 1200,
      height: 896,
    },
  },
];

export const BRANDS: BrandInfo[] = [
  {
    slug: "taste-n-pick",
    name: "Taste n Pick",
    categoryLabel: "Frozen & Convenience",
    description:
      "Delivering authentic South Indian frozen foods—including Malabar Porotta, Vegetable Samosa, and Angamaly Mango Curry—crafted for modern international households and retail shelves.",
    image: {
      src: "/images/banners/brand_taste_n_pick.jpg",
      alt: "Taste n Pick frozen Indian food delicacies",
      width: 1376,
      height: 768,
    },
  },
  {
    slug: "vanameya",
    name: "Vanameya",
    categoryLabel: "Agricultural & Pantry",
    description:
      "Grounded in India’s agrarian heritage, Vanameya brings pure whole spices, grains, and natural food staples from trusted regional growers to international tables.",
    image: {
      src: "/images/banners/brand_vanameya.jpg",
      alt: "Vanameya natural Indian agricultural produce and pantry staples",
      width: 1376,
      height: 768,
    },
  },
];

export const EXPORT_MARKETS_DATA =
  exportMarketsData as ExportMarketsDataset;

export const TRADE_MARKETS: TradeMarket[] =
  EXPORT_MARKETS_DATA.destinations.map((dest) => ({
    id: dest.id,
    country: dest.countryName,
    status: dest.status,
    statusLabel: dest.statusLabel,
    description: dest.description ?? "",
  }));

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "spices",
    slug: "why-kerala-spices-are-sought-worldwide",
    topic: "spices",
    topicLabel: "Spices & Provenance",
    title: "Why Kerala Spices Are Sought Worldwide",
    summary:
      "From cardamom hills to global kitchens – discover what makes Kerala spices a premium export commodity.",
    excerpt:
      "Kerala’s climate, soil, and farming traditions produce aromatic, potent spices. Meral sources from trusted farmers and applies quality controls for moisture, colour, and essential oil content across cardamom, pepper, and turmeric.",
    paragraphs: [
      "Kerala’s unique tropical climate, mineral-rich soil, and generations of cultivation expertise produce spices with distinctive aroma and potency.",
      "Meral sources directly from trusted farmers and applies strict quality controls for moisture, natural colour, and essential oil content—focusing on flagship crops including cardamom, black pepper, and turmeric.",
      "For international wholesalers and retail brands, consistent grading across every lot ensures dependable culinary performance and shelf-life stability.",
    ],
    image: {
      src: "/images/products/prod_spices_produce.jpg",
      alt: "Aromatic Kerala cardamom, black pepper, and turmeric prepared for export",
      width: 1200,
      height: 896,
    },
  },
  {
    id: "documentation",
    slug: "export-documentation-quick-guide-for-food-importers",
    topic: "documentation",
    topicLabel: "Export Documentation",
    title: "Export Documentation: A Quick Guide for Food Importers",
    summary:
      "Understanding certificates, phytosanitary requirements and customs paperwork for smooth food imports.",
    excerpt:
      "Food imports may require a commercial invoice, packing list, bill of lading, certificate of origin, and phytosanitary certificate. Meral prepares destination-compliant paperwork and coordinates with customs brokers and shipping lines.",
    paragraphs: [
      "International food imports typically require a commercial invoice, detailed packing list, bill of lading, certificate of origin, and, where applicable, a phytosanitary certificate.",
      "Meral prepares all export documentation to match destination-country regulatory requirements and coordinates directly with customs brokers and shipping lines to prevent port delays.",
      "Importers planning a new shipment can contact our Kochi trade desk to request a documentation checklist tailored to their destination country and product category.",
    ],
    image: {
      src: "/images/banners/biz_global_solutions.jpg",
      alt: "International export trade documentation and logistics coordination",
      width: 1200,
      height: 896,
    },
  },
  {
    id: "seafood",
    slug: "frozen-seafood-exports-quality-from-port-to-plate",
    topic: "seafood",
    topicLabel: "Cold-Chain Logistics",
    title: "Frozen Seafood Exports: Quality From Port to Plate",
    summary:
      "How temperature-controlled logistics preserve freshness in our frozen fish and seafood export operations.",
    excerpt:
      "Seafood quality depends on careful harvesting, blast freezing, cold storage, and refrigerated transport. Meral partners with certified processing units, tracks shipments, and maintains temperature logs for clients in the Gulf and Southeast Asia.",
    paragraphs: [
      "Preserving seafood quality across international borders depends on rapid post-harvest handling, blast freezing, regulated cold storage, and uninterrupted refrigerated transport.",
      "Meral works with certified processing units, tracks shipments end-to-end, and maintains continuous temperature logs throughout ocean transit.",
      "Our cold-chain operations support institutional buyers and foodservice distributors across markets including the Gulf and Southeast Asia.",
    ],
    image: {
      src: "/images/miscellaneous/blog_frozen_seafood.jpg",
      alt: "Fresh-frozen Indian coastal seafood graded on crushed ice in cold-chain facility",
      width: 1200,
      height: 896,
    },
  },
];

export const WHY_MERAL_PILLARS: LedgerPrinciple[] = [
  {
    title: "Quality-Focused Sourcing",
    description:
      "Direct engagement with vetted growers and food producers across India to preserve provenance, freshness, and consistency.",
  },
  {
    title: "International Orientation",
    description:
      "Structured around global trade expectations, export documentation discipline, and cross-border retail readiness.",
  },
  {
    title: "Product Diversity",
    description:
      "A balanced portfolio spanning frozen culinary specialties, whole spices, agricultural commodities, and packaged food brands.",
  },
  {
    title: "Reliable Partnerships",
    description:
      "Long-term collaboration with distributors, importers, and retail buyers built on clear communication and dependable fulfillment.",
  },
  {
    title: "Customer-Focused Approach",
    description:
      "Tailored sourcing and responsive trade support aligned with the specific requirements of each destination market.",
  },
];

export const ABOUT_PRINCIPLES: LedgerPrinciple[] = [
  {
    title: "Consistent Product Quality",
    description:
      "Uniform grading, moisture verification, and sensory checks ensure every container meets agreed wholesale specifications across repeat orders.",
  },
  {
    title: "Reliable Contracts",
    description:
      "Transparent commercial terms, clear Incoterms alignment, and disciplined fulfilment schedules designed for long-term institutional buyers.",
  },
  {
    title: "Direct Grower Relationships",
    description:
      "Working closely with trusted agricultural producers and certified processing units across Kerala and key Indian growing regions.",
  },
  {
    title: "Traceable Sourcing",
    description:
      "Lot-level origin tracking from harvest and processing through cold-chain or dry-cargo consolidation at port.",
  },
  {
    title: "Clear Trade Documentation",
    description:
      "Destination-ready commercial invoices, packing lists, certificates of origin, and phytosanitary paperwork prepared without friction.",
  },
];

export const OPERATIONAL_PRACTICES: OperationalPractice[] = [
  {
    id: "export-practices",
    title: "Export Practices",
    description:
      "Structured export workflows covering FCL and LCL container consolidation, customs broker coordination, and compliance with destination-market food import regulations across the United Kingdom and expanding corridors.",
    icon: "public",
  },
  {
    id: "quality-inspection",
    title: "Quality Inspection",
    description:
      "Pre-shipment batch inspection evaluating moisture levels, colour consistency, essential oil potency for spices, and temperature-log verification for frozen food and seafood consignments.",
    icon: "verified",
  },
  {
    id: "shipping-packaging",
    title: "Shipping & Packaging",
    description:
      "Export-grade food packaging engineered for ocean and air transit—including moisture-barrier bulk sacks, retail-ready cartons, and blast-frozen reefer container stowage from Kochi’s maritime port.",
    icon: "inventory_2",
  },
  {
    id: "corporate-trade-details",
    title: "Corporate Trade Details",
    description:
      "Meral Exports & Imports Pvt. Ltd. operates under the Meral Group from Kochi, Kerala, India, supporting institutional importers, foodservice distributors, and international retail partners.",
    icon: "apartment",
  },
];

export const SUPPLY_CHAIN_CAPABILITIES: SupplyChainCapability[] = [
  {
    id: "origin-consolidation",
    title: "Origin Consolidation",
    description:
      "Direct sourcing from regional Indian growers and food producers with coordinated consolidation near Kochi’s port infrastructure.",
    image: {
      src: "/images/about/intro_kerala_sourcing.jpg",
      alt: "Origin sourcing and consolidation in Kochi, Kerala",
      width: 896,
      height: 1200,
    },
  },
  {
    id: "cold-chain-packaging",
    title: "Cold-Chain & Packaging",
    description:
      "Temperature-controlled handling for Taste n Pick frozen foods alongside protective export packaging for Vanameya produce.",
    image: {
      src: "/images/banners/biz_global_solutions.jpg",
      alt: "Cold-chain and export packaging coordination",
      width: 1200,
      height: 896,
    },
  },
  {
    id: "cross-border-fulfillment",
    title: "Cross-Border Fulfillment",
    description:
      "Disciplined export documentation, customs alignment, and freight coordination tailored to destination market requirements.",
    image: {
      src: "/images/banners/biz_food_exports.jpg",
      alt: "Export documentation and international port coordination",
      width: 1200,
      height: 896,
    },
  },
];

export const BUYER_SEGMENTS = [
  {
    id: "importers",
    label: "Importers",
    icon: "/images/business/importers.png",
  },
  {
    id: "distributors",
    label: "Distributors",
    icon: "/images/business/distributors.png",
  },
  {
    id: "wholesalers",
    label: "Wholesalers",
    icon: "/images/business/wholesalers.png",
  },
  {
    id: "retail-chains",
    label: "Retail Chains",
    icon: "/images/business/retail-chains.png",
  },
  {
    id: "supermarkets",
    label: "Supermarkets",
    icon: "/images/business/supermarkets.png",
  },
  {
    id: "foodservice-companies",
    label: "Foodservice Companies",
    icon: "/images/business/foodservice-companies.png",
  },
  {
    id: "horeca-suppliers",
    label: "HORECA Suppliers",
    icon: "/images/business/horeca-suppliers.png",
  },
  {
    id: "online-grocery",
    label: "Online Grocery",
    icon: "/images/business/online-grocery-businesses.png",
  },
] as const;

export const FACILITY_GALLERY = [
  {
    id: "processing-unit",
    title: "Automated Flatbread Line",
    src: "/images/gallery/facility/food-processing-unit.webp",
    alt: "Hygienic food processing production line",
  },
  {
    id: "manufacturing-facility",
    title: "Portioning & Forming",
    src: "/images/gallery/facility/frozen-manufacturing-facility.webp",
    alt: "Frozen food manufacturing and dough portioning conveyor",
  },
  {
    id: "processing-plant",
    title: "Traditional Steam Preparation",
    src: "/images/gallery/facility/modern-processing-plant.webp",
    alt: "Leaf-wrapped traditional snacks prepared on stainless steel trays",
  },
  {
    id: "kettle-line",
    title: "Batch Culinary Cooking",
    src: "/images/gallery/facility/kettle-cooking-line.webp",
    alt: "Commercial kettle preparation for curry and sweet batches",
  },
] as const;

