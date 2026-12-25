type IconName =
  | "zendesk-customer-support"
  | "returns-refunds-management"
  | "order-tracking-17track"
  | "shopify-support"
  | "b2b-lead-generation"
  | "development-automation"
  | "support"
  | "grow"
  | "build"
  | "tickets"
  | "tracking"
  | "chargebacks"
  | "stalled";

const paths: Record<IconName, React.ReactNode> = {
  // Headset + chat bubble: customer support
  "zendesk-customer-support": <>
    <path d="M4 13a8 8 0 0 1 16 0" />
    <path d="M4 13v3a3 3 0 0 0 3 3h1v-7H7a3 3 0 0 0-3 3Z" />
    <path d="M20 13v3a3 3 0 0 1-3 3h-1v-7h1a3 3 0 0 1 3 3Z" />
    <path d="M16 19h-3.5a2.5 2.5 0 0 1 0-5H16" />
    <path d="M8.5 8.5h.01M12 8.5h.01M15.5 8.5h.01" />
  </>,
  // Circular return arrow + refund coin
  "returns-refunds-management": <>
    <path d="M4.5 9a8 8 0 1 1-.6 6" />
    <path d="M4 4v5h5" />
    <circle cx="15.5" cy="15.5" r="4.5" />
    <path d="M15.5 13.4v4.2M17 14.2c-.35-.5-.9-.75-1.5-.75-1 0-1.7.55-1.7 1.25 0 1.75 3.4.85 3.4 2.3 0 .75-.8 1.3-1.7 1.3-.65 0-1.25-.3-1.6-.85" />
  </>,
  // Parcel + location pin: order tracking
  "order-tracking-17track": <>
    <path d="M3.5 8.2 8 5.5l4.5 2.7v5.4L8 16.3l-4.5-2.7V8.2Z" />
    <path d="M3.5 8.2 8 10.9l4.5-2.7M8 10.9v5.4" />
    <path d="M17.5 21s-4-3.2-4-6.2a4 4 0 0 1 8 0c0 3-4 6.2-4 6.2Z" transform="translate(-1.5 -1)" />
    <circle cx="16" cy="13.8" r="1.4" />
  </>,
  // Storefront + bag: Shopify support
  "shopify-support": <>
    <path d="M4 10v9a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-9" />
    <path d="M3.5 6.5 5 3h14l1.5 3.5a3.4 3.4 0 0 1-6.8 0 3.4 3.4 0 0 1-6.7 0 3.4 3.4 0 0 1-3.5 0Z" />
    <path d="M9.5 20v-5.5h5V20" />
    <path d="M12 11.2v.01" />
  </>,
  // Target + arrow: lead generation
  "b2b-lead-generation": <>
    <circle cx="10.5" cy="13.5" r="7" />
    <circle cx="10.5" cy="13.5" r="4" />
    <circle cx="10.5" cy="13.5" r="1.15" fill="currentColor" stroke="none" />
    <path d="m13.8 10.2 6.7-6.7M15.8 3.5h4.7v4.7" />
  </>,
  // Code brackets + automation nodes
  "development-automation": <>
    <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />
    <path d="m13.5 4-3 16" />
    <circle cx="5" cy="4.5" r="1.15" fill="currentColor" stroke="none" />
    <circle cx="19" cy="19.5" r="1.15" fill="currentColor" stroke="none" />
  </>,
  support: <>
    <path d="M12 21s-7-3.4-7-9V5.2L12 3l7 2.2V12c0 5.6-7 9-7 9Z" />
    <path d="m9 11.5 2 2 4-4.5" />
  </>,
  grow: <>
    <path d="M4 20V9M10 20V5M16 20v-8M22 20H2" transform="translate(-1 0)" />
    <path d="m5 13 4.5-4.5 3.5 3L18.5 6" />
    <path d="M14.8 6h3.7v3.7" />
  </>,
  build: <>
    <circle cx="12" cy="12" r="3.2" />
    <path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1" />
  </>,
  // Stacked inbox / ticket pile
  tickets: <>
    <path d="M4 5.5h13v10H4z" />
    <path d="M7 2.8h13v10" />
    <path d="M7.5 9h6M7.5 12h4" />
    <path d="M17.5 15.5h.01" />
  </>,
  // Parcel + question mark
  tracking: <>
    <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
    <path d="m4 7.5 8 4.5 8-4.5M12 12v9" />
    <path d="M10.2 8.2a1.9 1.9 0 1 1 2.7 1.7c-.65.3-.9.65-.9 1.35" />
    <path d="M12 13.6h.01" />
  </>,
  // Shield + alert
  chargebacks: <>
    <path d="M12 21s-7-3.4-7-9V5.2L12 3l7 2.2V12c0 5.6-7 9-7 9Z" />
    <path d="M12 8v5M12 16.4h.01" />
  </>,
  // Flat / stalled growth chart
  stalled: <>
    <path d="M4 20V4M4 20h17" />
    <path d="m6.5 15 4-4 3 2.5L18 9" />
    <path d="M14.5 9H18v3.5" />
    <circle cx="6.5" cy="15" r="1" fill="currentColor" stroke="none" />
  </>,
};

export function ServiceIcon({ name, variant = "service" }: { name: string; variant?: "service" | "pain" | "pillar" }) {
  const key = (name in paths ? name : "development-automation") as IconName;
  return (
    <span className={`icon-tile icon-tile--${variant} icon-tile--${key}`} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" focusable="false">
        {paths[key]}
      </svg>
    </span>
  );
}
