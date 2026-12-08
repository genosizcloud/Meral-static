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
    slug: "sambar-mix",
    name: "Sambar Vegetable Mix",
    subcategory: "Frozen Vegetables",
    subcategorySlug: "frozen-vegetables",
    src: "/images/products/frozen/vegetables/sambar-mix.webp",
    sourceAsset: "public/m1/frozen-vegetables/Sambar-Mix-a354615c.png",
  }),
];
