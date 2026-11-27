"use client";

import {
  Globe,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { SmartLink } from "../lib/shared";
import { WhatsAppIcon } from "./WhatsAppIcon";
import type {
  FooterLinkColumn,
  NavLinkItem,
  SocialLinkItem,
  SocialPlatform,
} from "../types";

export interface SiteFooterProps {
  brandPrimary: string;
  brandSecondary?: string;
  description: string;
  socials?: SocialLinkItem[];
  columns: FooterLinkColumn[];
  contact: {
    email: string;
    phone: string;
    address: string;
  };
  newsletter?: {
    title: string;
    placeholder: string;
    submitLabel: string;
    successMessage?: string;
  };
  ecosystemLink?: {
    label: string;
    brandText: string;
    href: string;
  };
  copyrightText: string;
  legalLinks?: NavLinkItem[];
}

function renderSocialIcon(platform: SocialPlatform) {
  switch (platform) {
    case "instagram":
      return (
        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "linkedin":
      return (
        <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6.94 5a2 2 0 11-4-.002 2 2 0 014 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
        </svg>
      );
    case "github":
      return (
        <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      );
    case "youtube":
      return (
        <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
    case "tiktok":
      return (
        <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.48 6.3 6.3 0 001.86-4.49V8.77a8.18 8.18 0 004.72 1.5v-3.4a4.85 4.85 0 01-1-.18z" />
        </svg>
      );
    case "x":
      return (
        <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "whatsapp":
      return <WhatsAppIcon className="h-3.5 w-3.5" />;
    default:
      return <Globe className="h-3.5 w-3.5" aria-hidden="true" />;
  }
}

/**
 * Dark `#0A0B0E` footer matching the reference editorial structure with
 * brand summary, navigation link columns, contact details, optional newsletter UI stub,
 * optional one-way ecosystem attribution, and giant full-width brand wordmark.
 */
export function SiteFooter({
  brandPrimary,
  brandSecondary,
  description,
  socials = [],
  columns,
  contact,
  newsletter,
  ecosystemLink,
  copyrightText,
  legalLinks = [
    { label: "Kebijakan Privasi", href: "/privacy" },
    { label: "Syarat & Ketentuan", href: "/terms" },
  ],
}: SiteFooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) {
      return;
    }
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer data-ui="site-footer" className="w-full bg-[#0A0B0E] text-white">
      <div className="mx-auto max-w-[1200px] px-6 pt-14 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_repeat(2,minmax(0,0.8fr))_1.1fr]">
          <div>
            <p className="max-w-[260px] text-[12px] leading-[1.65] text-white/65">
              {description}
            </p>

            {socials.length > 0 && (
              <div className="mt-5 flex items-center gap-2.5">
                {socials.map((social) => (
                  <a
                    key={social.label + social.href}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/8 text-white/75 transition-colors hover:bg-white/15 hover:text-white"
                  >
                    {renderSocialIcon(social.platform)}
                  </a>
                ))}
              </div>
            )}

            {ecosystemLink && (
              <p className="mt-5 text-[11px] text-white/60">
                {ecosystemLink.label}{" "}
                <a
                  href={ecosystemLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-white underline-offset-4 hover:underline"
                >
                  {ecosystemLink.brandText}
                </a>
              </p>
            )}
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-[10px] font-semibold tracking-[0.08em] text-white/45 uppercase">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-2.5 text-[11px] font-medium tracking-[0.04em] text-white/80 uppercase">
                {column.links.map((link) => (
                  <li key={link.href + link.label}>
                    <SmartLink
                      href={link.href}
                      external={link.external}
                      className="transition-colors hover:text-white"
                    >
                      {link.label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-[10px] font-semibold tracking-[0.08em] text-white/45 uppercase">
              INFORMASI KONTAK
            </h3>
            <ul className="mt-4 space-y-3.5">
              <li className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/8 text-white/70">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-[9px] text-white/45">Email</span>
                  <span className="text-[11px] font-medium text-white/90">
                    {contact.email}
                  </span>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/8 text-white/70">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-[9px] text-white/45">
                    WhatsApp
                  </span>
                  <span className="text-[11px] font-medium text-white/90">
                    {contact.phone}
                  </span>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/8 text-white/70">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-[9px] text-white/45">Lokasi</span>
                  <span className="text-[11px] font-medium text-white/90">
                    {contact.address}
                  </span>
                </div>
              </li>
            </ul>

            {newsletter && (
              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="text-[10px] font-semibold tracking-[0.08em] text-white/45 uppercase">
                  {newsletter.title}
                </p>
                {subscribed ? (
                  <p className="mt-2.5 text-[11px] leading-[1.5] text-emerald-300">
                    {newsletter.successMessage ??
                      "Terima kasih! Email Anda telah terdaftar untuk pembaruan terbaru."}
                  </p>
                ) : (
                  <form
                    onSubmit={handleNewsletterSubmit}
                    className="mt-2.5 flex items-center gap-2"
                  >
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={newsletter.placeholder}
                      aria-label={newsletter.title}
                      className="min-w-0 flex-1 rounded-[4px] border border-white/15 bg-white/5 px-3 py-2 text-[11px] text-white placeholder:text-white/40 focus:border-white/40 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="shrink-0 cursor-pointer rounded-[4px] bg-[var(--brand-accent,#145CF2)] px-3.5 py-2 text-[10px] font-semibold tracking-[0.05em] text-white uppercase transition-colors hover:bg-[var(--brand-accent-hover,#0F4CD1)]"
                    >
                      {newsletter.submitLabel}
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="mt-10 border-b border-white/10 pb-6">
          <p className="select-none text-[clamp(44px,9.6vw,132px)] leading-[0.95] font-semibold tracking-[-0.04em] text-white">
            {brandPrimary}{" "}
            {brandSecondary && (
              <span className="font-light text-white/85">{brandSecondary}</span>
            )}
          </p>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 py-5 text-[11px] text-white/50 sm:flex-row">
          <p>{copyrightText}</p>
          <div className="flex items-center gap-6">
            {legalLinks.map((link) => (
              <SmartLink
                key={link.href + link.label}
                href={link.href}
                external={link.external}
                className="transition-colors hover:text-white"
              >
                {link.label}
              </SmartLink>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
