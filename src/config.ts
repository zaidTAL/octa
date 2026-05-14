// ─── Site ────────────────────────────────────────────────────────────────────

export interface SiteConfig {
  title: string;
  description: string;
  language: string;
}

export const siteConfig: SiteConfig = {
  title: "Shibumi | Premium Fit T-Shirts for Every Body",
  description: "Discover the art of comfortable elegance. Our signature rectangular cut t-shirts are designed for men with larger builds, providing the perfect fit around the belly without compromising on style.",
  language: "en",
};

// ─── Navigation ──────────────────────────────────────────────────────────────

export interface MenuLink {
  label: string;
  href: string;
}

export interface SocialLink {
  icon: string;
  label: string;
  href: string;
}

export interface NavigationConfig {
  brandName: string;
  menuLinks: MenuLink[];
  socialLinks: SocialLink[];
  searchPlaceholder: string;
  cartEmptyText: string;
  cartCheckoutText: string;
  continueShoppingText: string;
  menuBackgroundImage: string;
}

export const navigationConfig: NavigationConfig = {
  brandName: "SHIBUMI",
  menuLinks: [
    { label: "Collection", href: "#products" },
    { label: "Our Story", href: "#about" },
    { label: "Journal", href: "#blog" },
    { label: "Contact", href: "#contact" },
  ],
  socialLinks: [
    { icon: "Instagram", label: "Instagram", href: "https://instagram.com" },
    { icon: "Facebook", label: "Facebook", href: "https://facebook.com" },
    { icon: "Twitter", label: "Twitter", href: "https://twitter.com" },
  ],
  searchPlaceholder: "Search products...",
  cartEmptyText: "Your cart is empty",
  cartCheckoutText: "Checkout",
  continueShoppingText: "Continue Shopping",
  menuBackgroundImage: "/images/menu-bg.jpg",
};

// ─── Hero ────────────────────────────────────────────────────────────────────

export interface HeroConfig {
  tagline: string;
  title: string;
  ctaPrimaryText: string;
  ctaPrimaryTarget: string;
  ctaSecondaryText: string;
  ctaSecondaryTarget: string;
  backgroundImage: string;
}

export const heroConfig: HeroConfig = {
  tagline: "THE PERFECT FIT FOR EVERY BODY",
  title: "Confidence\nIn Comfort",
  ctaPrimaryText: "Shop Collection",
  ctaPrimaryTarget: "#products",
  ctaSecondaryText: "Our Story",
  ctaSecondaryTarget: "#about",
  backgroundImage: "/images/hero-model.jpg",
};

// ─── SubHero ─────────────────────────────────────────────────────────────────

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface SubHeroConfig {
  tag: string;
  heading: string;
  bodyParagraphs: string[];
  linkText: string;
  linkTarget: string;
  image1: string;
  image2: string;
  stats: Stat[];
}

export const subHeroConfig: SubHeroConfig = {
  tag: "OUR SIGNATURE CUT",
  heading: "The Rectangular Difference",
  bodyParagraphs: [
    "Every Shibumi t-shirt features our exclusive rectangular side panel construction — a design innovation that provides extra room around the midsection without creating a baggy, unflattering silhouette.",
    "Whether you have a slightly larger belly or a broader build, our shirts drape elegantly to complement your shape. No more tight fits around the waist or uncomfortable pulling. Just pure, confident comfort."
  ],
  linkText: "Discover The Craft",
  linkTarget: "#about",
  image1: "/images/model-3.jpg",
  image2: "/images/rectangular-cut.jpg",
  stats: [
    { value: 100, suffix: "%", label: "Premium Cotton" },
    { value: 4, suffix: "XL", label: "Sizes Available" },
    { value: 2, suffix: "K+", label: "Happy Customers" },
  ],
};

// ─── Video Section ───────────────────────────────────────────────────────────

export interface VideoSectionConfig {
  tag: string;
  heading: string;
  bodyParagraphs: string[];
  ctaText: string;
  ctaTarget: string;
  backgroundImage: string;
}

