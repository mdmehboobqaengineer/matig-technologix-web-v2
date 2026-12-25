export type PremiumIconName =
  | "jobs" | "hours" | "earnings" | "success" | "tickets"
  | "quote" | "verified" | "communication" | "revenue" | "pilot" | "team"
  | "zendesk" | "shopify" | "tracking" | "upwork" | "linkedin";

const paths: Record<PremiumIconName, React.ReactNode> = {
  // Briefcase with a completed-work check badge
  jobs: <>
    <rect x="3" y="7" width="18" height="13" rx="2.5" />
    <path d="M9 7V5.2A2.2 2.2 0 0 1 11.2 3h1.6A2.2 2.2 0 0 1 15 5.2V7" />
    <path d="M3 12.5h18" />
    <circle cx="17.4" cy="16.6" r="3.4" fill="currentColor" stroke="none" opacity=".22" />
    <path d="m15.9 16.7 1.1 1.1 2-2.2" />
  </>,
  // Clock with orbit markers: tracked working hours
  hours: <>
    <circle cx="12" cy="12" r="8.2" />
    <path d="M12 7.2V12l3.4 2" />
    <path d="M12 3.8v1.6M12 18.6v1.6M3.8 12h1.6M18.6 12h1.6" />
    <circle cx="12" cy="12" r="1.15" fill="currentColor" stroke="none" />
  </>,
  // Coin with dollar mark and sparkle: earnings
  earnings: <>
    <circle cx="11" cy="13" r="7.5" />
    <circle cx="11" cy="13" r="4.7" opacity=".55" />
    <path d="M11 9.4v7.2M13.1 10.7c-.4-.65-1.15-1-2.1-1-1.15 0-2 .62-2 1.45 0 2 4.1 1 4.1 2.75 0 .85-.9 1.45-2.1 1.45-.95 0-1.75-.4-2.15-1.1" />
    <path d="m18.7 2.8.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8Z" />
  </>,
  // Shield with star: job success
  success: <>
    <path d="M12 21s-7-3.4-7-9V5.2L12 3l7 2.2V12c0 5.6-7 9-7 9Z" />
    <path d="m12 7.2 1.35 2.75 3 .45-2.2 2.1.55 3L12 14.15l-2.7 1.35.55-3-2.2-2.1 3-.45L12 7.2Z" />
  </>,
  // Headset over a ticket: support tickets handled
  tickets: <>
    <path d="M4 14.5v-2a8 8 0 0 1 16 0v2" />
    <rect x="3" y="13" width="4.2" height="6.5" rx="2" />
    <rect x="16.8" y="13" width="4.2" height="6.5" rx="2" />
    <path d="M19 19.5c0 1.4-1.2 2.3-3 2.3h-2.2" />
    <circle cx="12" cy="21.8" r=".4" fill="currentColor" />
    <path d="M9.2 9.2h5.6M9.2 12h3.6" opacity=".8" />
  </>,
  quote: <>
    <path d="M9.8 5.4C6.4 6.8 4.2 9.6 4.2 13.4V19h6.8v-6.8H7.4c.35-1.6 1.35-2.8 3.1-3.65L9.8 5.4Z" fill="currentColor" stroke="none" />
    <path d="M18.8 5.4c-3.4 1.4-5.6 4.2-5.6 8V19h6.8v-6.8h-3.6c.35-1.6 1.35-2.8 3.1-3.65L18.8 5.4Z" fill="currentColor" stroke="none" />
  </>,
  verified: <>
    <path d="M12 2.8 14.3 4.7l3-.4 1 2.9 2.8 1.1-.6 3 1.9 2.4-2.3 2 .3 3-3 .7-1.5 2.7-2.9-1-2.9 1-1.5-2.7-3-.7.3-3-2.3-2 1.9-2.4-.6-3 2.8-1.1 1-2.9 3 .4L12 2.8Z" />
    <path d="m8.8 12.1 2.2 2.2 4.3-4.6" />
  </>,
  // Two chat bubbles with reporting lines
  communication: <>
    <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v7A2.5 2.5 0 0 1 17.5 15H10l-4.6 3.6v-3.1A2.5 2.5 0 0 1 4 13V5.5Z" />
    <path d="M8 8h8M8 11.2h5" />
    <circle cx="17" cy="11.2" r=".9" fill="currentColor" stroke="none" />
  </>,
  // Revenue chart rising from support operations
  revenue: <>
    <path d="M4 20V4M4 20h16.5" />
    <path d="M7.5 16.5v-4M11.5 16.5V9.5M15.5 16.5v-6" />
    <path d="m6.8 11.8 4-3.6 3.2 2.3 4.7-4.6" />
    <path d="M15.2 5.9h3.5v3.5" />
  </>,
  // Rocket: pilot launch, then scale
  pilot: <>
    <path d="M12 15c-3.6-1.6-5.4-4.7-5.4-9.3C8.5 3.6 10.2 2.4 12 2c1.8.4 3.5 1.6 5.4 3.7 0 4.6-1.8 7.7-5.4 9.3Z" />
    <circle cx="12" cy="8.2" r="2" />
    <path d="M6.7 11.5 4 14l1.2 3.6 3.2-1.8M17.3 11.5 20 14l-1.2 3.6-3.2-1.8" />
    <path d="M10 17.2c.4 1.6 1 3 2 4.3 1-1.3 1.6-2.7 2-4.3" />
  </>,
  // One connected team
  team: <>
    <circle cx="9" cy="8.2" r="3.4" />
    <path d="M3.2 20c.7-3.5 2.9-5.4 5.8-5.4s5.1 1.9 5.8 5.4" />
    <path d="M15.6 5.4a3.4 3.4 0 0 1 0 5.9M17.4 14.9c1.8.7 3 2.4 3.5 5.1" />
    <circle cx="18.6" cy="5" r="1.5" />
  </>,
  zendesk: <>
    <path d="M4 14.5v-2a8 8 0 0 1 16 0v2" />
    <rect x="3" y="13" width="4.2" height="6.5" rx="2" />
    <rect x="16.8" y="13" width="4.2" height="6.5" rx="2" />
    <path d="M19 19.5c0 1.4-1.2 2.3-3 2.3h-2.2" />
  </>,
  shopify: <>
    <path d="M5.5 8h13l-1.1 12H6.6L5.5 8Z" />
    <path d="M9 10.5V6.8a3 3 0 0 1 6 0v3.7" />
    <path d="m10.4 15.2 1.2 1.2 2.2-2.4" />
  </>,
  tracking: <>
    <path d="m12 3 7.5 4.2v8.6L12 20l-7.5-4.2V7.2L12 3Z" />
    <path d="m4.5 7.2 7.5 4.2 7.5-4.2M12 11.4V20" />
    <circle cx="12" cy="7.4" r="1.15" fill="currentColor" stroke="none" />
  </>,
  upwork: <>
    <path d="M4 5.5v5.2a4.8 4.8 0 0 0 9.6 0V5.5" />
    <path d="M13.6 12.8c2.4 0 4.4 1.8 4.4 4.1 0 2.2-1.8 4-4.1 4.1" />
    <circle cx="18.6" cy="5.2" r="1.6" />
  </>,
  linkedin: <>
    <rect x="3.5" y="3.5" width="17" height="17" rx="3.5" />
    <path d="M8 10.4V17M8 7.1v.1M11.4 17v-3.7a2.5 2.5 0 0 1 5 0V17" />
  </>,
};

export function PremiumIcon({
  name,
  tone = "navy",
  className = "",
}: {
  name: PremiumIconName;
  tone?: "navy" | "green" | "amber" | "teal" | "violet";
  className?: string;
}) {
  return (
    <span className={`premium-icon premium-icon--${tone} ${className}`.trim()} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" focusable="false">
        {paths[name]}
      </svg>
    </span>
  );
}
