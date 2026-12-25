// Designed MATIG pics hosted on Cloudinary (cloud: llal1jyw).
// Dynamic folders in Cloudinary: Matig/logo, Matig/team, Matig/testimonials, Matig/use-cases, Matig/services, Matig/packages and Matig/blog; public IDs are bare
// (the folder is not part of the delivery public ID).
export const cloudinaryAssets = {
  logo: "https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_400/v1798199450/matig-logo.png",
  mark: "https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_200/v1798199467/matig-mark.png",
  og: "https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/v1798199477/matig-og.jpg",
  team: "https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1400/v1798199495/matig-team.webp",
  komalBilal: "https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_800/v1798199495/komal-bilal.webp",
  hafizTajwerKamran: "https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_800/v1798199496/hafiz-tajwer-kamran.webp",
  muhammadSaqibSajjad: "https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_800/v1798199496/muhammad-saqib-sajjad.webp",
  raoShahzaib: "https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_800/v1798199497/rao-shahzaib.webp",
  muhammadMehboob: "https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_800/v1798199498/muhammad-mehboob.webp",
  // Created placeholder until a real testimonial client image is supplied.
  // Cloudinary folder Matig/testimonials, public ID testimonial-client-placeholder.
  testimonialClientPlaceholder: "https://res.cloudinary.com/llal1jyw/image/upload/v1798204625/testimonial-client-placeholder.svg",
  // Use-case graphic design assets in Cloudinary folder Matig/use-cases.
  // PNG delivery is used because SVG delivery is restricted (404) on this cloud.
  useCaseSupportDashboard: "https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/Matig/use-cases/use-case-support-dashboard.png",
  useCaseReturnsFlow: "https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/Matig/use-cases/use-case-returns-flow.png",
  useCaseLeadGrowth: "https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/Matig/use-cases/use-case-lead-growth.png",
  useCaseAutomation: "https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/Matig/use-cases/use-case-automation.png",
  // Service graphic design assets in Cloudinary folder Matig/services.
  // Dynamic folder: public IDs are bare. PNG delivery is used because SVG
  // delivery is restricted (404) on this cloud.
  serviceZendeskSupport: "https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/service-zendesk-support.png",
  serviceReturnsRefunds: "https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/service-returns-refunds.png",
  serviceOrderTracking: "https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/service-order-tracking.png",
  serviceShopifySupport: "https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/service-shopify-support.png",
  serviceLeadGeneration: "https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/service-lead-generation.png",
  serviceDevelopmentAutomation: "https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/service-development-automation.png",
  // Package graphic design assets in Cloudinary folder Matig/packages.
  // Dynamic folder: public IDs are bare. PNG delivery is used because SVG
  // delivery is restricted (404) on this cloud; admin-uploaded images win.
  packageCxStarter: "https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/package-cx-starter.png",
  packageSupportGrowth: "https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/package-support-growth.png",
  packageDedicatedTeam: "https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/package-dedicated-team.png",
  // Blog graphic design assets in Cloudinary folder Matig/blog (MATIG logo
  // embedded in each graphic). Dynamic folder: public IDs are bare. PNG
  // delivery is used because SVG delivery is restricted (404) on this
  // cloud; local SVGs remain source/fallback. Admin cover images win.
  blogWismoTracking: "https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/blog-wismo-tracking.png",
  blogReturnsTrust: "https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/blog-returns-trust.png",
  blogVerifiedProspectList: "https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/blog-verified-prospect-list.png",
} as const;

export const blogGraphicFor = (slug = "", category = "", title = ""): string => {
  const key = `${slug} ${category} ${title}`.toLowerCase();
  if (key.includes("return") || key.includes("refund")) return cloudinaryAssets.blogReturnsTrust;
  if (key.includes("lead") || key.includes("prospect") || key.includes("grow")) return cloudinaryAssets.blogVerifiedProspectList;
  return cloudinaryAssets.blogWismoTracking;
};

export const serviceGraphicFor = (slug = "", title = ""): string => {
  const key = `${slug} ${title}`.toLowerCase();
  if (key.includes("return") || key.includes("refund")) return cloudinaryAssets.serviceReturnsRefunds;
  if (key.includes("tracking") || key.includes("17track")) return cloudinaryAssets.serviceOrderTracking;
  if (key.includes("shopify")) return cloudinaryAssets.serviceShopifySupport;
  if (key.includes("lead") || key.includes("prospect")) return cloudinaryAssets.serviceLeadGeneration;
  if (key.includes("development") || key.includes("automation") || key.includes("build")) return cloudinaryAssets.serviceDevelopmentAutomation;
  return cloudinaryAssets.serviceZendeskSupport;
};

export const packageGraphicFor = (slug = "", title = ""): string => {
  const key = `${slug} ${title}`.toLowerCase();
  if (key.includes("growth") || key.includes("lead")) return cloudinaryAssets.packageSupportGrowth;
  if (key.includes("dedicated") || key.includes("team")) return cloudinaryAssets.packageDedicatedTeam;
  return cloudinaryAssets.packageCxStarter;
};

