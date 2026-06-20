export interface Product {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  price: number;
  discountPrice?: number;
  images: string[];
  sizes?: string[];
  inventory: number;
  rating: number;
  reviewsCount: number;
  isFeatured?: boolean;
  bestSelling?: boolean;
  isFavourite?: boolean;
  customBlouseEligible?: boolean;
  promoEligible?: boolean;
}

export interface Cta {
  label?: string;
  href?: string;
}

export interface HomeCategoryCard {
  title: string;
  subtitle?: string;
  slug: string;
  image?: string;
}

export interface SiteSettings {
  announcementBar: string;
  storeName: string;
  phone: string;
  address: string;
  rating: number;
  reviewsCount: number;
  googleMapsUrl: string;
  weekdayHours: string;
  sundayHours: string;
}

export interface HomePageContent {
  hero?: {
    eyebrow?: string;
    heading?: string;
    body?: string;
    image?: string;
    primaryCta?: Cta;
    secondaryCta?: Cta;
  };
  categoryShowcase?: {
    eyebrow?: string;
    heading?: string;
    body?: string;
    categories?: HomeCategoryCard[];
  };
  featuredProducts?: {
    eyebrow?: string;
    heading?: string;
    cta?: Cta;
  };
  aariWork?: {
    eyebrow?: string;
    heading?: string;
    body?: string;
    image?: string;
    primaryCta?: Cta;
    secondaryCta?: Cta;
  };
  reviewsSection?: {
    eyebrow?: string;
    heading?: string;
    body?: string;
  };
  storeVisit?: {
    heading?: string;
    body?: string;
    mapImage?: string;
  };
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    ogImage?: string;
  };
  // Legacy flat fields are kept while old Sanity documents are migrated.
  heroTagline?: string;
  heroHeading?: string;
  heroSubtext?: string;
  heroImage?: string;
  heroPrimaryCtaText?: string;
  heroSecondaryCtaText?: string;
  embroideryTagline?: string;
  embroideryHeading?: string;
  embroideryBody?: string;
  embroideryImage?: string;
  embroideryPrimaryCtaText?: string;
  embroiderySecondaryCtaText?: string;
  storeHeading?: string;
  storeBody?: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  content: string;
  source: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  date: string;
  readTime: string;
}

export const STORE_DETAILS = {
  name: "Chittu Collections",
  rating: 4.68,
  reviewsCount: 38,
  address: "No.30, gandhinagar, narbhavi vidhyalaya school back side, Indira Nagar, Neyveli, Tamil Nadu 607308, India",
  phone: "+91 88709 79503",
  hours: {
    weekdays: "9:00 AM - 9:30 PM",
    sunday: "10:00 AM - 9:00 PM",
    status: "Open · Closes 9:30 PM"
  },
  description: "It is a women's cloth store, with all types of saree collections which is very unique and classy. All branded Kurtis are available. We customise aari work blouses. For any queries contact +91 8870979503."
};

export const MOCK_REVIEWS: Review[] = [
  {
    id: "r1",
    author: "B Shanmuga Anand",
    rating: 5,
    content: "The customer service was fantastic. The material is high quality.",
    source: "Google Reviews"
  },
  {
    id: "r2",
    author: "Thrisha R",
    rating: 5,
    content: "Wonderful collections... they are keeping only premium quality items...",
    source: "Google Reviews"
  },
  {
    id: "r3",
    author: "Aravind S",
    rating: 5,
    content: "Reasonable price for the quality.",
    source: "Google Reviews"
  },
  {
    id: "r4",
    author: "Malathi Krishnan",
    rating: 4.5,
    content: "Very satisfied with the Aari work custom blouses. Stitching and fit are excellent.",
    source: "Justdial"
  },
  {
    id: "r5",
    author: "Priya Murugan",
    rating: 5,
    content: "The Kanchipuram silk sarees here are absolutely unique. You cannot find these designs elsewhere in Neyveli.",
    source: "Google Reviews"
  }
];

