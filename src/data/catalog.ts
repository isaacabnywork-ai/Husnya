export type CategorySlug =
  | "all"
  | "chikankari-kurtis"
  | "kurta-sets"
  | "short-kurtas"
  | "sleeveless-kurtis"
  | "handwork-suits"
  | "jewellery-accessories";

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: CategorySlug;
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  badge?: "New" | "Bestseller" | "Limited" | "Sale";
  rating: number;
  reviewsCount: number;
  images: string[];
  sizes: string[];
  colors: { name: string; hex: string }[];
  fabric: string;
  embroidery: string;
  occasion: string;
  description: string;
  details: string[];
  care: string[];
  inStock: boolean;
  featured?: boolean;
}

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  tagline: string;
  image: string;
  count: number;
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imagePosition?: string;
}

export const BRAND_INFO = {
  name: "HUSNYA",
  tagline: "BY DIVYA JAISWAL",
  description:
    "Authentic Lucknowi Chikankari, heirloom handwork ensembles, and artisan jewellery — handcrafted with love from the heart of India.",
  instagram: "https://www.instagram.com/husnya_chikankari/",
  instagramHandle: "@husnya_chikankari",
  location: "Lucknow, Uttar Pradesh, India",
  email: "care@husnya.com",
  shippingNote: "Complimentary Express Shipping across India on orders above ₹2,499",
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "royal-anarkali",
    eyebrow: "Festive Edit 2026",
    title: "Royal Midnight Anarkali",
    subtitle: "Flowing tiered georgette paired with hand-finished gota dupatta.",
    ctaLabel: "Shop Now",
    ctaHref: "/product/royal-midnight-georgette-anarkali-set",
    image: "/images/husnya/hero-1.webp",
    imagePosition: "center 18%",
  },
  {
    id: "rose-chikankari",
    eyebrow: "Pure Lucknowi Craft",
    title: "Dusty Rose Chikankari",
    subtitle: "Delicate white resham hand embroidery on breathable pure cotton.",
    ctaLabel: "Shop Now",
    ctaHref: "/product/dusty-rose-lucknowi-chikankari-kurta",
    image: "/images/husnya/hero-3.jpg",
    imagePosition: "center 15%",
  },
  {
    id: "kashmiri-ivory",
    eyebrow: "Artisan Handwork",
    title: "Ivory Floral Short Kurti",
    subtitle: "Crimson and olive botanical threadwork tailored for effortless poise.",
    ctaLabel: "Shop Now",
    ctaHref: "/product/ivory-floral-handwork-short-kurti",
    image: "/images/husnya/hero-2.jpg",
    imagePosition: "center 12%",
  },
  {
    id: "coral-sleeveless",
    eyebrow: "Summer Atelier",
    title: "Blush Sleeveless Set",
    subtitle: "Modern silhouettes anchored in centuries-old shadow-work motifs.",
    ctaLabel: "Shop Now",
    ctaHref: "/product/blush-coral-sleeveless-chikankari-kurti",
    image: "/images/husnya/cat-long-kurti.jpg",
    imagePosition: "center 10%",
  },
  {
    id: "heirloom-accessories",
    eyebrow: "Jewellery & Finishes",
    title: "Handcrafted Accessories",
    subtitle: "Embroidered hair adornments and traditional statement accents.",
    ctaLabel: "Shop Now",
    ctaHref: "/product/ivory-chikankari-embroidered-scrunchie",
    image: "/images/husnya/cat-accessories.jpeg",
    imagePosition: "center center",
  },
];

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: "chikankari-kurtis",
    name: "Chikankari Kurtis",
    tagline: "Timeless Lucknowi hand threadwork",
    image: "/images/husnya/hero-3.jpg",
    count: 4,
  },
  {
    slug: "kurta-sets",
    name: "Kurta & Anarkali Sets",
    tagline: "Graceful festive silhouettes",
    image: "/images/husnya/hero-1.webp",
    count: 3,
  },
  {
    slug: "short-kurtas",
    name: "Short Kurtis",
    tagline: "Contemporary hand-embroidered tops",
    image: "/images/husnya/hero-2.jpg",
    count: 2,
  },
  {
    slug: "jewellery-accessories",
    name: "Jewellery & Accessories",
    tagline: "Artisan jhumkas & embroidered pieces",
    image: "/images/husnya/cat-accessories.jpeg",
    count: 3,
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "hus-001",
    slug: "dusty-rose-lucknowi-chikankari-kurta",
    name: "Dusty Rose Lucknowi Chikankari Kurta",
    subtitle: "Pure Cotton • White Resham Handwork",
    category: "chikankari-kurtis",
    categoryLabel: "Chikankari Kurtis",
    price: 2890,
    originalPrice: 3600,
    badge: "Bestseller",
    rating: 4.9,
    reviewsCount: 68,
    images: ["/images/husnya/hero-3.jpg", "/images/husnya/cat-long-kurti.jpg"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Dusty Rose", hex: "#C88A98" },
      { name: "Ivory Cream", hex: "#F5F0E6" },
    ],
    fabric: "100% Pure Mulmul Cotton",
    embroidery: "Handcrafted Bakhiya, Phanda & Keel Kangan Chikankari",
    occasion: "Daywear, Festive Brunch, Intimate Gatherings",
    description:
      "Hand-embroidered by master karigars in Lucknow, this dusty rose kurta showcases intricate white floral Chikankari across the yoke, sleeves, and hem. Breathable mulmul cotton lends an airy drape that moves gracefully from morning tea to evening celebrations.",
    details: [
      "Authentic single-needle hand embroidery from Lucknow",
      "Three-quarter sleeves with scalloped embroidered cuffs",
      "Round notch neckline with dense jaal detailing",
      "Soft inner slip not required for comfortable opacity",
    ],
    care: ["Gentle cold hand wash separately", "Dry in shade", "Steam iron on reverse"],
    inStock: true,
    featured: true,
  },
  {
    id: "hus-002",
    slug: "royal-midnight-georgette-anarkali-set",
    name: "Royal Midnight Georgette Anarkali Set",
    subtitle: "Tiered Georgette • Gota Dupatta",
    category: "kurta-sets",
    categoryLabel: "Kurta Sets",
    price: 5490,
    originalPrice: 6800,
    badge: "New",
    rating: 5.0,
    reviewsCount: 42,
    images: ["/images/husnya/hero-1.webp", "/images/husnya/hero-3.jpg"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Midnight Blue", hex: "#1F3F6B" },
      { name: "Peacock Teal", hex: "#1D4E5F" },
    ],
    fabric: "Premium Viscose Georgette with Shantoon Lining",
    embroidery: "Delicate Sequins & Hand-Edged Gota Patti Dupatta",
    occasion: "Weddings, Sangeet, Evening Receptions",
    description:
      "Designed to swirl with effortless drama, our Royal Midnight Anarkali features fine tiered flares in fluid georgette paired with a whisper-sheer scalloped dupatta lined in antique gold gota.",
    details: [
      "Full 3-piece set: Anarkali kurta, matching churidar bottom, and dupatta",
      "Subtle hand-placed mirror and sequin scatter on the bodice",
      "Breathable cotton-shantoon inner lining",
      "Side zip closure for a tailored silhouette",
    ],
    care: ["Dry clean recommended", "Store folded in muslin bag", "Iron on low inside out"],
    inStock: true,
    featured: true,
  },
  {
    id: "hus-003",
    slug: "ivory-floral-handwork-short-kurti",
    name: "Ivory Floral Handwork Short Kurti",
    subtitle: "Cotton Linen • Crimson & Olive Embroidery",
    category: "short-kurtas",
    categoryLabel: "Short Kurtis",
    price: 1990,
    originalPrice: 2490,
    badge: "Bestseller",
    rating: 4.8,
    reviewsCount: 54,
    images: ["/images/husnya/hero-2.jpg", "/images/husnya/cat-accessories.jpeg"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Ivory", hex: "#EFECE4" },
      { name: "Sandstone", hex: "#D6C5B0" },
    ],
    fabric: "Handloom Cotton Linen Blend",
    embroidery: "Artisan Floral Resham & Zari Accent Threadwork",
    occasion: "Everyday Luxury, Workwear, Casual Outings",
    description:
      "A refined short tunic elevated with bold crimson and forest green floral embroidery framing the V-neckline, cuffs, and hemline. Pairs seamlessly with denim, linen trousers, or Chikankari palazzos.",
    details: [
      "Relaxed straight silhouette with side slits",
      "Hand-embroidered neckline, sleeve edges, and bottom border",
      "Lightweight, breathable natural cotton linen",
      "Tonal mother-of-pearl finish placket details",
    ],
    care: ["Gentle cold hand wash", "Do not bleach", "Medium iron on reverse"],
    inStock: true,
    featured: true,
  },
  {
    id: "hus-004",
    slug: "blush-coral-sleeveless-chikankari-kurti",
    name: "Blush Coral Sleeveless Chikankari Kurti",
    subtitle: "Soft Cotton • Traditional Shadow Work",
    category: "sleeveless-kurtis",
    categoryLabel: "Sleeveless Kurtis",
    price: 1790,
    originalPrice: 2200,
    badge: "Sale",
    rating: 4.7,
    reviewsCount: 39,
    images: ["/images/husnya/cat-long-kurti.jpg", "/images/husnya/hero-3.jpg"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Blush Coral", hex: "#DF9486" },
      { name: "Pearl White", hex: "#FAF8F5" },
    ],
    fabric: "Combed Pure Cotton",
    embroidery: "Handcrafted White Chikankari Motifs",
    occasion: "Summer Soirées, Resort Wear, Everyday Chic",
    description:
      "Contemporary ease meets Lucknowi heritage in this blush coral sleeveless long kurti. Scattered bootis and an ornate embroidered neckline keep the look airy, crisp, and effortlessly polished.",
    details: [
      "Sleeveless straight cut with flattering side slits",
      "Pairs gracefully with embroidered white Chikankari palazzos",
      "Breathable summer-weight cotton",
      "Pre-washed for minimal shrinkage",
    ],
    care: ["Hand wash in cold water with mild detergent", "Dry flat in shade"],
    inStock: true,
    featured: true,
  },
  {
    id: "hus-005",
    slug: "ivory-chikankari-embroidered-scrunchie",
    name: "Ivory Chikankari Embroidered Scrunchie",
    subtitle: "Artisan Hair Accessory • Floral Threadwork",
    category: "jewellery-accessories",
    categoryLabel: "Jewellery & Accessories",
    price: 490,
    originalPrice: 650,
    badge: "Limited",
    rating: 4.9,
    reviewsCount: 83,
    images: ["/images/husnya/cat-accessories.jpeg", "/images/husnya/hero-2.jpg"],
    sizes: ["Free Size"],
    colors: [
      { name: "Ivory Blossom", hex: "#F0EAE1" },
      { name: "Antique Gold", hex: "#C5A059" },
    ],
    fabric: "Hand-Embroidered Cotton Silk",
    embroidery: "Fine Floral Chikankari & Mirror Accents",
    occasion: "Everyday Styling, Festive Gifting, Bridal Trousseau",
    description:
      "Finished from our atelier's finest embroidered cotton silk remnants, this heirloom scrunchie brings a delicate touch of traditional craft to effortless buns and half-up hairstyles.",
    details: [
      "Soft snag-free elastic core",
      "Hand-embroidered floral motif pattern",
      "Presented in a signature Husnya keepsake pouch",
    ],
    care: ["Spot clean gently with mild soap", "Store away from moisture"],
    inStock: true,
    featured: true,
  },
  {
    id: "hus-006",
    slug: "silver-mirror-jhumka-earrings",
    name: "Oxidized Silver Mirror Jhumka",
    subtitle: "Handcrafted Jewellery • Pearl Drops",
    category: "jewellery-accessories",
    categoryLabel: "Jewellery & Accessories",
    price: 1290,
    originalPrice: 1650,
    badge: "New",
    rating: 4.9,
    reviewsCount: 47,
    images: ["/images/husnya/hero-3.jpg", "/images/husnya/cat-accessories.jpeg"],
    sizes: ["Free Size"],
    colors: [{ name: "Antique Silver", hex: "#A8A9AD" }],
    fabric: "Handcrafted Brass Alloy with Oxidized Silver Finish",
    embroidery: "Reflective Mirror Inlay & Fine Bead Ghungroos",
    occasion: "Festive, Weddings, Chikankari Pairing",
    description:
      "Inspired by the statement jhumkas worn with our signature Dusty Rose kurta, these lightweight antique silver earrings feature delicate reflective mirror studs and soft dangling beads.",
    details: [
      "Nickel-free and skin-friendly push-back closure",
      "Hand-assembled artisan finish",
      "Lightweight enough for all-day festive wear",
    ],
    care: ["Keep away from perfumes and sprays", "Wipe gently and store in airtight box"],
    inStock: true,
    featured: true,
  },
  {
    id: "hus-007",
    slug: "heritage-crimson-handwork-kurta-set",
    name: "Heritage Ivory & Crimson Kurta Set",
    subtitle: "2-Piece Handwork Set • Cotton Linen",
    category: "kurta-sets",
    categoryLabel: "Kurta Sets",
    price: 3490,
    originalPrice: 4200,
    badge: "Limited",
    rating: 4.8,
    reviewsCount: 29,
    images: ["/images/husnya/hero-2.jpg", "/images/husnya/hero-1.webp"],
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "Ivory Crimson", hex: "#8B2635" }],
    fabric: "Handwoven Cotton Linen",
    embroidery: "Multi-Colour Floral Hand Embroidery",
    occasion: "Festive Daywear, Cultural Events",
    description:
      "A crisp ivory handwork tunic paired with tailored dark bottoms for timeless contrast. Every floral motif along the yoke is stitched by hand for rich tactile depth.",
    details: [
      "Includes hand-embroidered kurti and matching straight bottom",
      "Artisanal crimson and emerald threadwork",
      "Relaxed tailored fit with breathable weave",
    ],
    care: ["Dry clean first wash", "Gentle cold hand wash thereafter"],
    inStock: true,
    featured: false,
  },
  {
    id: "hus-008",
    slug: "noor-chikankari-kurta-palazzo-set",
    name: "Noor Blush Chikankari Kurta & Palazzo",
    subtitle: "2-Piece Set • Scalloped Hem Bottoms",
    category: "chikankari-kurtis",
    categoryLabel: "Chikankari Kurtis",
    price: 3190,
    originalPrice: 3900,
    badge: "New",
    rating: 4.9,
    reviewsCount: 31,
    images: ["/images/husnya/cat-long-kurti.jpg", "/images/husnya/hero-1.webp"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [{ name: "Blush Coral", hex: "#DF9486" }],
    fabric: "Pure Cotton Mulmul",
    embroidery: "All-Over Shadow Work & Scalloped Hem",
    occasion: "Summer Weddings, Pooja, Day Celebrations",
    description:
      "Pair our signature coral sleeveless Chikankari kurti with ivory hand-embroidered palazzos featuring delicate scalloped hems for an effortlessly coordinated festive ensemble.",
    details: [
      "2-piece coordinated Chikankari set",
      "Elasticated back waist on palazzos with side pockets",
      "Hand-embroidered floral bootis front and back",
    ],
    care: ["Cold gentle hand wash", "Dry in shade"],
    inStock: true,
    featured: false,
  },
];

