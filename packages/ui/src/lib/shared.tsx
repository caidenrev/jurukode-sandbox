import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { Star } from "lucide-react";

/**
 * Formats a numeric IDR price into Indonesian locale string (e.g. `Rp 2.000.000`).
 */
export function formatIdr(amount: number): string {
  return `Rp ${new Intl.NumberFormat("id-ID").format(amount)}`;
}

/**
 * Determines whether a link target should use a native `<a>` instead of `next/link`.
 */
export function isExternalOrAnchorHref(href: string, external?: boolean): boolean {
  if (external) {
    return true;
  }
  return (
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("#")
  );
}

export interface SmartLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  external?: boolean;
  children: ReactNode;
}

/**
 * Renders Next.js `<Link>` for internal routes and `<a>` for external, mailto, tel, or hash URLs.
 */
export function SmartLink({
  href,
  external,
  children,
  ...rest
}: SmartLinkProps) {
  if (isExternalOrAnchorHref(href, external)) {
    const isHttp = href.startsWith("http://") || href.startsWith("https://");
    return (
      <a
        href={href}
        {...(isHttp ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}

export interface TwoLineHeadingProps {
  top: string;
  muted: string;
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Editorial two-line section heading matching the reference typography weight and tracking.
 */
export function TwoLineHeading({
  top,
  muted,
  tone = "dark",
  className = "",
}: TwoLineHeadingProps) {
  const primaryColor = tone === "light" ? "text-white" : "text-[#111827]";
  const mutedColor = tone === "light" ? "text-white/65" : "text-[#6B7280]";

  return (
    <h2
      className={`text-[36px] leading-[1.12] font-normal tracking-[-0.03em] ${primaryColor} ${className}`}
    >
      {top}
      <br />
      <span className={mutedColor}>{muted}</span>
    </h2>
  );
}

export interface StarRowProps {
  rating?: number;
  maxStars?: number;
  activeClassName?: string;
  inactiveClassName?: string;
  sizeClassName?: string;
  ariaLabel?: string;
}

export function StarRow({
  rating = 5,
  maxStars = 5,
  activeClassName = "fill-[#145CF2] text-[#145CF2]",
  inactiveClassName = "fill-[#D1D5DB] text-[#D1D5DB]",
  sizeClassName = "h-2.5 w-2.5",
  ariaLabel,
}: StarRowProps) {
  return (
    <div
      className="flex items-center gap-0.5"
      aria-label={ariaLabel ?? `${rating} dari ${maxStars} bintang`}
    >
      {Array.from({ length: maxStars }, (_, idx) => {
        const filled = idx < Math.round(rating);
        return (
          <Star
            key={idx}
            className={`${sizeClassName} ${filled ? activeClassName : inactiveClassName}`}
            aria-hidden="true"
          />
        );
      })}
    </div>
  );
}

/**
 * Extracts up to 2 uppercase initials from a display name.
 */
export function getInitials(name: string, fallback = "JK"): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return fallback;
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase();
}

/**
 * Validates that an external URL uses safe `http:` or `https:` schemes.
 */
export function parseSafeHttpUrl(
  raw?: string,
): { href: string; host: string } | null {
  if (!raw) {
    return null;
  }
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return null;
    }
    return {
      href: parsed.toString(),
      host: parsed.host.replace(/^www\./, ""),
    };
  } catch {
    return null;
  }
}
