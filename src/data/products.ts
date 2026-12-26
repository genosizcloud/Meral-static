import type { Product } from "@/types/content";

type FrozenSpecInput = {
  id: string;
  slug: string;
  name: string;
  subcategory:
    | "Frozen Coconut"
    | "Frozen Curries"
    | "Frozen Meals"
    | "Frozen Snacks"
    | "Frozen Sweets"
    | "Frozen Tapioca"
    | "Frozen Vegetables";
  subcategorySlug: string;
  src: string;
  width?: number;
  height?: number;
  sourceAsset: string;
  shortDescription?: string;
  description?: string;
  galleryImages?: Product["galleryImages"];
  featured?: boolean;
};

function createFrozenProduct(item: FrozenSpecInput): Product {
  const shortDesc =
    item.shortDescription ??
    `Export-ready ${item.name} in our ${item.subcategory} range, prepared for international retail and foodservice supply.`;
  const fullDesc =
    item.description ??
    `Traditional South Indian ${item.name} from our ${item.subcategory} export portfolio, processed under cold-chain discipline for international retail and wholesale buyers.`;

  return {
    id: item.id,
    slug: item.slug,
    name: item.name,
    category: "frozen",
    categoryLabel: `Taste n Pick · ${item.subcategory}`,
    subcategory: item.subcategory,
    subcategorySlug: item.subcategorySlug,
    brand: "taste-n-pick",
    brandName: "Taste n Pick",
    shortDescription: shortDesc,
    description: fullDesc,
    exportStatus: "Export Ready",
    image: {
      src: item.src,
      alt: `${item.name} — ${item.subcategory}`,
      width: item.width ?? 800,
      height: item.height ?? 800,
    },
    galleryImages: item.galleryImages,
    specifications: {
      origin: "Kochi, Kerala, India",
      classification: `Frozen · ${item.subcategory}`,
      packagingNote: "Export cold-chain format · Pack specs confirmed on RFQ",
    },
    sourceAsset: item.sourceAsset,
    featured: item.featured,
  };
}

type DriedSnackSpecInput = {
  id: string;
  slug: string;
  name: string;
  src: string;
  width?: number;
  height?: number;
};

function createDriedSnackProduct(item: DriedSnackSpecInput): Product {
  return {
    id: item.id,
    slug: item.slug,
    name: item.name,
    category: "dried",
    categoryLabel: "Taste n Pick · Dried Snacks",
    subcategory: "Dried Snacks",
    subcategorySlug: "dried-snacks",
    brand: "taste-n-pick",
    brandName: "Taste n Pick",
    shortDescription: `Export-ready ${item.name} in our Dried Snacks range, prepared for international retail and wholesale supply.`,
    description: `Traditional South Indian ${item.name} from our Dried Snacks export portfolio, packed in moisture-barrier formats for crispness and shelf-life stability across global markets.`,
    exportStatus: "Export Ready",
    image: {
      src: item.src,
      alt: `${item.name} — Dried Snacks`,
      width: item.width ?? 800,
      height: item.height ?? 800,
    },
    specifications: {
      origin: "Kochi, Kerala, India",
      classification: "Dried · Dried Snacks",
      packagingNote: "Moisture-barrier retail & bulk export packs · Pack specs confirmed on RFQ",
    },
    sourceAsset: `public${item.src}`,
  };
}

export const FROZEN_SUBCATEGORIES = [
  { slug: "all", label: "All Frozen" },
  { slug: "frozen-coconut", label: "Frozen Coconut" },
  { slug: "frozen-curries", label: "Frozen Curries" },
  { slug: "frozen-meals", label: "Frozen Meals" },
  { slug: "frozen-snacks", label: "Frozen Snacks" },
  { slug: "frozen-sweets", label: "Frozen Sweets" },
  { slug: "frozen-tapioca", label: "Frozen Tapioca" },
  { slug: "frozen-vegetables", label: "Frozen Vegetables" },
] as const;

export const DRIED_SUBCATEGORIES = [
  { slug: "all", label: "All Dried" },
  { slug: "dried-snacks", label: "Dried Snacks" },
  { slug: "spices-produce", label: "Spices & Produce" },
] as const;

