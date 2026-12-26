export const packageOptions = [
  {
    value: "cx-starter",
    label: "CX Starter",
    summary: "Zendesk tickets, returns, refunds and 17TRACK tracking",
  },
  {
    value: "support-growth",
    label: "Support + Growth",
    summary: "Customer support plus B2B lead generation and LinkedIn outreach",
  },
  {
    value: "dedicated-team",
    label: "Dedicated Team",
    summary: "Support, Shopify, development and automation capacity",
  },
] as const;

export type PackageValue = (typeof packageOptions)[number]["value"];

export const budgetOptions = [
  { value: "under-500", label: "Under $500/mo" },
  { value: "500-1000", label: "$500-$1,000/mo" },
  { value: "1000-2500", label: "$1,000-$2,500/mo" },
  { value: "2500-5000", label: "$2,500-$5,000/mo" },
  { value: "5000-plus", label: "$5,000+/mo" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

export type BudgetValue = (typeof budgetOptions)[number]["value"];

const budgetAliases: Record<string, BudgetValue> = {
  "under-500": "under-500",
  "under $500/mo": "under-500",
  "under-1000": "under-500",
  "500-1000": "500-1000",
  "$500-$1,000/mo": "500-1000",
  "1000-2500": "1000-2500",
  "$1,000-$2,500/mo": "1000-2500",
  "2500-5000": "2500-5000",
  "$2,500-$5,000/mo": "2500-5000",
  "5000-plus": "5000-plus",
  "$5,000+/mo": "5000-plus",
  "not-sure": "not-sure",
  "not sure yet": "not-sure",
};

const packageAliases: Record<string, PackageValue> = {
  "cx-starter": "cx-starter",
  "cx starter": "cx-starter",
  starter: "cx-starter",
  "support-growth": "support-growth",
  "support + growth": "support-growth",
  "support and growth": "support-growth",
  growth: "support-growth",
  "dedicated-team": "dedicated-team",
  "dedicated team": "dedicated-team",
  scale: "dedicated-team",
};

export function normalizePackage(value: unknown): PackageValue | "" {
  const key = String(value || "").trim().toLowerCase();
  return packageAliases[key] || "";
}

export function packageLabel(value: unknown): string {
  const normalized = normalizePackage(value);
  return packageOptions.find((option) => option.value === normalized)?.label || String(value || "").trim();
}

export function normalizeBudget(value: unknown): BudgetValue | "" {
  const key = String(value || "").trim().toLowerCase();
  return budgetAliases[key] || "";
}

export function budgetLabel(value: unknown): string {
  const normalized = normalizeBudget(value);
  return budgetOptions.find((option) => option.value === normalized)?.label || String(value || "").trim();
}

export function packageContactHref(
  packageValue: unknown,
  options: { type?: string; service?: string } = {},
): string {
  const params = new URLSearchParams();
  params.set("type", options.type || "package");
  const normalized = normalizePackage(packageValue);
  if (normalized) params.set("package", normalized);
  if (options.service) params.set("service", options.service);
  return `/contact?${params.toString()}`;
}