export const TESTIMONIALS = [
  {
    id: "t1",
    quote:
      "The Chikankari work is absolutely stunning — exactly like heirloom Lucknowi pieces. The fabric feels feather-light and luxurious.",
    author: "Ananya Sharma",
    city: "New Delhi",
  },
  {
    id: "t2",
    quote:
      "Ordered the Royal Midnight Anarkali for my sister's sangeet and received endless compliments. Packaging and delivery were seamless.",
    author: "Meera Nair",
    city: "Mumbai",
  },
  {
    id: "t3",
    quote:
      "Every stitch on the Ivory Floral kurti speaks of real craftsmanship. Husnya has become my go-to for refined everyday ethnic wear.",
    author: "Ritika Verma",
    city: "Bengaluru",
  },
  {
    id: "t4",
    quote:
      "The Dusty Rose kurta and oxidized mirror jhumkas looked straight out of a festive editorial. True Lucknowi elegance delivered right home.",
    author: "Kavya Kapoor",
    city: "Jaipur",
  },
  {
    id: "t5",
    quote:
      "So soft, breathable, and finely embroidered! I wore the Blush Coral sleeveless kurti all day at a summer brunch without a single crease.",
    author: "Priya Menon",
    city: "Hyderabad",
  },
  {
    id: "t6",
    quote:
      "From the handwritten gift note to the delicate floral scrunchie, every detail from Husnya feels genuinely thoughtful and royal.",
    author: "Neha Malhotra",
    city: "Chandigarh",
  },
];

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