export const PRODUCTS: Product[] = [
  // =========================================================================
  // FEATURED FLAGSHIP PRODUCTS (Shown on Homepage Product Showcase + Catalog)
  // =========================================================================
  createFrozenProduct({
    id: "vegetable-samosa",
    slug: "vegetable-samosa",
    name: "Vegetable Samosa",
    subcategory: "Frozen Snacks",
    subcategorySlug: "frozen-snacks",
    src: "/images/products/frozen/snacks/vegetable-samosa.webp",
    sourceAsset: "public/m1/frozen-snacks/Kerala-Samosa-1-3c273b15.webp",
    shortDescription:
      "Crisp, spiced vegetable pastry crafted for authentic taste and convenient international retail preparation.",
    description:
      "Crisp, traditionally spiced vegetable pastry crafted for authentic taste and convenient preparation across international retail and foodservice channels.",
    galleryImages: [
      {
        src: "/images/products/prod_vegetable_samosa.jpg",
        alt: "Vegetable Samosa plated serving suggestion — Taste n Pick",
        width: 1200,
        height: 896,
      },
    ],
    featured: true,
  }),
  createFrozenProduct({
    id: "malabar-porotta",
    slug: "malabar-porotta",
    name: "Malabar Porotta",
    subcategory: "Frozen Meals",
    subcategorySlug: "frozen-meals",
    src: "/images/products/frozen/meals/malabar-porotta.webp",
    sourceAsset: "public/m1/frozen-meals/Vishnu-Bhavan-Porotta-3dab491a.png",
    shortDescription:
      "Traditional flaky, multi-layered Kerala flatbread prepared for global households and foodservice kitchens.",
    description:
      "Authentic flaky, multi-layered Kerala flatbread prepared to preserve traditional texture and aroma for global households and commercial kitchens.",
    galleryImages: [
      {
        src: "/images/products/prod_malabar_porotta.jpg",
        alt: "Layered Malabar Porotta serving suggestion — Taste n Pick",
        width: 1200,
        height: 896,
      },
    ],
    featured: true,
  }),
  createFrozenProduct({
    id: "angamaly-mango-curry",
    slug: "angamaly-mango-curry",
    name: "Angamaly Mango Curry",
    subcategory: "Frozen Curries",
    subcategorySlug: "frozen-curries",
    src: "/images/products/frozen/curries/angamaly-mango-curry.webp",
    sourceAsset: "public/m1/Homepage/Angamaly-Mango-Curry-6391cb83.png",
    shortDescription:
      "Signature Kerala delicacy blending tender mango, aromatic spices, and rich regional culinary heritage.",
    description:
      "Signature regional Kerala dish uniting tender mango, aromatic spices, and traditional culinary craftsmanship in a convenient frozen format.",
    galleryImages: [
      {
        src: "/images/products/prod_angamaly_mango_curry.jpg",
        alt: "Angamaly Mango Curry clay-pot serving suggestion — Taste n Pick",
        width: 1200,
        height: 896,
      },
    ],
    featured: true,
  }),
  {
    id: "whole-spices-produce",
    slug: "whole-spices-agricultural-produce",
    name: "Whole Spices & Agricultural Produce",
    category: "dried",
    categoryLabel: "Vanameya · Spices & Produce",
    subcategory: "Spices & Produce",
    subcategorySlug: "spices-produce",
    brand: "vanameya",
    brandName: "Vanameya",
    shortDescription:
      "Carefully sourced Indian cardamom, black pepper, turmeric, and agricultural staples for global trade.",
    description:
      "Carefully sourced Indian cardamom, black pepper, turmeric, and agricultural staples selected for consistent international trade standards.",
    exportStatus: "Export Ready",
    image: {
      src: "/images/products/prod_spices_produce.jpg",
      alt: "Indian Whole Spices and Agricultural Produce — Vanameya",
      width: 1200,
      height: 896,
    },
    specifications: {
      origin: "Kochi, Kerala, India",
      classification: "Dried · Whole Spices & Pantry",
      packagingNote: "Moisture-barrier bulk sacks & retail packs confirmed on RFQ",
    },
    featured: true,
  },

  // =========================================================================
  // FROZEN COCONUT
  // =========================================================================
  createFrozenProduct({
    id: "frozen-grated-coconut",
    slug: "frozen-grated-coconut",
    name: "Frozen Grated Coconut",
    subcategory: "Frozen Coconut",
    subcategorySlug: "frozen-coconut",
    src: "/images/products/frozen/coconut/grated-coconut.webp",
    sourceAsset: "public/m1/frozen-coconut/Grated-Coconut-1-d24b477e.webp",
  }),
  createFrozenProduct({
    id: "frozen-sliced-coconut",
    slug: "frozen-sliced-coconut",
    name: "Frozen Sliced Coconut",
    subcategory: "Frozen Coconut",
    subcategorySlug: "frozen-coconut",
    src: "/images/products/frozen/coconut/sliced-coconut.webp",
    sourceAsset: "public/m1/all-categories/Frozen-Coconut-f8e489ab.png",
  }),

  // =========================================================================
  // FROZEN CURRIES
  // =========================================================================
  createFrozenProduct({
    id: "avial",
    slug: "avial",
    name: "Avial",
    subcategory: "Frozen Curries",
    subcategorySlug: "frozen-curries",
    src: "/images/products/frozen/curries/avial.webp",
    sourceAsset: "public/m1/frozen-curries/Avial-6fcf1ed4.png",
    galleryImages: [
      {
        src: "/images/gallery/products/avial-plate.webp",
        alt: "Avial close-up serving view",
        width: 400,
        height: 284,
      },
    ],
  }),
  createFrozenProduct({
    id: "cheera-thoran",
    slug: "cheera-thoran",
    name: "Cheera Thoran",
    subcategory: "Frozen Curries",
    subcategorySlug: "frozen-curries",
    src: "/images/products/frozen/curries/cheera-thoran.webp",
    sourceAsset: "public/m1/frozen-curries/Cheera-Thoran-7b4271ef.png",
  }),
  createFrozenProduct({
    id: "payar-thoran",
    slug: "payar-thoran",
    name: "Payar Thoran",
    subcategory: "Frozen Curries",
    subcategorySlug: "frozen-curries",
    src: "/images/products/frozen/curries/payar-thoran.webp",
    sourceAsset: "public/m1/frozen-curries/Frozen-Payar-thoran-39284906.webp",
  }),
  createFrozenProduct({
    id: "idichakka-thoran",
    slug: "idichakka-thoran",
    name: "Idichakka Thoran",
    subcategory: "Frozen Curries",
    subcategorySlug: "frozen-curries",
    src: "/images/products/frozen/curries/idichakka-thoran.webp",
    sourceAsset: "public/m1/Homepage/Idichakka-Thoran-537b22fa.png",
    galleryImages: [
      {
        src: "/images/gallery/products/idichakka-thoran-alt.webp",
        alt: "Idichakka Thoran alternate plated view",
        width: 400,
        height: 284,
      },
    ],
  }),
  createFrozenProduct({
    id: "kadala-curry",
    slug: "kadala-curry",
    name: "Kadala Curry",
    subcategory: "Frozen Curries",
    subcategorySlug: "frozen-curries",
    src: "/images/products/frozen/curries/kadala-curry.webp",
    sourceAsset: "public/m1/frozen-curries/Kadala-Curry-5839edcb.png",
    galleryImages: [
      {
        src: "/images/gallery/products/kadala-curry-alt.webp",
        alt: "Kadala Curry alternate plated view",
        width: 400,
        height: 284,
      },
    ],
  }),
  createFrozenProduct({
    id: "koorkka-mezhukkupuratty",
    slug: "koorkka-mezhukkupuratty",
    name: "Koorkka Mezhukkupuratty",
    subcategory: "Frozen Curries",
    subcategorySlug: "frozen-curries",
    src: "/images/products/frozen/curries/koorkka-mezhukkupuratty.webp",
    sourceAsset: "public/m1/frozen-curries/Koorkka-Mezhukkupuratty-d8c1bf60.png",
  }),
  createFrozenProduct({
    id: "kurukku-kalan",
    slug: "kurukku-kalan",
    name: "Kurukku Kalan",
    subcategory: "Frozen Curries",
    subcategorySlug: "frozen-curries",
    src: "/images/products/frozen/curries/kurukku-kalan.webp",
    sourceAsset: "public/m1/frozen-curries/Kurukku-Kalan-9d80967b.webp",
  }),
  createFrozenProduct({
    id: "payar-mezhukkupuratti",
    slug: "payar-mezhukkupuratti",
    name: "Payar Mezhukkupuratti",
    subcategory: "Frozen Curries",
    subcategorySlug: "frozen-curries",
    src: "/images/products/frozen/curries/payar-mezhukkupuratti.webp",
    sourceAsset: "public/m1/frozen-curries/Payar-Mezhukkupuratti-7cef3375.png",
  }),
  createFrozenProduct({
    id: "sambar-curry",
    slug: "sambar-curry",
    name: "Sambar Curry",
    subcategory: "Frozen Curries",
    subcategorySlug: "frozen-curries",
    src: "/images/products/frozen/curries/sambar-curry.webp",
    sourceAsset: "public/m1/Homepage/Sambar-Curry-1-051116bf.webp",
  }),
  createFrozenProduct({
    id: "vanpayar-thoran",
    slug: "vanpayar-thoran",
    name: "Vanpayar Thoran",
    subcategory: "Frozen Curries",
    subcategorySlug: "frozen-curries",
    src: "/images/products/frozen/curries/vanpayar-thoran.webp",
    sourceAsset: "public/m1/frozen-curries/Vanpayar-Thoran-f7f453d8.png",
  }),
  createFrozenProduct({
    id: "vazhachund-thoran",
    slug: "vazhachund-thoran",
    name: "Vazhachund Thoran",
    subcategory: "Frozen Curries",
    subcategorySlug: "frozen-curries",
    src: "/images/products/frozen/curries/vazhachund-thoran.webp",
    sourceAsset: "public/m1/frozen-curries/Vazhachund-Thoran-1-ac83bb87.webp",
  }),

  // =========================================================================
  // FROZEN MEALS
  // =========================================================================
  createFrozenProduct({
    id: "wheat-porotta",
    slug: "wheat-porotta",
    name: "Wheat Porotta",
    subcategory: "Frozen Meals",
    subcategorySlug: "frozen-meals",
    src: "/images/products/frozen/meals/wheat-porotta.webp",
    sourceAsset: "public/m1/frozen-meals/Vishnu-Bhavan-Wheat-Porotta-d7549f08.webp",
  }),
  createFrozenProduct({
    id: "brown-idiyappam",
    slug: "brown-idiyappam",
    name: "Brown Idiyappam",
    subcategory: "Frozen Meals",
    subcategorySlug: "frozen-meals",
    src: "/images/products/frozen/meals/idiyappam-brown.webp",
    sourceAsset: "public/m1/frozen-meals/Vishnu-Bhavan-Idiyappam-Brown-b61f05f2.png",
  }),
  createFrozenProduct({
    id: "white-idiyappam",
    slug: "white-idiyappam",
    name: "White Idiyappam",
    subcategory: "Frozen Meals",
    subcategorySlug: "frozen-meals",
    src: "/images/products/frozen/meals/idiyappam-white.webp",
    sourceAsset: "public/m1/frozen-meals/Vishnu-Bhavan-Idiyappam-White-7180216f.png",
  }),
  createFrozenProduct({
    id: "idiyappam-with-veg-stew",
    slug: "idiyappam-with-veg-stew",
    name: "Idiyappam with Veg Stew",
    subcategory: "Frozen Meals",
    subcategorySlug: "frozen-meals",
    src: "/images/products/frozen/meals/idiyappam-with-veg-stew.webp",
    sourceAsset: "public/m1/Homepage/Vishnu-Bhavan-Idiyappam-with-Veg-Stew-d4270dba.webp",
  }),
  createFrozenProduct({
    id: "idly-with-sambar",
    slug: "idly-with-sambar",
    name: "Idly with Sambar",
    subcategory: "Frozen Meals",
    subcategorySlug: "frozen-meals",
    src: "/images/products/frozen/meals/idly-with-sambar.webp",
    sourceAsset: "public/m1/frozen-meals/Vishnu-Bhavan-Idly-with-Sambar-6ec1b461.png",
  }),
  createFrozenProduct({
    id: "podi-idli",
    slug: "podi-idli",
    name: "Podi Idli",
    subcategory: "Frozen Meals",
    subcategorySlug: "frozen-meals",
    src: "/images/products/frozen/meals/podi-idli.webp",
    sourceAsset: "public/m1/frozen-meals/Vishnu-Bhavan-Podi-Idli-3c3f31d7.png",
  }),
  createFrozenProduct({
    id: "masala-dosa",
    slug: "masala-dosa",
    name: "Masala Dosa",
    subcategory: "Frozen Meals",
    subcategorySlug: "frozen-meals",
    src: "/images/products/frozen/meals/masala-dosa.webp",
    sourceAsset: "public/m1/frozen-meals/Vishnu-Bhavan-Masala-Dosa-00368df7.png",
  }),
  createFrozenProduct({
    id: "set-dosa-with-sagu",
    slug: "set-dosa-with-sagu",
    name: "Set Dosa with Sagu",
    subcategory: "Frozen Meals",
    subcategorySlug: "frozen-meals",
    src: "/images/products/frozen/meals/set-dosa-with-sagu.webp",
    sourceAsset: "public/m1/frozen-meals/Set-Dosa-with-Sagu-1-9790337f.webp",
  }),
  createFrozenProduct({
    id: "thattu-dosa-with-sambar",
    slug: "thattu-dosa-with-sambar",
    name: "Thattu Dosa with Sambar",
    subcategory: "Frozen Meals",
    subcategorySlug: "frozen-meals",
    src: "/images/products/frozen/meals/thattu-dosa-with-sambar.webp",
    sourceAsset: "public/m1/frozen-meals/Thattu-Dosa-with-Sambar-1-315f9e5c.webp",
  }),
  createFrozenProduct({
    id: "palappam",
    slug: "palappam",
    name: "Palappam",
    subcategory: "Frozen Meals",
    subcategorySlug: "frozen-meals",
    src: "/images/products/frozen/meals/palappam.webp",
    sourceAsset: "public/m1/Homepage/Vishnu-Bhavan-Palappam-45eb9871.webp",
  }),
  createFrozenProduct({
    id: "palappam-with-veg-stew",
    slug: "palappam-with-veg-stew",
    name: "Palappam with Veg Stew",
    subcategory: "Frozen Meals",
    subcategorySlug: "frozen-meals",
    src: "/images/products/frozen/meals/palappam-with-veg-stew.webp",
    sourceAsset: "public/m1/frozen-meals/VishnuBhavan-Palappam-with-Veg-Stew-4ae1a366.png",
  }),
  createFrozenProduct({
    id: "puttu-with-kadala",
    slug: "puttu-with-kadala",
    name: "Puttu with Kadala",
    subcategory: "Frozen Meals",
    subcategorySlug: "frozen-meals",
    src: "/images/products/frozen/meals/puttu-with-kadala.webp",
    sourceAsset: "public/m1/frozen-meals/Puttu-with-Kadala-92db7dd5.png",
  }),

  // =========================================================================
  // FROZEN SNACKS
  // =========================================================================
  createFrozenProduct({
    id: "vegetable-puffs",
    slug: "vegetable-puffs",
    name: "Vegetable Puffs",
    subcategory: "Frozen Snacks",
    subcategorySlug: "frozen-snacks",
    src: "/images/products/frozen/snacks/vegetable-puffs.webp",
    sourceAsset: "public/m1/frozen-snacks/Vegetable-Puffs-1-db97302b.webp",
  }),
  createFrozenProduct({
    id: "parippuvada",
    slug: "parippuvada",
    name: "Parippuvada",
    subcategory: "Frozen Snacks",
    subcategorySlug: "frozen-snacks",
    src: "/images/products/frozen/snacks/parippuvada.webp",
    sourceAsset: "public/m1/frozen-snacks/Parippuvada-c3c378d3.png",
    galleryImages: [
      {
        src: "/images/gallery/products/dal-vada-alt.webp",
        alt: "Parippuvada alternate plated view",
        width: 400,
        height: 284,
      },
    ],
  }),
  createFrozenProduct({
    id: "ullivada",
    slug: "ullivada",
    name: "Ullivada",
    subcategory: "Frozen Snacks",
    subcategorySlug: "frozen-snacks",
    src: "/images/products/frozen/snacks/ullivada.webp",
    sourceAsset: "public/m1/frozen-snacks/Ullivada-3e62a33c.png",
  }),
  createFrozenProduct({
    id: "medu-vada",
    slug: "medu-vada",
    name: "Medu Vada",
    subcategory: "Frozen Snacks",
    subcategorySlug: "frozen-snacks",
    src: "/images/products/frozen/snacks/medu-vada.webp",
    sourceAsset: "public/m1/Homepage/Medu-Vada-4db97edc.png",
  }),
  createFrozenProduct({
    id: "banana-fritters",
    slug: "banana-fritters",
    name: "Banana Fritters",
    subcategory: "Frozen Snacks",
    subcategorySlug: "frozen-snacks",
    src: "/images/products/frozen/snacks/banana-fritters.webp",
    sourceAsset: "public/m1/Homepage/Banana-Fritters-d01b1eb5.png",
    galleryImages: [
      {
        src: "/images/gallery/products/banana-fry-alt.webp",
        alt: "Banana Fritters served on banana leaf",
        width: 400,
        height: 284,
      },
    ],
  }),
  createFrozenProduct({
    id: "pazham-puzhingiyathu",
    slug: "pazham-puzhingiyathu",
    name: "Pazham Puzhingiyathu",
    subcategory: "Frozen Snacks",
    subcategorySlug: "frozen-snacks",
    src: "/images/products/frozen/snacks/pazham-puzhingiyathu.webp",
    sourceAsset: "public/m1/frozen-snacks/Pazham-Puzhingiyathu-1-b66a3f92.webp",
  }),
  createFrozenProduct({
    id: "unniyappam",
    slug: "unniyappam",
    name: "Unniyappam",
    subcategory: "Frozen Snacks",
    subcategorySlug: "frozen-snacks",
    src: "/images/products/frozen/snacks/unniyappam.webp",
    sourceAsset: "public/m1/frozen-snacks/Unniyappam-3aeb53da.png",
  }),
  createFrozenProduct({
    id: "neyyappam",
    slug: "neyyappam",
    name: "Neyyappam",
    subcategory: "Frozen Snacks",
    subcategorySlug: "frozen-snacks",
    src: "/images/products/frozen/snacks/neyyappam.webp",
    sourceAsset: "public/m1/frozen-snacks/Neyyappam-61bfba1c.png",
  }),
  createFrozenProduct({
    id: "vattayappam",
    slug: "vattayappam",
    name: "Vattayappam",
    subcategory: "Frozen Snacks",
    subcategorySlug: "frozen-snacks",
    src: "/images/products/frozen/snacks/vattayappam.webp",
    sourceAsset: "public/m1/frozen-snacks/Vattayappam-1-8661cdf1.webp",
  }),
  createFrozenProduct({
    id: "kozhukatta",
    slug: "kozhukatta",
    name: "Kozhukatta",
    subcategory: "Frozen Snacks",
    subcategorySlug: "frozen-snacks",
    src: "/images/products/frozen/snacks/kozhukatta.webp",
    sourceAsset: "public/m1/frozen-snacks/Vishnu-Bhavan-Kozhukatta-7581dc57.png",
  }),
  createFrozenProduct({
    id: "sughiyan",
    slug: "sughiyan",
    name: "Sughiyan",
    subcategory: "Frozen Snacks",
    subcategorySlug: "frozen-snacks",
    src: "/images/products/frozen/snacks/sughiyan.webp",
    sourceAsset: "public/m1/frozen-snacks/Vishnu-Bhavan-Sughiyan-e80c9887.webp",
  }),
  createFrozenProduct({
    id: "kumbilappam",
    slug: "kumbilappam",
    name: "Kumbilappam",
    subcategory: "Frozen Snacks",
    subcategorySlug: "frozen-snacks",
    src: "/images/products/frozen/snacks/kumbilappam.webp",
    sourceAsset: "public/m1/Homepage/Vishnu-Bhavan-Frozen-Kumbilappam-4fd25d86.png",
    galleryImages: [
      {
        src: "/images/gallery/products/kumbilappam-basket.webp",
        alt: "Leaf-wrapped Kumbilappam in woven basket",
        width: 800,
        height: 847,
      },
    ],
  }),
  createFrozenProduct({
    id: "elayada-jackfruit",
    slug: "elayada-jackfruit",
    name: "Elayada (Jackfruit)",
    subcategory: "Frozen Snacks",
    subcategorySlug: "frozen-snacks",
    src: "/images/products/frozen/snacks/elayada-jackfruit.webp",
    width: 1000,
    height: 1059,
    sourceAsset: "public/m1/frozen-snacks/elayada_jackfruit-7cce63ba.webp",
  }),
  createFrozenProduct({
    id: "elayada-jaggery",
    slug: "elayada-jaggery",
    name: "Elayada (Jaggery)",
    subcategory: "Frozen Snacks",
    subcategorySlug: "frozen-snacks",
    src: "/images/products/frozen/snacks/elayada-jaggery.webp",
    width: 1000,
    height: 1059,
    sourceAsset: "public/m1/frozen-snacks/elayada_jaggery-e9f068d5.webp",
  }),

  // =========================================================================
  // FROZEN SWEETS
  // =========================================================================
  createFrozenProduct({
    id: "ada-pradhaman",
    slug: "ada-pradhaman",
    name: "Ada Pradhaman",
    subcategory: "Frozen Sweets",
    subcategorySlug: "frozen-sweets",
    src: "/images/products/frozen/sweets/ada-pradhaman.webp",
    sourceAsset: "public/m1/Homepage/Ada-pradhaman-abd6dc42.webp",
  }),
  createFrozenProduct({
    id: "kadumpayasam",
    slug: "kadumpayasam",
    name: "Kadumpayasam",
    subcategory: "Frozen Sweets",
    subcategorySlug: "frozen-sweets",
    src: "/images/products/frozen/sweets/kadumpayasam.webp",
    width: 1000,
    height: 1059,
    sourceAsset: "public/m1/frozen-sweets/kadumpayasam-74d23507.webp",
  }),
  createFrozenProduct({
    id: "palada-payasam",
    slug: "palada-payasam",
    name: "Palada Payasam",
    subcategory: "Frozen Sweets",
    subcategorySlug: "frozen-sweets",
    src: "/images/products/frozen/sweets/palada-payasam.webp",
    sourceAsset: "public/m1/frozen-sweets/Vishnu-Bhavan-Palada-Payasam-3a700238.webp",
  }),
  createFrozenProduct({
    id: "chakka-varattiyathu",
    slug: "chakka-varattiyathu",
    name: "Chakka Varattiyathu",
    subcategory: "Frozen Sweets",
    subcategorySlug: "frozen-sweets",
    src: "/images/products/frozen/sweets/chakka-varattiyathu.webp",
    sourceAsset: "public/m1/frozen-sweets/Vishnu-Bhavan-Chakka-Varattiyathu-3e3e6b1e.png",
    galleryImages: [
      {
        src: "/images/gallery/products/chakka-varattiyathu-uruli.webp",
        alt: "Chakka Varattiyathu in traditional brass uruli with fresh jackfruit",
        width: 400,
        height: 284,
      },
    ],
  }),

  // =========================================================================
  // FROZEN TAPIOCA
  // =========================================================================
  createFrozenProduct({
    id: "tapioca-cylinders",
    slug: "tapioca-cylinders",
    name: "Tapioca Cylinders (Drumstick Cut)",
    subcategory: "Frozen Tapioca",
    subcategorySlug: "frozen-tapioca",
    src: "/images/products/frozen/tapioca/tapioca-cylinders.webp",
    sourceAsset: "public/m1/frozen-tapioca/Tapioca-Drumstick-fd558f2e.webp",
  }),
  createFrozenProduct({
    id: "tapioca-sliced",
    slug: "tapioca-sliced",
    name: "Tapioca Sliced",
    subcategory: "Frozen Tapioca",
    subcategorySlug: "frozen-tapioca",
    src: "/images/products/frozen/tapioca/tapioca-sliced.webp",
    sourceAsset: "public/m1/frozen-tapioca/Tapioca-Sliced-1-a7c4cadc.webp",
  }),

  // =========================================================================
  // FROZEN VEGETABLES
  // =========================================================================
  createFrozenProduct({
    id: "frozen-drumstick",
    slug: "frozen-drumstick",
    name: "Frozen Drumstick",
    subcategory: "Frozen Vegetables",
    subcategorySlug: "frozen-vegetables",
    src: "/images/products/frozen/vegetables/frozen-drumstick.webp",
    sourceAsset: "public/m1/frozen-vegetables/Frozen-Drumstick-25fe3310.png",
  }),
  createFrozenProduct({
    id: "raw-mango-sliced",
    slug: "raw-mango-sliced",
    name: "Raw Mango Sliced",
    subcategory: "Frozen Vegetables",
    subcategorySlug: "frozen-vegetables",
    src: "/images/products/frozen/vegetables/raw-mango-sliced.webp",
    sourceAsset: "public/m1/frozen-vegetables/Raw-Mango-Sliced-1-fbd67a85.webp",
  }),
  createFrozenProduct({
    id: "red-baby-onions",
    slug: "red-baby-onions",
    name: "Red Baby Onions",
    subcategory: "Frozen Vegetables",
    subcategorySlug: "frozen-vegetables",
    src: "/images/products/frozen/vegetables/red-baby-onions.webp",
    sourceAsset: "public/m1/frozen-vegetables/Red-Baby-Onions-2c794762.png",
  }),
  createFrozenProduct({
    id: "sambar-mix",
    slug: "sambar-vegetable-mix",
    name: "Sambar Vegetable Mix",
    subcategory: "Frozen Vegetables",
    subcategorySlug: "frozen-vegetables",
    src: "/images/products/frozen/vegetables/sambar-mix.webp",
    sourceAsset: "public/m1/frozen-vegetables/Sambar-Mix-a354615c.png",
  }),

  // =========================================================================
  // DRIED SNACKS
  // =========================================================================
  createDriedSnackProduct({
    id: "dried-2-layer-murukku-1",
    slug: "2-layer-murukku-1",
    name: "2 Layer Murukku (1)",
    src: "/images/products/dried_snacks/2 Layer Murukku (1).webp",
  }),
  createDriedSnackProduct({
    id: "dried-2-layer-murukku",
    slug: "2-layer-murukku",
    name: "2 Layer Murukku",
    src: "/images/products/dried_snacks/2 Layer Murukku.webp",
  }),
  createDriedSnackProduct({
    id: "dried-3g",
    slug: "3g",
    name: "3G",
    src: "/images/products/dried_snacks/3G.webp",
  }),
  createDriedSnackProduct({
    id: "dried-4-layer-murukku-2",
    slug: "4-layer-murukku-2",
    name: "4 Layer Murukku (2)",
    src: "/images/products/dried_snacks/4 Layer Murukku (2).webp",
  }),
  createDriedSnackProduct({
    id: "dried-4-layer-murukku",
    slug: "4-layer-murukku",
    name: "4 Layer Murukku",
    src: "/images/products/dried_snacks/4 Layer Murukku.webp",
  }),
  createDriedSnackProduct({
    id: "dried-abcd-biscuit",
    slug: "abcd-biscuit",
    name: "ABCD Biscuit",
    src: "/images/products/dried_snacks/ABCDBiscuit.webp",
  }),
  createDriedSnackProduct({
    id: "dried-banana-chips",
    slug: "banana-chips",
    name: "Banana Chips",
    src: "/images/products/dried_snacks/Banana Chips.webp",
  }),
  createDriedSnackProduct({
    id: "dried-beetroot-murukku",
    slug: "beetroot-murukku",
    name: "Beetroot Murukku",
    src: "/images/products/dried_snacks/Beetroot Murukku.webp",
  }),
  createDriedSnackProduct({
    id: "dried-bhoondhi",
    slug: "bhoondhi",
    name: "Bhoondhi",
    src: "/images/products/dried_snacks/Bhoondhi.webp",
  }),
  createDriedSnackProduct({
    id: "dried-black-ellu-pakkavada",
    slug: "black-ellu-pakkavada",
    name: "Black Ellu Pakkavada",
    src: "/images/products/dried_snacks/BlackelluPakkavada.webp",
  }),
  createDriedSnackProduct({
    id: "dried-bombay-mixture",
    slug: "bombay-mixture",
    name: "Bombay Mixture",
    src: "/images/products/dried_snacks/Bombay Mixture.webp",
  }),
  createDriedSnackProduct({
    id: "dried-cashew-biscuit",
    slug: "cashew-biscuit",
    name: "Cashew Biscuit",
    src: "/images/products/dried_snacks/Cashew Biscuit.webp",
  }),
  createDriedSnackProduct({
    id: "dried-cheeda",
    slug: "cheeda",
    name: "Cheeda",
    src: "/images/products/dried_snacks/Cheeda.webp",
  }),
  createDriedSnackProduct({
    id: "dried-chilly-malabar-murukku",
    slug: "chilly-malabar-murukku",
    name: "Chilly Malabar Murukku",
    src: "/images/products/dried_snacks/Chilly Malabar Murukku.webp",
  }),
  createDriedSnackProduct({
    id: "dried-corn",
    slug: "corn",
    name: "Corn",
    src: "/images/products/dried_snacks/Corn.webp",
  }),
  createDriedSnackProduct({
    id: "dried-dal-mixture",
    slug: "dal-mixture",
    name: "Dal Mixture",
    src: "/images/products/dried_snacks/Dal Mixture.webp",
  }),
  createDriedSnackProduct({
    id: "dried-diamond-cut",
    slug: "diamond-cut",
    name: "Diamond Cut",
    src: "/images/products/dried_snacks/Diamond cut.webp",
  }),
  createDriedSnackProduct({
    id: "dried-egg-biscuit",
    slug: "egg-biscuit",
    name: "Egg Biscuit",
    src: "/images/products/dried_snacks/Egg Biscuit.webp",
  }),
  createDriedSnackProduct({
    id: "dried-ellu-pakkavada",
    slug: "ellu-pakkavada",
    name: "Ellu Pakkavada",
    src: "/images/products/dried_snacks/Ellu Pakkavada.webp",
  }),
  createDriedSnackProduct({
    id: "dried-flower-murukku",
    slug: "flower-murukku",
    name: "Flower Murukku",
    src: "/images/products/dried_snacks/Flower Murukku.webp",
  }),
  createDriedSnackProduct({
    id: "dried-gatti",
    slug: "gatti",
    name: "Gatti",
    src: "/images/products/dried_snacks/Gatti.webp",
  }),
  createDriedSnackProduct({
    id: "dried-green-peas",
    slug: "green-peas",
    name: "Green Peas",
    src: "/images/products/dried_snacks/Green peas.webp",
  }),
  createDriedSnackProduct({
    id: "dried-greenpeas-mixture",
    slug: "greenpeas-mixture",
    name: "Greenpeas Mixture",
    src: "/images/products/dried_snacks/Greenpeas Mixture.webp",
  }),
  createDriedSnackProduct({
    id: "dried-jyyer-mixture",
    slug: "jyyer-mixture",
    name: "Jyyer Mixture",
    src: "/images/products/dried_snacks/Jyyer Mixture.webp",
  }),
  createDriedSnackProduct({
    id: "dried-kara-seva",
    slug: "kara-seva",
    name: "Kara Seva",
    src: "/images/products/dried_snacks/Kara seva.webp",
  }),
  createDriedSnackProduct({
    id: "dried-katti-pakkavada",
    slug: "katti-pakkavada",
    name: "Katti Pakkavada",
    src: "/images/products/dried_snacks/KattiPakkavada.webp",
  }),
  createDriedSnackProduct({
    id: "dried-kurkure",
    slug: "kurkure",
    name: "Kurkure",
    src: "/images/products/dried_snacks/Kurkure.webp",
  }),
  createDriedSnackProduct({
    id: "dried-kuzhal-murukku",
    slug: "kuzhal-murukku",
    name: "Kuzhal Murukku",
    src: "/images/products/dried_snacks/Kuzhal Murukku.webp",
  }),
  createDriedSnackProduct({
    id: "dried-masala-murukku",
    slug: "masala-murukku",
    name: "Masala Murukku",
    src: "/images/products/dried_snacks/Masala Murukku.webp",
  }),
  createDriedSnackProduct({
    id: "dried-mulak-mixture",
    slug: "mulak-mixture",
    name: "Mulak Mixture",
    src: "/images/products/dried_snacks/Mulak Mixture.webp",
  }),
  createDriedSnackProduct({
    id: "dried-nice-mixture",
    slug: "nice-mixture",
    name: "Nice Mixture",
    src: "/images/products/dried_snacks/Nice Mixture.webp",
  }),
  createDriedSnackProduct({
    id: "dried-no-6",
    slug: "no-6",
    name: "No.6",
    src: "/images/products/dried_snacks/No.6.webp",
  }),
  createDriedSnackProduct({
    id: "dried-ola-murukku",
    slug: "ola-murukku",
    name: "Ola Murukku",
    src: "/images/products/dried_snacks/Ola Murukku.webp",
  }),
  createDriedSnackProduct({
    id: "dried-onion-mixture-ii",
    slug: "onion-mixture-ii",
    name: "Onion Mixture II",
    src: "/images/products/dried_snacks/Onion Mixture II.webp",
  }),
  createDriedSnackProduct({
    id: "dried-onion-mixture",
    slug: "onion-mixture",
    name: "Onion Mixture",
    src: "/images/products/dried_snacks/Onion Mixture.webp",
  }),
  createDriedSnackProduct({
    id: "dried-onion-murukku",
    slug: "onion-murukku",
    name: "Onion Murukku",
    src: "/images/products/dried_snacks/Onion Murukku.webp",
  }),
  createDriedSnackProduct({
    id: "dried-onion-pakkavada",
    slug: "onion-pakkavada",
    name: "Onion Pakkavada",
    src: "/images/products/dried_snacks/onion pakkavada.webp",
  }),
  createDriedSnackProduct({
    id: "dried-payyoli-mixture",
    slug: "payyoli-mixture",
    name: "Payyoli Mixture",
    src: "/images/products/dried_snacks/Payyoli Mixture.webp",
  }),
  createDriedSnackProduct({
    id: "dried-peanut-mixture",
    slug: "peanut-mixture",
    name: "Peanut Mixture",
    src: "/images/products/dried_snacks/Peanut Mixture.webp",
  }),
  createDriedSnackProduct({
    id: "dried-pepper-murukku",
    slug: "pepper-murukku",
    name: "Pepper Murukku",
    src: "/images/products/dried_snacks/Pepper Murukku.webp",
  }),
  createDriedSnackProduct({
    id: "dried-pepper-seva",
    slug: "pepper-seva",
    name: "Pepper Seva",
    src: "/images/products/dried_snacks/Pepper seva.webp",
  }),
  createDriedSnackProduct({
    id: "dried-pongala",
    slug: "pongala",
    name: "Pongala",
    src: "/images/products/dried_snacks/Pongala.webp",
  }),
  createDriedSnackProduct({
    id: "dried-poo-murukku",
    slug: "poo-murukku",
    name: "Poo Murukku",
    src: "/images/products/dried_snacks/Poo Murukku.webp",
  }),
  createDriedSnackProduct({
    id: "dried-pups",
    slug: "pups",
    name: "Pups",
    src: "/images/products/dried_snacks/Pups.webp",
  }),
  createDriedSnackProduct({
    id: "dried-ragi-murukku",
    slug: "ragi-murukku",
    name: "Ragi Murukku",
    src: "/images/products/dried_snacks/Ragi Murukku.webp",
  }),
  createDriedSnackProduct({
    id: "dried-ragi-pakkavada",
    slug: "ragi-pakkavada",
    name: "Ragi Pakkavada",
    src: "/images/products/dried_snacks/Ragi Pakkavada.webp",
  }),
  createDriedSnackProduct({
    id: "dried-rice-murukku",
    slug: "rice-murukku",
    name: "Rice Murukku",
    src: "/images/products/dried_snacks/Rice murukku.webp",
  }),
  createDriedSnackProduct({
    id: "dried-ring-murukku",
    slug: "ring-murukku",
    name: "Ring Murukku",
    src: "/images/products/dried_snacks/Ring murukku.webp",
  }),
  createDriedSnackProduct({
    id: "dried-rusk",
    slug: "rusk",
    name: "Rusk",
    src: "/images/products/dried_snacks/Rusk.webp",
  }),
  createDriedSnackProduct({
    id: "dried-sand-roasted-peanut",
    slug: "sand-roasted-peanut",
    name: "Sand Roasted Peanut",
    src: "/images/products/dried_snacks/Sand roasted peanut.webp",
  }),
  createDriedSnackProduct({
    id: "dried-seva",
    slug: "seva",
    name: "Seva",
    src: "/images/products/dried_snacks/Seva.webp",
  }),
  createDriedSnackProduct({
    id: "dried-sliced-tapioca",
    slug: "sliced-tapioca",
    name: "Sliced Tapioca",
    src: "/images/products/dried_snacks/Sliced Tapioca.webp",
  }),
  createDriedSnackProduct({
    id: "dried-sp-iyyer-mixture",
    slug: "sp-iyyer-mixture",
    name: "SP Iyyer Mixture",
    src: "/images/products/dried_snacks/SP Iyyer Mixture.webp",
  }),
  createDriedSnackProduct({
    id: "dried-sp-malabar-murukku",
    slug: "sp-malabar-murukku",
    name: "SP Malabar Murukku",
    src: "/images/products/dried_snacks/Sp Malabar Murukku.webp",
  }),
  createDriedSnackProduct({
    id: "dried-sp-ola-murukku",
    slug: "sp-ola-murukku",
    name: "SP Ola Murukku",
    src: "/images/products/dried_snacks/Sp Ola Murukku.webp",
  }),
  createDriedSnackProduct({
    id: "dried-sp-pongala",
    slug: "sp-pongala",
    name: "SP Pongala",
    src: "/images/products/dried_snacks/SP Pongala.webp",
  }),
  createDriedSnackProduct({
    id: "dried-spicy-2-layer-murukku",
    slug: "spicy-2-layer-murukku",
    name: "Spicy 2 Layer Murukku",
    src: "/images/products/dried_snacks/Spicy 2 Layer Murukku.webp",
  }),
  createDriedSnackProduct({
    id: "dried-spicy-bombay-mixture",
    slug: "spicy-bombay-mixture",
    name: "Spicy Bombay Mixture",
    src: "/images/products/dried_snacks/Spicy Bombay Mixture.webp",
  }),
  createDriedSnackProduct({
    id: "dried-spicy-chilly",
    slug: "spicy-chilly",
    name: "Spicy Chilly",
    src: "/images/products/dried_snacks/Spicy Chilly.webp",
  }),
  createDriedSnackProduct({
    id: "dried-spicy-rice-murukku",
    slug: "spicy-rice-murukku",
    name: "Spicy Rice Murukku",
    src: "/images/products/dried_snacks/Spicy Rice Murukku.webp",
  }),
  createDriedSnackProduct({
    id: "dried-spring-murukku",
    slug: "spring-murukku",
    name: "Spring Murukku",
    src: "/images/products/dried_snacks/Spring Murukku.webp",
  }),
  createDriedSnackProduct({
    id: "dried-sweet-banana-chips",
    slug: "sweet-banana-chips",
    name: "Sweet Banana Chips",
    src: "/images/products/dried_snacks/Sweet Banana Chips.webp",
  }),
  createDriedSnackProduct({
    id: "dried-tapioca-chips",
    slug: "tapioca-chips",
    name: "Tapioca Chips",
    src: "/images/products/dried_snacks/Tapioca Chips.webp",
  }),
  createDriedSnackProduct({
    id: "dried-thundu-murukku",
    slug: "thundu-murukku",
    name: "Thundu Murukku",
    src: "/images/products/dried_snacks/Thundu Murukku.webp",
  }),
  createDriedSnackProduct({
    id: "dried-tomato-mixture",
    slug: "tomato-mixture",
    name: "Tomato Mixture",
    src: "/images/products/dried_snacks/Tomato Mixture.webp",
  }),
  createDriedSnackProduct({
    id: "dried-tomato-murukku-1",
    slug: "tomato-murukku-1",
    name: "Tomato Murukku (1)",
    src: "/images/products/dried_snacks/Tomato Murukku (1).webp",
  }),
  createDriedSnackProduct({
    id: "dried-tomato-murukku",
    slug: "tomato-murukku",
    name: "Tomato Murukku",
    src: "/images/products/dried_snacks/Tomato Murukku.webp",
  }),
  createDriedSnackProduct({
    id: "dried-white-pakkavada",
    slug: "white-pakkavada",
    name: "White Pakkavada",
    src: "/images/products/dried_snacks/White pakkavada.webp",
  }),
];