export const videoSectionConfig: VideoSectionConfig = {
  tag: "DESIGNED FOR YOU",
  heading: "Style Has No Size",
  bodyParagraphs: [
    "We believe every man deserves to look and feel his best. That's why we created a collection that celebrates all body types — from M to 4XL — with the same attention to detail and premium quality.",
    "Our rectangular cut isn't just about fit; it's about freedom. Freedom to move, to breathe, and to wear your confidence on the outside."
  ],
  ctaText: "Explore Collection",
  ctaTarget: "#products",
  backgroundImage: "/images/model-1.jpg",
};

// ─── Products ────────────────────────────────────────────────────────────────

export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
}

export interface ProductsConfig {
  tag: string;
  heading: string;
  description: string;
  viewAllText: string;
  addToCartText: string;
  addedToCartText: string;
  categories: string[];
  products: Product[];
}

export const productsConfig: ProductsConfig = {
  tag: "OUR COLLECTION",
  heading: "Round Neck & Polo",
  description: "Premium t-shirts designed for the modern man. Each piece features our signature rectangular cut for a comfortable, flattering fit around the midsection. Available in sizes M through 4XL.",
  viewAllText: "View All Products",
  addToCartText: "Add to Cart",
  addedToCartText: "Added!",
  categories: ["All", "Round Neck", "Polo"],
  products: [
    { 
      id: 1, 
      name: "Round Neck - Charcoal", 
      price: 7500, 
      category: "Round Neck", 
      image: "/images/shirt.png" 
    },
    { 
      id: 2, 
      name: "Round Neck - Navy Blue", 
      price: 7000, 
      category: "Round Neck", 
      image: "/images/model-2.jpg" 
    },
    { 
      id: 3, 
      name: "Round Neck - Classic Black", 
      price: 8000, 
      category: "Round Neck", 
      image: "/images/model-1.jpg" 
    },
    { 
      id: 4, 
      name: "Round Neck - Stone Grey", 
      price: 6500, 
      category: "Round Neck", 
      image: "/images/model-3.jpg" 
    },
    { 
      id: 5, 
      name: "Polo Shirt - Navy", 
      price: 9500, 
      category: "Polo", 
      image: "/images/polo-shirt.jpg" 
    },
    { 
      id: 6, 
      name: "Polo Shirt - Classic Black", 
      price: 11000, 
      category: "Polo", 
      image: "/images/polo-black.jpg" 
    },
    { 
      id: 7, 
      name: "Polo Shirt - Charcoal", 
      price: 8500, 
      category: "Polo", 
      image: "/images/detail-2.jpg" 
    },
    { 
      id: 8, 
      name: "Polo Shirt - Premium White", 
      price: 7000, 
      category: "Polo", 
      image: "/images/detail-1.jpg" 
    },
  ],
};

// ─── Features ────────────────────────────────────────────────────────────────

export interface Feature {
  icon: "Truck" | "ShieldCheck" | "Leaf" | "Heart";
  title: string;
  description: string;
}

export interface FeaturesConfig {
  features: Feature[];
}

export const featuresConfig: FeaturesConfig = {
  features: [
    {
      icon: "Truck",
      title: "Free Delivery",
      description: "Complimentary delivery across Pakistan on orders over PKR 5000",
    },
    {
      icon: "ShieldCheck",
      title: "Perfect Fit Guarantee",
      description: "Easy exchanges if the size isn't right — no questions asked",
    },
    {
      icon: "Leaf",
      title: "Premium Cotton",
      description: "100% pure cotton that breathes and feels soft against your skin",
    },
    {
      icon: "Heart",
      title: "Sizes M to 4XL",
      description: "Every body is welcome — find your perfect fit with us",
    },
  ],
};

// ─── Blog ────────────────────────────────────────────────────────────────────

export interface BlogPost {
  id: number;
  title: string;
  date: string;
  image: string;
  excerpt: string;
}

