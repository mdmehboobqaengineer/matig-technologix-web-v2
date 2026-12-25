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
  "Under $500/mo",
  "$500-$1,000/mo",
  "$1,000-$2,500/mo",
  "$2,500-$5,000/mo",
  "$5,000+/mo",
  "Not sure yet",
] as const;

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

export function normalizeBudget(value: unknown): string {
  const budget = String(value || "").trim();
  return (budgetOptions as readonly string[]).includes(budget) ? budget : "";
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
