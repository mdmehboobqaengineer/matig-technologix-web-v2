// Designed MATIG pics hosted on Cloudinary (cloud: llal1jyw).
// Dynamic folders in Cloudinary: Matig/logo, Matig/team and Matig/testimonials; public IDs are bare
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
  // Use-case graphic design assets. Local paths until parent uploads to Cloudinary
  // folder Matig/use-cases, then swap these four URLs to the verified Cloudinary URLs.
  useCaseSupportDashboard: "/images/use-case-support-dashboard.svg",
  useCaseReturnsFlow: "/images/use-case-returns-flow.svg",
  useCaseLeadGrowth: "/images/use-case-lead-growth.svg",
  useCaseAutomation: "/images/use-case-automation.svg",
} as const;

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
};

export function resolveAssetUrl(url?: string | null, fallback = ""): string {
  if (!url) return fallback;
  return legacyAssetMap[url.trim()] || url;
}