export const MOCK_PRODUCTS: Product[] = [
  // SAREES
  {
    id: "saree-1",
    title: "Pure Kanchipuram Silk Saree",
    slug: "pure-kanchipuram-silk-saree",
    description: "Handwoven pure silk saree adorned with classic zari motifs and a contrast border. Perfect for weddings and grand festive celebrations.",
    category: "sarees",
    price: 8500,
    discountPrice: 7999,
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=800&auto=format&fit=crop"
    ],
    sizes: ["Free Size"],
    inventory: 5,
    rating: 4.9,
    reviewsCount: 14,
    isFeatured: true,
    bestSelling: true,
    isFavourite: true,
    customBlouseEligible: true,
    promoEligible: true
  },
  {
    id: "saree-2",
    title: "Royal Banarasi Brocade Saree",
    slug: "royal-banarasi-brocade-saree",
    description: "An elegant Banarasi saree in deep crimson red featuring exquisite floral jaal zari work. Comes with a matching unstitched blouse piece.",
    category: "sarees",
    price: 6800,
    discountPrice: 5999,
    images: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800&auto=format&fit=crop"
    ],
    sizes: ["Free Size"],
    inventory: 3,
    rating: 4.8,
    reviewsCount: 8,
    isFeatured: true,
    bestSelling: true,
    customBlouseEligible: true,
    promoEligible: true
  },
  {
    id: "saree-3",
    title: "Floral Printed Organza Saree",
    slug: "floral-printed-organza-saree",
    description: "Lightweight and pastel-toned organza saree featuring hand-painted floral motifs and delicate scallop embroidered borders.",
    category: "sarees",
    price: 3200,
    discountPrice: 2800,
    images: [
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop"
    ],
    sizes: ["Free Size"],
    inventory: 12,
    rating: 4.6,
    reviewsCount: 11,
    isFeatured: false,
    customBlouseEligible: true,
    promoEligible: true
  },
  {
    id: "saree-4",
    title: "Casual Linen Cotton Saree",
    slug: "casual-linen-cotton-saree",
    description: "Breathable linen-cotton blend saree in slate gray and ivory stripes. Chic, comfortable, and perfect for office or daytime events.",
    category: "sarees",
    price: 1900,
    images: [
      "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?q=80&w=800&auto=format&fit=crop"
    ],
    sizes: ["Free Size"],
    inventory: 8,
    rating: 4.4,
    reviewsCount: 5,
    isFeatured: false,
    customBlouseEligible: false,
    promoEligible: false
  },

  // KURTIS
  {
    id: "kurti-1",
    title: "Premium Georgette Anarkali Kurti",
    slug: "premium-georgette-anarkali-kurti",
    description: "Flared georgette Anarkali kurti in sage green, embellished with intricate thread work on the yoke. Comes with matching pants and a sheer dupatta.",
    category: "kurtis",
    price: 2499,
    discountPrice: 1999,
    images: [
      "https://images.unsplash.com/photo-1608748010899-18f300247112?q=80&w=800&auto=format&fit=crop"
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    inventory: 15,
    rating: 4.7,
    reviewsCount: 22,
    isFeatured: true,
    bestSelling: true,
    isFavourite: true,
    promoEligible: true
  },
  {
    id: "kurti-2",
    title: "Aari Work Embroidered Kurti Set",
    slug: "aari-work-embroidered-kurti-set",
    description: "Chitti Collections signature Aari work embroidered kurti. Features premium cotton-silk fabrication, heavy neck embroidery, and modern straight trousers.",
    category: "kurtis",
    price: 3500,
    discountPrice: 2999,
    images: [
      "https://images.unsplash.com/photo-1583391265517-35bbdad01209?q=80&w=800&auto=format&fit=crop"
    ],
    sizes: ["M", "L", "XL"],
    inventory: 4,
    rating: 4.9,
    reviewsCount: 19,
    isFeatured: true,
    promoEligible: true
  },
  {
    id: "kurti-3",
    title: "Straight Cut Linen Office Kurti",
    slug: "straight-cut-linen-office-kurti",
    description: "Minimalist solid pastel blue kurti in pure linen. Perfect for daily wear, lightweight, breathable, and highly durable.",
    category: "kurtis",
    price: 1200,
    images: [
      "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?q=80&w=800&auto=format&fit=crop"
    ],
    sizes: ["S", "M", "L", "XL"],
    inventory: 20,
    rating: 4.3,
    reviewsCount: 7,
    isFeatured: false,
    promoEligible: false
  },

  // KIDS WEAR
  {
    id: "kids-1",
    title: "Traditional Silk Pattu Pavadai Set",
    slug: "traditional-silk-pattu-pavadai-set",
    description: "Classic South Indian kids wear set. Comprises a pure silk skirt with heavy gold-tinted borders and a puff-sleeve top. Traditional, elegant, and soft-lined.",
    category: "kids",
    price: 2800,
    discountPrice: 2499,
    images: [
      "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?q=80&w=800&auto=format&fit=crop"
    ],
    sizes: ["1-2 Yrs", "3-4 Yrs", "5-6 Yrs", "7-8 Yrs"],
    inventory: 6,
    rating: 4.8,
    reviewsCount: 10,
    isFeatured: true,
    promoEligible: true
  },
  {
    id: "kids-2",
    title: "Pastel Layered Organza Frock",
    slug: "pastel-layered-organza-frock",
    description: "A gorgeous modern party dress for young girls. Multiple organza layers, comfortable cotton lining, and a giant elegant bow at the back.",
    category: "kids",
    price: 1800,
    images: [
      "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?q=80&w=800&auto=format&fit=crop"
    ],
    sizes: ["2-3 Yrs", "4-5 Yrs", "6-7 Yrs"],
    inventory: 11,
    rating: 4.5,
    reviewsCount: 4,
    isFeatured: false,
    promoEligible: true
  },

  // JEWELS
  {
    id: "jewel-1",
    title: "Antique Matte Temple Necklace Set",
    slug: "antique-matte-temple-necklace-set",
    description: "A stunning traditional choker featuring Laxmi motifs, encrusted with ruby-red stones and hanging freshwater pearls. Includes matching earrings.",
    category: "jewels",
    price: 1800,
    discountPrice: 1550,
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop"
    ],
    sizes: ["Adjustable"],
    inventory: 7,
    rating: 4.8,
    reviewsCount: 15,
    isFeatured: true,
    promoEligible: true
  },
  {
    id: "jewel-2",
    title: "Kundan Meenakari Jhumka Earrings",
    slug: "kundan-meenakari-jhumka-earrings",
    description: "Exquisite handmade brass jhumkas with micro Kundan embellishments, colorful Meenakari enamel, and light green bead drops.",
    category: "jewels",
    price: 950,
    images: [
      "https://images.unsplash.com/photo-1630019852942-f89202989a59?q=80&w=800&auto=format&fit=crop"
    ],
    sizes: ["Standard"],
    inventory: 10,
    rating: 4.7,
    reviewsCount: 12,
    isFeatured: false,
    promoEligible: true
  }
];

