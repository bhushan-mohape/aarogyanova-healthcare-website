import type { SVGProps } from "react";

/**
 * Brand icons in lucide's stroke style (lucide-react dropped brand/social icons).
 * Kept minimal and consistent with the rest of the icon set: 24x24, currentColor, round joins.
 * Mirrors lucide's `size` shorthand so these drop in wherever a lucide icon is expected.
 */
interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
}

function iconProps({ size, width, height, ...rest }: IconProps) {
  return {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    width: width ?? size ?? 24,
    height: height ?? size ?? 24,
    ...rest,
  };
}

export function FacebookIcon(props: IconProps) {
  return (
    <svg {...iconProps(props)}>
      <path d="M14 9V6.5C14 5.67 14.67 5 15.5 5H18V2h-3a5 5 0 0 0-5 5v2H8v3h2v9h4v-9h2.6l.4-3H14Z" />
    </svg>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <svg {...iconProps(props)}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TwitterIcon(props: IconProps) {
  return (
    <svg {...iconProps(props)}>
      <path d="M4 4l16 16M20 4L4 20" />
    </svg>
  );
}

export function LinkedinIcon(props: IconProps) {
  return (
    <svg {...iconProps(props)}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <line x1="7" y1="10" x2="7" y2="17" />
      <circle cx="7" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
      <path d="M11 17v-4.5a2.5 2.5 0 0 1 5 0V17" />
      <line x1="11" y1="10" x2="11" y2="17" />
    </svg>
  );
}
