export type DropdownIconName =
  | "headset" | "layers" | "wallet" | "returns" | "tracking" | "storefront"
  | "target" | "code" | "rocket" | "growth" | "team" | "coin" | "chart" | "compass";

const paths: Record<DropdownIconName, React.ReactNode> = {
  headset: <>
    <path d="M4.5 14v-1.8a7.5 7.5 0 0 1 15 0V14" />
    <rect x="3.4" y="13.2" width="3.8" height="5.8" rx="1.8" />
    <rect x="16.8" y="13.2" width="3.8" height="5.8" rx="1.8" />
    <path d="M19 19c0 1.5-1.3 2.4-3.1 2.4h-1.8" />
    <circle cx="12" cy="21.4" r=".55" fill="currentColor" stroke="none" />
  </>,
  layers: <>
    <path d="m12 3.5 8 4.2-8 4.2-8-4.2 8-4.2Z" />
    <path d="m4.5 12.2 7.5 4 7.5-4" />
    <path d="m4.5 16.3 7.5 4 7.5-4" />
  </>,
  wallet: <>
    <path d="M4.5 6.5A2.5 2.5 0 0 1 7 4h10.5v3H7a2 2 0 0 0-2 2v8a2.5 2.5 0 0 0 2.5 2.5h12V9.5H7" />
    <path d="M15.2 14.2h4.3v2.6h-4.3a1.3 1.3 0 0 1 0-2.6Z" />
    <circle cx="16.4" cy="15.5" r=".55" fill="currentColor" stroke="none" />
  </>,
  returns: <>
    <path d="m12 3.8 7.2 3.9v7.8L12 19.4l-7.2-3.9V7.7L12 3.8Z" />
    <path d="m4.8 7.7 7.2 3.9 7.2-3.9M12 11.6v7.8" />
    <path d="M8.8 15.7a3.5 3.5 0 1 0 1-3.2" />
    <path d="M8.5 9.8v3h3" />
  </>,
  tracking: <>
    <path d="m4.2 7.2 6.2-3.2 6 3.1v7.7l-6 3.1-6.2-3.1V7.2Z" />
    <path d="m4.2 7.2 6.2 3.1 6-3.1M10.4 10.3v7.6" />
    <path d="M18.3 12.2c1.8 1.6 1.8 4.2 0 6.2l-1.6 1.8-1.7-1.8c-1.8-2-1.8-4.6 0-6.2a2.4 2.4 0 0 1 3.3 0Z" />
    <circle cx="16.7" cy="14.8" r=".9" />
  </>,
  storefront: <>
    <path d="M4.5 9.5 6 4.5h12l1.5 5" />
    <path d="M4.5 9.5a2.8 2.8 0 0 0 5.5 0 2.9 2.9 0 0 0 4 0 2.8 2.8 0 0 0 5.5 0" />
    <path d="M5.8 12.2v7.3h12.4v-7.3" />
    <path d="M9.5 19.5v-4.7h5v4.7" />
    <path d="M10.8 17h2.4" />
  </>,
  target: <>
    <circle cx="11" cy="13" r="7.2" />
    <circle cx="11" cy="13" r="3.8" />
    <circle cx="11" cy="13" r="1" fill="currentColor" stroke="none" />
    <path d="m13.8 10.2 6.7-6.7" />
    <path d="M16.2 3.5h4.3v4.3" />
  </>,
  code: <>
    <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
    <path d="M3.5 8.5h17" />
    <circle cx="6.5" cy="6.5" r=".65" fill="currentColor" stroke="none" />
    <circle cx="9.5" cy="6.5" r=".65" fill="currentColor" stroke="none" />
    <path d="m9 11.8-2.3 2.2L9 16.2M15 11.8l2.3 2.2L15 16.2M13.2 10.8l-2.4 6.4" />
  </>,
  rocket: <>
    <path d="M12 15c-3.4-1.5-5.1-4.5-5.1-8.8C8.6 4.2 10.2 3 12 2.6c1.8.4 3.4 1.6 5.1 3.6 0 4.3-1.7 7.3-5.1 8.8Z" />
    <circle cx="12" cy="8.1" r="1.9" />
    <path d="M7 11.3 4.5 13.7l1.1 3.4 3-1.7M17 11.3l2.5 2.4-1.1 3.4-3-1.7" />
    <path d="M10.1 16.9c.35 1.5.95 2.8 1.9 4 .95-1.2 1.55-2.5 1.9-4" />
  </>,
  growth: <>
    <path d="M4 20V4.5M4 20h16" />
    <path d="M7.4 16.4v-3.8M11.4 16.4V9.8M15.4 16.4v-5.6" />
    <path d="m6.8 11.7 3.9-3.5 3.1 2.2 4.6-4.5" />
    <path d="M15 5.9h3.4v3.4" />
  </>,
  team: <>
    <circle cx="9" cy="8.1" r="3.2" />
    <path d="M3.4 19.7c.65-3.3 2.7-5.1 5.6-5.1s4.95 1.8 5.6 5.1" />
    <path d="M15.4 5.5a3.2 3.2 0 0 1 0 5.5M17.2 14.8c1.7.65 2.85 2.25 3.3 4.9" />
    <circle cx="18.3" cy="4.9" r="1.35" />
  </>,
  coin: <>
    <circle cx="10.8" cy="13" r="7.2" />
    <circle cx="10.8" cy="13" r="4.5" opacity=".55" />
    <path d="M10.8 9.6v6.8M12.8 10.8c-.38-.6-1.08-.95-2-.95-1.08 0-1.9.58-1.9 1.37 0 1.9 3.9.95 3.9 2.62 0 .8-.85 1.37-2 1.37-.9 0-1.66-.38-2.04-1.05" />
    <path d="m18.6 3 .62 1.6 1.6.62-1.6.62-.62 1.6-.62-1.6-1.6-.62 1.6-.62.62-1.6Z" />
  </>,
  chart: <>
    <path d="M4 20V4.5M4 20h16" />
    <rect x="7" y="13" width="2.7" height="4" rx=".7" />
    <rect x="11" y="10" width="2.7" height="7" rx=".7" />
    <rect x="15" y="6.8" width="2.7" height="10.2" rx=".7" />
  </>,
  compass: <>
    <circle cx="12" cy="12" r="8.2" />
    <path d="m15.6 8.4-2 5.2-5.2 2 2-5.2 5.2-2Z" />
    <circle cx="12" cy="12" r=".8" fill="currentColor" stroke="none" />
    <path d="M12 3.8v1.5M12 18.7v1.5M3.8 12h1.5M18.7 12h1.5" opacity=".65" />
  </>,
};

export function DropdownIcon({ name }: { name: DropdownIconName }) {
  return (
    <svg
      className="dropdown-svg-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
