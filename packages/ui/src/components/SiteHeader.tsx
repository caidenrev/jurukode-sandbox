"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SmartLink } from "../lib/shared";
import type {
  BrandVariant,
  NavLinkItem,
  PortfolioMenuConfig,
  ServiceMenuConfig,
} from "../types";
import { BrandLogo } from "./BrandLogo";

export interface SiteHeaderProps {
  variant: BrandVariant;
  links: NavLinkItem[];
  serviceMenu?: ServiceMenuConfig;
  portfolioMenu?: PortfolioMenuConfig;
  cta: NavLinkItem;
  homeHref?: string;
}

type ActiveDropdown = "service" | "portfolio" | null;

function MenuQuickLinks({
  links,
  title,
  onNavigate,
  className,
}: {
  links?: NavLinkItem[];
  title?: string;
  onNavigate: () => void;
  className: string;
}) {
  if (!links || links.length === 0) {
    return null;
  }

  return (
    <div className={className}>
      {title && (
        <p className="mb-2 text-[10px] font-semibold tracking-[0.06em] text-[#9CA3AF] uppercase">
          {title}
        </p>
      )}
      <div className="flex flex-wrap gap-x-4 gap-y-1.5">
        {links.map((ql) => (
          <SmartLink
            key={ql.href + ql.label}
            href={ql.href}
            external={ql.external}
            onClick={onNavigate}
            className="text-[11px] font-medium text-[#374151] hover:text-[var(--brand-accent,#145CF2)]"
          >
            {ql.label}
          </SmartLink>
        ))}
      </div>
    </div>
  );
}

function MenuFooterLink({
  link,
  onNavigate,
  className,
}: {
  link?: NavLinkItem;
  onNavigate: () => void;
  className: string;
}) {
  if (!link) {
    return null;
  }

  return (
    <div className={className}>
      <SmartLink
        href={link.href}
        external={link.external}
        onClick={onNavigate}
        className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--brand-accent,#145CF2)] hover:underline"
      >
        <span>{link.label}</span>
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </SmartLink>
    </div>
  );
}

/**
 * Sticky 72px navigation header with BrandLogo, uppercase nav links,
 * optional Service / Portfolio dropdown mega-menus, CTA button, and mobile drawer.
 */