export const MOCK_BLOGS: BlogPost[] = [
  {
    id: "blog-1",
    title: "Preserving the Heritage: How to Care for Your Silk Sarees",
    slug: "preserving-heritage-how-to-care-silk-sarees",
    excerpt: "Silk sarees are heirloom items. Learn the proper ways to fold, wash, and store your precious silk garments to keep them shining for generations.",
    content: `<p>A pure silk saree, especially Kanchipuram and Banarasi, is not just a piece of clothing; it's a piece of art and a store of family memories. However, silk is a delicate natural fiber that requires special attention. Improper storage or washing can ruin the zari threads and damage the fabric.</p>
    <h3>1. Storing Your Silk Sarees</h3>
    <p>Always store your silk sarees wrapped in dry cotton or muslin cloths. Avoid plastic covers as they tend to trap moisture and can turn the zari dark. Fold them carefully, and make sure to change the folding patterns every 3 to 4 months to prevent creasing and tearing along the lines.</p>
    <h3>2. Ironing and Cleaning</h3>
    <p>It is strongly recommended to dry clean silk sarees. If you must iron them at home, use low heat and always place a clean cotton cloth over the saree before pressing. Never spray water on silk before ironing, as it can create permanent water stains.</p>
    <h3>3. Protecting from Insects</h3>
    <p>Instead of naphthalene balls which carry strong chemical odors that cling to silk, use dry neem leaves or silica gel sachets in your wardrobe to absorb excess humidity and deter pests naturally.</p>`,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop",
    category: "Saree Care",
    date: "June 12, 2026",
    readTime: "4 mins read"
  },
  {
    id: "blog-2",
    title: "The Art of Customization: Defining the Perfect Aari Blouse",
    slug: "art-customization-defining-perfect-aari-blouse",
    excerpt: "Aari embroidery elevates a simple blouse into a wedding masterpiece. Read our guide on necklines, designs, and beads configuration for custom orders.",
    content: `<p>Aari embroidery has been a hallmark of royal Indian attire for centuries. Done with a specialized hooked needle, it creates fine chain stitchings and allows for beads, stones, and golden threads (zardosi) to be locked elegantly into bridal blouses.</p>
    <h3>Choosing the Right Design</h3>
    <p>When selecting your customized Aari blouse layout, consider the back neckline. Classic U-necks, boat necks, or trendy leaf necks provide beautiful canvases for embroidery. For heavily detailed sarees, a simple border Aari work on the neckline and sleeve endpoints is best. For plain sarees, go for full-sleeve bridal heavy embroidery.</p>
    <h3>Sleeve Length Trends</h3>
    <p>Elbow-length sleeves (around 9-10 inches) are currently highly popular. They give ample space to draw elaborate peacock, floral, or check motifs, which look extremely elegant when paired with Kanchipuram borders.</p>`,
    image: "https://images.unsplash.com/photo-1583391265517-35bbdad01209?q=80&w=800&auto=format&fit=crop",
    category: "Custom Embroidery",
    date: "May 28, 2026",
    readTime: "5 mins read"
  },
  {
    id: "blog-3",
    title: "Styling Jewelry with Traditional Indian Wear: A Complete Guide",
    slug: "styling-jewelry-traditional-indian-wear-guide",
    excerpt: "Match temple chokers, Kundan earrings, and antique beads with your sarees and kurtis. Discover the balancing act of neckline matching.",
    content: `<p>Pairing jewelry with sarees is an art of proportions. The goal is to complement the garment, not compete with it. If your saree border has matte gold zari, antique temple jewelry with a matte finish will harmonize beautifully.</p>
    <h3>Neckline Matching</h3>
    <p>For high-neck kurtis or heavy embroidered collars, skip the necklace and wear giant, ornate Kundan Jhumkas instead. If you have a deep V-neck or round neck, an antique temple choker sits elegantly on the collarbone, highlighting the neck outline.</p>`,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop",
    category: "Styling Guides",
    date: "April 18, 2026",
    readTime: "3 mins read"
  }
];