export interface BlogConfig {
  tag: string;
  heading: string;
  viewAllText: string;
  readMoreText: string;
  posts: BlogPost[];
}

export const blogConfig: BlogConfig = {
  tag: "JOURNAL",
  heading: "Stories & Insights",
  viewAllText: "View All Articles",
  readMoreText: "Read More",
  posts: [
    {
      id: 1,
      title: "The Science of the Rectangular Cut",
      date: "February 18, 2026",
      image: "/images/tech-cut.jpg",
      excerpt: "Discover how our signature rectangular panel construction creates the perfect fit for men with larger builds — more room where you need it, without the bulk.",
    },
    {
      id: 2,
      title: "Styling Tips for Larger Builds",
      date: "February 10, 2026",
      image: "/images/hero-model.jpg",
      excerpt: "Expert advice on how to dress confidently and comfortably when you have a broader body or larger belly. Look your best, feel your best.",
    },
    {
      id: 3,
      title: "Round Neck vs Polo: Which is Right for You?",
      date: "January 28, 2026",
      image: "/images/polo-shirt.jpg",
      excerpt: "A guide to choosing between casual round necks and smart polo shirts — both featuring our signature rectangular cut for ultimate comfort.",
    },
  ],
};

// ─── FAQ ─────────────────────────────────────────────────────────────────────

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

export interface FaqConfig {
  tag: string;
  heading: string;
  ctaText: string;
  ctaTarget: string;
  faqs: FaqItem[];
}

export const faqConfig: FaqConfig = {
  tag: "SUPPORT",
  heading: "Common Questions",
  ctaText: "Still have questions? Contact us",
  ctaTarget: "#contact",
  faqs: [
    {
      id: 1,
      question: "What makes your t-shirts different from regular sizes?",
      answer: "Our signature rectangular cut features specially designed side panels that provide extra room around the midsection. This means no tightness around the belly, no uncomfortable pulling, and a flattering drape that works with your body, not against it.",
    },
    {
      id: 2,
      question: "What sizes do you offer?",
      answer: "We offer sizes from M to 4XL. Each size is designed with our rectangular cut to ensure a comfortable fit for men with larger builds or bellies. Check our size guide to find your perfect fit.",
    },
    {
      id: 3,
      question: "How do I care for my Shibumi t-shirt?",
      answer: "Machine wash in cold water with similar colors. Tumble dry on low or hang to dry for best results. Our premium cotton becomes softer with each wash while maintaining its shape.",
    },
    {
      id: 4,
      question: "What is your exchange policy?",
      answer: "We offer a 14-day exchange policy. If the size doesn't fit perfectly, simply exchange it for another size — no questions asked. We want you to feel completely comfortable.",
    },
    {
      id: 5,
      question: "Do you deliver across Pakistan?",
      answer: "Yes, we deliver nationwide. Orders over PKR 5000 qualify for free delivery. Cash on delivery is available in major cities.",
    },
  ],
};

// ─── About ───────────────────────────────────────────────────────────────────

export interface AboutSection {
  tag: string;
  heading: string;
  paragraphs: string[];
  quote: string;
  attribution: string;
  image: string;
  backgroundColor: string;
  textColor: string;
}

export interface AboutConfig {
  sections: AboutSection[];
}

export const aboutConfig: AboutConfig = {
  sections: [
    {
      tag: "OUR STORY",
      heading: "Designed for Real Men",
      paragraphs: [
        "Shibumi was born from a simple observation: most t-shirts are designed for slim bodies, leaving men with larger builds struggling to find something that fits well around the belly without looking oversized everywhere else.",
        "We set out to change that. After months of research and countless prototypes, we developed our signature rectangular cut — a design that provides the perfect balance of comfort and style for men of all sizes."
      ],
      quote: "",
      attribution: "",
      image: "/images/model-1.jpg",
      backgroundColor: "#2d2d2d",
      textColor: "#ffffff",
    },
    {
      tag: "THE RECTANGULAR CUT",
      heading: "Our Signature Innovation",
      paragraphs: [],
      quote: "The best design is invisible — it simply works. Our rectangular cut is that invisible innovation that makes every man look and feel his best.",
      attribution: "— The Shibumi Team",
      image: "/images/tech-cut.jpg",
      backgroundColor: "#8b6d4b",
      textColor: "#ffffff",
    },
  ],
};