export const useCaseGraphicFor = (category = "", service = "", slug = ""): string => {
  const key = `${category} ${service} ${slug}`.toLowerCase();
  if (key.includes("return") || key.includes("refund")) return cloudinaryAssets.useCaseReturnsFlow;
  if (key.includes("grow") || key.includes("lead") || key.includes("prospect")) return cloudinaryAssets.useCaseLeadGrowth;
  if (key.includes("build") || key.includes("automation") || key.includes("development")) return cloudinaryAssets.useCaseAutomation;
  return cloudinaryAssets.useCaseSupportDashboard;
};

// Legacy local designed-pic paths (still present in older Supabase rows) map to
// their Cloudinary equivalents so the live site serves Cloudinary even before
// the schema backfill is re-run in Supabase.
const legacyAssetMap: Record<string, string> = {
  "/images/matig-logo.svg": cloudinaryAssets.logo,
  "/images/matig-logo.png": cloudinaryAssets.logo,
  "/images/matig-mark.png": cloudinaryAssets.mark,
  "/images/matig-og.jpg": cloudinaryAssets.og,
  "/images/matig-team.svg": cloudinaryAssets.team,
  "/images/matig-team.webp": cloudinaryAssets.team,
  "/images/matig-team.jpg": cloudinaryAssets.team,
  "/images/komal-bilal.svg": cloudinaryAssets.komalBilal,
  "/images/komal-bilal.webp": cloudinaryAssets.komalBilal,
  "/images/hafiz-tajwer-kamran.svg": cloudinaryAssets.hafizTajwerKamran,
  "/images/hafiz-tajwer-kamran.webp": cloudinaryAssets.hafizTajwerKamran,
  "/images/muhammad-saqib-sajjad.svg": cloudinaryAssets.muhammadSaqibSajjad,
  "/images/muhammad-saqib-sajjad.webp": cloudinaryAssets.muhammadSaqibSajjad,
  "/images/rao-shahzaib.svg": cloudinaryAssets.raoShahzaib,
  "/images/rao-shahzaib.webp": cloudinaryAssets.raoShahzaib,
  "/images/muhammad-mehboob.svg": cloudinaryAssets.muhammadMehboob,
  "/images/muhammad-mehboob.webp": cloudinaryAssets.muhammadMehboob,
  "/images/testimonial-client-placeholder.svg": cloudinaryAssets.testimonialClientPlaceholder,
  "/images/use-case-support-dashboard.svg": cloudinaryAssets.useCaseSupportDashboard,
  "/images/use-case-returns-flow.svg": cloudinaryAssets.useCaseReturnsFlow,
  "/images/use-case-lead-growth.svg": cloudinaryAssets.useCaseLeadGrowth,
  "/images/use-case-automation.svg": cloudinaryAssets.useCaseAutomation,
  "/images/service-zendesk-support.svg": cloudinaryAssets.serviceZendeskSupport,
  "/images/service-returns-refunds.svg": cloudinaryAssets.serviceReturnsRefunds,
  "/images/service-order-tracking.svg": cloudinaryAssets.serviceOrderTracking,
  "/images/service-shopify-support.svg": cloudinaryAssets.serviceShopifySupport,
  "/images/service-lead-generation.svg": cloudinaryAssets.serviceLeadGeneration,
  "/images/service-development-automation.svg": cloudinaryAssets.serviceDevelopmentAutomation,
  "/images/package-cx-starter.svg": cloudinaryAssets.packageCxStarter,
  "/images/package-support-growth.svg": cloudinaryAssets.packageSupportGrowth,
  "/images/package-dedicated-team.svg": cloudinaryAssets.packageDedicatedTeam,
  "https://res.cloudinary.com/llal1jyw/image/upload/package-cx-starter.svg": cloudinaryAssets.packageCxStarter,
  "https://res.cloudinary.com/llal1jyw/image/upload/package-support-growth.svg": cloudinaryAssets.packageSupportGrowth,
  "https://res.cloudinary.com/llal1jyw/image/upload/package-dedicated-team.svg": cloudinaryAssets.packageDedicatedTeam,
  "/images/blog-wismo-tracking.svg": cloudinaryAssets.blogWismoTracking,
  "/images/blog-returns-trust.svg": cloudinaryAssets.blogReturnsTrust,
  "/images/blog-verified-prospect-list.svg": cloudinaryAssets.blogVerifiedProspectList,
  "https://res.cloudinary.com/llal1jyw/image/upload/blog-wismo-tracking.svg": cloudinaryAssets.blogWismoTracking,
  "https://res.cloudinary.com/llal1jyw/image/upload/blog-returns-trust.svg": cloudinaryAssets.blogReturnsTrust,
  "https://res.cloudinary.com/llal1jyw/image/upload/blog-verified-prospect-list.svg": cloudinaryAssets.blogVerifiedProspectList,
  // Restricted Cloudinary SVG delivery URLs for these graphics map to PNG delivery.
  "https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/Matig/use-cases/use-case-support-dashboard.svg": cloudinaryAssets.useCaseSupportDashboard,
  "https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/Matig/use-cases/use-case-returns-flow.svg": cloudinaryAssets.useCaseReturnsFlow,
  "https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/Matig/use-cases/use-case-lead-growth.svg": cloudinaryAssets.useCaseLeadGrowth,
  "https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/Matig/use-cases/use-case-automation.svg": cloudinaryAssets.useCaseAutomation,
};

export function resolveAssetUrl(url?: string | null, fallback = ""): string {
  if (!url) return fallback;
  return legacyAssetMap[url.trim()] || url;
}
