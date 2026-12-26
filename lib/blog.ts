export const BLOG_AUTHOR = "MATIG Technologix";
export const BLOG_AUTHOR_ROLE = "Support · Grow · Build";

export function formatBlogDate(date?: string) {
  if (!date) return "";
  const d = new Date(`${date.slice(0, 10)}T00:00:00Z`);
  return Number.isNaN(d.getTime())
    ? date
    : d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}