export function SiteHeader({
  variant,
  links,
  serviceMenu,
  portfolioMenu,
  cta,
  homeHref = "/",
}: SiteHeaderProps) {
  const [activeDropdown, setActiveDropdown] = useState<ActiveDropdown>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setActiveDropdown(null);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveDropdown(null);
        setMobileOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const toggleDropdown = (key: Exclude<ActiveDropdown, null>) => {
    setActiveDropdown((prev) => (prev === key ? null : key));
  };

  return (
    <header
      ref={headerRef}
      data-ui="navbar"
      className="sticky top-0 z-40 w-full border-b border-[#ECEEF2] bg-white"
    >
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-6 lg:px-10">
        <SmartLink
          href={homeHref}
          className="inline-flex items-center"
          onClick={() => {
            setActiveDropdown(null);
            setMobileOpen(false);
          }}
        >
          <BrandLogo variant={variant} />
        </SmartLink>

        <nav
          aria-label="Navigasi Utama"
          className="hidden items-center gap-7 md:flex"
        >
          {serviceMenu && (
            <div className="relative">
              <button
                type="button"
                aria-expanded={activeDropdown === "service"}
                onClick={() => toggleDropdown("service")}
                className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-medium tracking-[0.04em] text-[#6B7280] uppercase transition-colors hover:text-[#111827]"
              >
                <span>{serviceMenu.label}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    activeDropdown === "service" ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {activeDropdown === "service" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                    className="absolute top-full left-0 z-50 mt-4 w-[560px] rounded-[12px] border border-[#ECEEF2] bg-white p-5 shadow-xl"
                  >
                    <div className="grid grid-cols-2 gap-3">
                      {serviceMenu.cards.map((card) => (
                        <SmartLink
                          key={card.href + card.title}
                          href={card.href}
                          onClick={() => setActiveDropdown(null)}
                          className="group rounded-[8px] border border-[#ECEEF2] bg-[#FAFAFB] p-3.5 transition-colors hover:border-[var(--brand-accent,#145CF2)]/40 hover:bg-white"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[12px] font-semibold text-[#111827] group-hover:text-[var(--brand-accent,#145CF2)]">
                              {card.title}
                            </span>
                            {card.badge && (
                              <span className="rounded-full bg-[var(--brand-accent,#145CF2)]/10 px-2 py-0.5 text-[9px] font-semibold text-[var(--brand-accent,#145CF2)]">
                                {card.badge}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-[11px] leading-[1.45] text-[#6B7280]">
                            {card.description}
                          </p>
                        </SmartLink>
                      ))}
                    </div>

                    <MenuQuickLinks
                      links={serviceMenu.quickLinks}
                      title={serviceMenu.quickLinksTitle}
                      onNavigate={() => setActiveDropdown(null)}
                      className="mt-4 border-t border-[#ECEEF2] pt-3"
                    />

                    <MenuFooterLink
                      link={serviceMenu.footerLink}
                      onNavigate={() => setActiveDropdown(null)}
                      className="mt-4 border-t border-[#ECEEF2] pt-3"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {portfolioMenu && (
            <div className="relative">
              <button
                type="button"
                aria-expanded={activeDropdown === "portfolio"}
                onClick={() => toggleDropdown("portfolio")}
                className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-medium tracking-[0.04em] text-[#6B7280] uppercase transition-colors hover:text-[#111827]"
              >
                <span>{portfolioMenu.label}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    activeDropdown === "portfolio" ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {activeDropdown === "portfolio" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                    className="absolute top-full left-0 z-50 mt-4 w-[520px] rounded-[12px] border border-[#ECEEF2] bg-white p-5 shadow-xl"
                  >
                    {portfolioMenu.segments &&
                      portfolioMenu.segments.length > 0 && (
                        <div className="mb-3 flex flex-wrap gap-1.5">
                          {portfolioMenu.segments.map((segment) => (
                            <span
                              key={segment}
                              className="rounded-full border border-[#ECEEF2] bg-[#F3F4F6] px-2.5 py-1 text-[10px] font-medium text-[#374151]"
                            >
                              {segment}
                            </span>
                          ))}
                        </div>
                      )}
                    <div className="grid grid-cols-2 gap-3">
                      {portfolioMenu.cards.map((card) => (
                        <SmartLink
                          key={card.href + card.title}
                          href={card.href}
                          onClick={() => setActiveDropdown(null)}
                          className="group rounded-[8px] border border-[#ECEEF2] bg-[#FAFAFB] p-3.5 transition-colors hover:border-[var(--brand-accent,#145CF2)]/40 hover:bg-white"
                        >
                          <p className="text-[12px] font-semibold text-[#111827] group-hover:text-[var(--brand-accent,#145CF2)]">
                            {card.title}
                          </p>
                          <p className="mt-1 text-[11px] leading-[1.45] text-[#6B7280]">
                            {card.description}
                          </p>
                        </SmartLink>
                      ))}
                    </div>
                    <MenuFooterLink
                      link={portfolioMenu.footerLink}
                      onNavigate={() => setActiveDropdown(null)}
                      className="mt-4 border-t border-[#ECEEF2] pt-3"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {links.map((link) => (
            <SmartLink
              key={link.href + link.label}
              href={link.href}
              external={link.external}
              className="text-[11px] font-medium tracking-[0.04em] text-[#6B7280] uppercase transition-colors hover:text-[#111827]"
            >
              {link.label}
            </SmartLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <SmartLink
            href={cta.href}
            external={cta.external}
            className="hidden items-center justify-center rounded-[4px] bg-[var(--brand-accent,#145CF2)] px-4 py-2.5 text-[10px] font-semibold tracking-[0.06em] text-white uppercase transition-colors hover:bg-[var(--brand-accent-hover,#0F4CD1)] sm:inline-flex"
          >
            {cta.label}
          </SmartLink>

          <button
            type="button"
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[6px] border border-[#ECEEF2] text-[#111827] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-[#ECEEF2] bg-white md:hidden"
          >
            <div className="space-y-4 px-6 py-5">
              {serviceMenu && (
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.06em] text-[#9CA3AF] uppercase">
                    {serviceMenu.label}
                  </p>
                  <div className="mt-2 grid grid-cols-1 gap-2">
                    {serviceMenu.cards.map((card) => (
                      <SmartLink
                        key={card.href + card.title}
                        href={card.href}
                        onClick={() => setMobileOpen(false)}
                        className="rounded-[8px] border border-[#ECEEF2] px-3 py-2 text-[12px] font-medium text-[#111827]"
                      >
                        {card.title}
                      </SmartLink>
                    ))}
                  </div>
                  <MenuQuickLinks
                    links={serviceMenu.quickLinks}
                    title={serviceMenu.quickLinksTitle}
                    onNavigate={() => setMobileOpen(false)}
                    className="mt-3"
                  />
                  <MenuFooterLink
                    link={serviceMenu.footerLink}
                    onNavigate={() => setMobileOpen(false)}
                    className="mt-3"
                  />
                </div>
              )}

              {portfolioMenu && (
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.06em] text-[#9CA3AF] uppercase">
                    {portfolioMenu.label}
                  </p>
                  <div className="mt-2 grid grid-cols-1 gap-2">
                    {portfolioMenu.cards.map((card) => (
                      <SmartLink
                        key={card.href + card.title}
                        href={card.href}
                        onClick={() => setMobileOpen(false)}
                        className="rounded-[8px] border border-[#ECEEF2] px-3 py-2 text-[12px] font-medium text-[#111827]"
                      >
                        {card.title}
                      </SmartLink>
                    ))}
                  </div>
                  <MenuFooterLink
                    link={portfolioMenu.footerLink}
                    onNavigate={() => setMobileOpen(false)}
                    className="mt-3"
                  />
                </div>
              )}

              <div className="flex flex-col gap-2.5 border-t border-[#ECEEF2] pt-3">
                {links.map((link) => (
                  <SmartLink
                    key={link.href + link.label}
                    href={link.href}
                    external={link.external}
                    onClick={() => setMobileOpen(false)}
                    className="text-[12px] font-medium tracking-[0.04em] text-[#374151] uppercase"
                  >
                    {link.label}
                  </SmartLink>
                ))}
              </div>

              <SmartLink
                href={cta.href}
                external={cta.external}
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center rounded-[4px] bg-[var(--brand-accent,#145CF2)] px-4 py-3 text-[11px] font-semibold tracking-[0.06em] text-white uppercase"
              >
                {cta.label}
              </SmartLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
