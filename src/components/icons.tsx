import type { SVGProps } from "react";

/**
 * Brand glyphs (SoundCloud / YouTube / Instagram). Drawn stroke-first to match
 * the lucide UI icons used elsewhere — lucide v1 no longer ships brand icons.
 */

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function YoutubeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function SoundcloudIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <line x1="2" y1="13" x2="2" y2="16" />
      <line x1="5.5" y1="10.5" x2="5.5" y2="16" />
      <line x1="9" y1="8.5" x2="9" y2="16" />
      <line x1="12.5" y1="11" x2="12.5" y2="16" />
      <path d="M16 16V9.2a4.3 4.3 0 0 1 8.2-1.7" />
      <path d="M16 16h4.4a3 3 0 0 0 .2-6" />
    </svg>
  );
}
