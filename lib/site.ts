/**
 * Central site configuration. Facts the company has not confirmed yet are
 * marked TODO and must be replaced before launch.
 */
export const siteConfig = {
  name: "BaraLink Technologies SARL",
  shortName: "BaraLink Tech",
  // TODO: confirm the production domain
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.baralink.tech",
  contact: {
    // TODO: replace with the real contact details
    email: "contact@example.com",
    phone: "+224 000 00 00 00",
    phoneHref: "+224000000000",
    address: {
      street: "Adresse à confirmer", // TODO
      city: "Conakry",
      country: "Guinée",
      countryCode: "GN",
    },
  },
  // TODO: add the real social profile URLs (leave empty until then)
  social: {
    linkedin: "",
    x: "",
    facebook: "",
    instagram: "",
  },
} as const;

export const serviceSlugs = [
  "web-development",
  "mobile-apps",
  "ai-integration",
  "data-analytics",
  "cloud-devops",
  "design-consulting",
] as const;
export type ServiceSlug = (typeof serviceSlugs)[number];

export const serviceImages: Record<ServiceSlug, string> = {
  "web-development": "/images/service-web.webp",
  "mobile-apps": "/images/service-mobile.webp",
  "ai-integration": "/images/service-ai.webp",
  "data-analytics": "/images/service-data.webp",
  "cloud-devops": "/images/service-cloud.webp",
  "design-consulting": "/images/service-design-consulting.webp",
};

/** Capability icons shown on each service page (file names in public/icons). */
export const serviceCapabilities = {
  "web-development": ["ecommerce", "performance", "security", "support-tools"],
  "mobile-apps": ["api", "performance", "security", "support-tools"],
  "ai-integration": ["automation", "api", "database", "security"],
  "data-analytics": ["dashboard", "database", "automation", "performance"],
  "cloud-devops": ["devops", "security", "performance", "support-tools"],
  "design-consulting": ["consulting", "discover", "design", "speed"],
} as const satisfies Record<ServiceSlug, readonly string[]>;

export const audienceSlugs = [
  "enterprises",
  "agencies",
  "smes",
  "individuals",
] as const;
export type AudienceSlug = (typeof audienceSlugs)[number];

export const audienceImages: Record<AudienceSlug, string> = {
  enterprises: "/images/audience-enterprises.webp",
  agencies: "/images/audience-agencies.webp",
  smes: "/images/audience-smes.webp",
  individuals: "/images/audience-individuals.webp",
};

export const legalSlugs = ["legal-notice", "privacy", "cookies"] as const;
export type LegalSlug = (typeof legalSlugs)[number];

/** Static, locale-independent paths used by navigation, sitemap and SEO. */
export const staticPaths = [
  "/",
  "/services",
  ...serviceSlugs.map((s) => `/services/${s}`),
  ...audienceSlugs.map((s) => `/solutions/${s}`),
  "/products",
  "/work",
  "/about",
  "/careers",
  "/insights",
  "/contact",
  ...legalSlugs.map((s) => `/legal/${s}`),
] as const;