// ─── Contact ─────────────────────────────────────────────────────────────────

export interface FormFields {
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
}

export interface ContactConfig {
  heading: string;
  description: string;
  locationLabel: string;
  location: string;
  emailLabel: string;
  email: string;
  phoneLabel: string;
  phone: string;
  formFields: FormFields;
  submitText: string;
  submittingText: string;
  submittedText: string;
  successMessage: string;
  backgroundImage: string;
}

export const contactConfig: ContactConfig = {
  heading: "Get in Touch",
  description: "Have questions about sizing, our rectangular cut, or need help finding your perfect fit? We're here to help.",
  locationLabel: "Visit Us",
  location: "Lahore, Pakistan",
  emailLabel: "Email",
  email: "hello@shibumi.pk",
  phoneLabel: "Phone",
  phone: "+92 300 1234567",
  formFields: {
    nameLabel: "Name",
    namePlaceholder: "Your name",
    emailLabel: "Email",
    emailPlaceholder: "your@email.com",
    messageLabel: "Message",
    messagePlaceholder: "How can we help?",
  },
  submitText: "Send Message",
  submittingText: "Sending...",
  submittedText: "Sent!",
  successMessage: "Thank you for reaching out. We'll get back to you within 24 hours.",
  backgroundImage: "/images/contact-bg.jpg",
};

// ─── Footer ──────────────────────────────────────────────────────────────────

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterLinkGroup {
  title: string;
  links: FooterLink[];
}

export interface FooterSocialLink {
  icon: string;
  label: string;
  href: string;
}

export interface FooterConfig {
  brandName: string;
  brandDescription: string;
  newsletterHeading: string;
  newsletterDescription: string;
  newsletterPlaceholder: string;
  newsletterButtonText: string;
  newsletterSuccessText: string;
  linkGroups: FooterLinkGroup[];
  legalLinks: FooterLink[];
  copyrightText: string;
  socialLinks: FooterSocialLink[];
}

export const footerConfig: FooterConfig = {
  brandName: "SHIBUMI",
  brandDescription: "Premium t-shirts with our signature rectangular cut — designed for the perfect fit, for every body.",
  newsletterHeading: "Stay Updated",
  newsletterDescription: "Subscribe for new arrivals, styling tips, and exclusive offers.",
  newsletterPlaceholder: "Enter your email",
  newsletterButtonText: "Subscribe",
  newsletterSuccessText: "Thank you for subscribing!",
  linkGroups: [
    {
      title: "Shop",
      links: [
        { label: "Round Neck", href: "#products" },
        { label: "Polo Shirts", href: "#products" },
        { label: "Size Guide", href: "#" },
        { label: "Gift Cards", href: "#" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "Our Story", href: "#about" },
        { label: "The Rectangular Cut", href: "#about" },
        { label: "Journal", href: "#blog" },
        { label: "Careers", href: "#" },
      ],
    },
    {
      title: "Support",
      links: [
        { label: "Contact Us", href: "#contact" },
        { label: "FAQ", href: "#faq" },
        { label: "Shipping", href: "#" },
        { label: "Returns", href: "#" },
      ],
    },
  ],
  legalLinks: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
  copyrightText: "© 2026 Shibumi Pakistan. All rights reserved.",
  socialLinks: [
    { icon: "Instagram", label: "Instagram", href: "https://instagram.com" },
    { icon: "Facebook", label: "Facebook", href: "https://facebook.com" },
    { icon: "Twitter", label: "Twitter", href: "https://twitter.com" },
  ],
};
