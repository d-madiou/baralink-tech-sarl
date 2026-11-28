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

/** The five BaraLink Technologies offers (order = display order). */
export const serviceSlugs = [
  "ai-automation",
  "software-development",
  "business-digitalisation",
  "data-business-intelligence",
  "hosting-maintenance",
] as const;
export type ServiceSlug = (typeof serviceSlugs)[number];

/** Short codes shown on the offer thumbnails in the Services menu (same in FR/EN). */
export const serviceCodes: Record<ServiceSlug, string> = {
  "ai-automation": "AI",
  "software-development": "DEV",
  "business-digitalisation": "ERP",
  "data-business-intelligence": "DATA",
  "hosting-maintenance": "HOST",
};

export const serviceImages: Record<ServiceSlug, string> = {
  "ai-automation": "/images/service-ai.webp",
  "software-development": "/images/service-web.webp",
  // TODO(image): a dedicated ERP / business-tools visual would fit better
  "business-digitalisation": "/images/service-design-consulting.webp",
  "data-business-intelligence": "/images/service-data.webp",
  "hosting-maintenance": "/images/service-cloud.webp",
};

/**
 * "What we put in place" items on each offer page: icon file (public/icons)
 * + label key under `capabilities` in the message files.
 */
export const serviceCapabilities = {
  "ai-automation": [
    { key: "whatsappAssistant", icon: "ai" },
    { key: "ordersAppointments", icon: "ecommerce" },
    { key: "reminders", icon: "email" },
    { key: "taskAutomation", icon: "automation" },
  ],
  "software-development": [
    { key: "websites", icon: "web" },
    { key: "webApps", icon: "build" },
    { key: "mobileApps", icon: "mobile" },
    { key: "mobileMoney", icon: "ecommerce" },
  ],
  "business-digitalisation": [
    { key: "erp", icon: "dashboard" },
    { key: "invoicingStock", icon: "database" },
    { key: "training", icon: "discover" },
    { key: "itSupport", icon: "support" },
  ],
  "data-business-intelligence": [
    { key: "mobileCollection", icon: "mobile" },
    { key: "database", icon: "database" },
    { key: "dashboards", icon: "data" },
    { key: "autoReports", icon: "automation" },
  ],
  "hosting-maintenance": [
    { key: "hosting", icon: "cloud" },
    { key: "backups", icon: "security" },
    { key: "workspace", icon: "email" },
    { key: "support24", icon: "support-tools" },
  ],
} as const satisfies Record<
  ServiceSlug,
  readonly { key: string; icon: string }[]
>;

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