export interface PromoCode {
  code: string;
  type: 'percent' | 'flat';
  value: number;
  minOrder: number;
}

export const MOCK_PROMO_CODES: PromoCode[] = [
  { code: "CHITTU10", type: "percent", value: 10, minOrder: 1500 },
  { code: "FESTIVE500", type: "flat", value: 500, minOrder: 5000 },
  { code: "WELCOME100", type: "flat", value: 100, minOrder: 999 }
];

export const MOCK_SITE_SETTINGS: SiteSettings = {
  announcementBar: "✨ USE CODE CHITTU10 FOR 10% OFF | CASH ON DELIVERY ONLY | CUSTOM AARI WORK BLOUSES",
  storeName: "Chittu Collections",
  phone: "+91 88709 79503",
  address: "No.30, gandhinagar, narbhavi vidhyalaya school back side, Indira Nagar, Neyveli, Tamil Nadu 607308, India",
  rating: 4.68,
  reviewsCount: 38,
  googleMapsUrl: "https://maps.google.com/?q=Chittu+Collections+Neyveli",
  weekdayHours: "9:00 AM – 9:30 PM",
  sundayHours: "10:00 AM – 9:00 PM",
};

export const MOCK_HOME_PAGE: HomePageContent = {
  hero: {
    eyebrow: "Unique & Classy Boutique",
    heading: "Chittu\nCollections",
    body: "Discover premium handwoven sarees, designer Kurtis, traditional South Indian kids pavadai wear, and matching temple jewelry crafted with absolute excellence.",
    primaryCta: { label: "Explore Catalog", href: "/catalog" },
    secondaryCta: { label: "Contact Shop", href: "phone" },
  },
  categoryShowcase: {
    eyebrow: "Curated Wardrobe",
    heading: "Shop By Category",
    body: "Explore our boutique specialties ranging from high-quality silks to tailored custom blouses and antique ornaments.",
    categories: [
      {
        title: "Sarees",
        subtitle: "Unique & Classy Silks",
        slug: "sarees",
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=600&auto=format&fit=crop",
      },
      {
        title: "Kurtis",
        subtitle: "Premium Branded Cotton & Silk",
        slug: "kurtis",
        image: "https://images.unsplash.com/photo-1608748010899-18f300247112?q=80&w=600&auto=format&fit=crop",
      },
      {
        title: "Kids Wear",
        subtitle: "Traditional South Indian Pattu Pavadai",
        slug: "kids",
        image: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?q=80&w=600&auto=format&fit=crop",
      },
      {
        title: "Jewelry Set",
        subtitle: "Antique Matte & Kundan Sets",
        slug: "jewels",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600&auto=format&fit=crop",
      },
    ],
  },
  featuredProducts: {
    eyebrow: "New Arrivals",
    heading: "Featured Collections",
    cta: { label: "View All Products", href: "/catalog" },
  },
  aariWork: {
    eyebrow: "Signature Tailoring",
    heading: "Exquisite Customized\nAari Work Blouses",
    body: "We translate your stories into fabric. Chittu Collections specializes in designing heavily handwoven Aari bridal blouses. Choose from traditional peacock motifs, floral vines, or custom heavy sleeve embroidery patterns with pearls and zardosi beads.",
    image: "https://images.unsplash.com/photo-1583391265517-35bbdad01209?q=80&w=800&auto=format&fit=crop",
    primaryCta: { label: "Customize With Saree", href: "/catalog?category=sarees" },
    secondaryCta: { label: "Enquire Design Details", href: "phone" },
  },
  reviewsSection: {
    eyebrow: "Social Proof",
    heading: "Loved By Our Patrons",
  },
  storeVisit: {
    heading: "Visit Our Neyveli Boutique",
    body: "Come touch the premium fibers and explore the unique handloom patterns in person. Our collections are handpicked and only premium-quality products are stored.",
    mapImage: "https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=800&auto=format&fit=crop",
  },
};
