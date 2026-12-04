import { ArrowUpRight, Globe } from "lucide-react";
import type { ReactNode } from "react";
import { getInitials, parseSafeHttpUrl, TwoLineHeading } from "../lib/shared";
import type { TeamMemberItem } from "../types";
import { RevealSection } from "./MotionPrimitives";

export interface TeamOrganizationGridProps {
  id?: string;
  headingTop: string;
  headingMuted: string;
  subtitle: string;
  members: TeamMemberItem[];
}

function parseSocialProfileLinks(raw?: string): Array<{ href: string; host: string }> {
  const trimmed = raw?.trim();
  if (!trimmed) {
    return [];
  }

  let candidates: string[] = [];
  if (trimmed.startsWith("[")) {
    try {
      const parsed: unknown = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        candidates = parsed.filter((item): item is string => typeof item === "string");
      }
    } catch {
      candidates = [trimmed];
    }
  } else {
    candidates = trimmed.split(/\r?\n/);
  }

  const seen = new Set<string>();
  const results: Array<{ href: string; host: string }> = [];
  for (const candidate of candidates) {
    const safe = parseSafeHttpUrl(candidate);
    if (safe && !seen.has(safe.href)) {
      seen.add(safe.href);
      results.push(safe);
    }
  }
  return results;
}

function getSocialPlatformMeta(host: string): {
  label: string;
  icon: ReactNode;
} {
  const normalized = host.toLowerCase();

  if (normalized.includes("linkedin.com")) {
    return {
      label: "LinkedIn",
      icon: (
        <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      ),
    };
  }

  if (normalized.includes("instagram.com")) {
    return {
      label: "Instagram",
      icon: (
        <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      ),
    };
  }

  if (normalized.includes("github.com")) {
    return {
      label: "GitHub",
      icon: (
        <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2A10 10 0 0 0 8.84 21.5c.5.08.66-.23.66-.5v-1.69C6.73 19.91 6.14 18 6.14 18A2.69 2.69 0 0 0 5 16.5c-.91-.62.07-.6.07-.6a2.1 2.1 0 0 1 1.53 1.03 2.15 2.15 0 0 0 2.91.83 2.16 2.16 0 0 1 .63-1.34C8 16.17 5.62 15.31 5.62 11.5a3.87 3.87 0 0 1 1.03-2.71 3.58 3.58 0 0 1 .1-2.64s.84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.4.1 2.64a3.87 3.87 0 0 1 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91a2.39 2.39 0 0 1 .69 1.85V21c0 .27.16.59.67.5A10 10 0 0 0 12 2Z" />
        </svg>
      ),
    };
  }

  if (normalized === "x.com" || normalized.endsWith(".x.com") || normalized.includes("twitter.com")) {
    return {
      label: "X / Twitter",
      icon: (
        <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
        </svg>
      ),
    };
  }

  if (normalized.includes("tiktok.com")) {
    return {
      label: "TikTok",
      icon: (
        <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.34 0 .66.06.96.16V9.01a6.32 6.32 0 0 0-.96-.08A6.33 6.33 0 0 0 3 15.27 6.33 6.33 0 0 0 9.33 21.6a6.33 6.33 0 0 0 6.34-6.33V8.7a8.18 8.18 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-.84-.13Z" />
        </svg>
      ),
    };
  }

  if (normalized.includes("youtube.com") || normalized.includes("youtu.be")) {
    return {
      label: "YouTube",
      icon: (
        <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.2 28.7 28.7 0 0 0 1.96 12a28.7 28.7 0 0 0 .46 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.7 28.7 0 0 0 22.04 12a28.7 28.7 0 0 0-.46-4.81ZM9.98 15.11V8.89l5.23 3.11-5.23 3.11Z" />
        </svg>
      ),
    };
  }

  return {
    label: `Lihat Profil (${host})`,
    icon: <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />,
  };
}

function TeamMemberCard({
  member,
  patternSuffix,
  isClone = false,
}: {
  member: TeamMemberItem;
  patternSuffix: string;
  isClone?: boolean;
}) {
  const safeProfiles = parseSocialProfileLinks(member.linkedinUrl);
  const initials = getInitials(member.name);

  return (
    <article
      data-ui="team-member-card"
      tabIndex={isClone ? -1 : 0}
      className={`group flex w-[280px] shrink-0 flex-col overflow-hidden rounded-[12px] border bg-white outline-none transition-all sm:w-[310px] focus-visible:ring-2 focus-visible:ring-[var(--brand-accent,#145CF2)] ${
        member.isLead
          ? "border-[#DCE6FF] hover:border-[var(--brand-accent,#145CF2)]/50"
          : "border-[#ECEEF2] hover:border-[var(--brand-accent,#145CF2)]/35"
      }`}
    >
      <div className="relative aspect-[5/4] w-full overflow-hidden border-b border-[#ECEEF2] bg-[#F8F9FB]">
        {member.photoSrc ? (
          <img
            src={member.photoSrc}
            alt={member.photoAlt || `Foto ${member.name} — ${member.role}`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="relative flex h-full w-full items-center justify-center bg-[#F8F9FB]">
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
            >
              <defs>
                <pattern
                  id={`team-grid-${member.id}-${patternSuffix}`}
                  width="24"
                  height="24"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 24 0 L 0 0 0 24"
                    fill="none"
                    stroke="#E5E7EB"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect
                width="100%"
                height="100%"
                fill={`url(#team-grid-${member.id}-${patternSuffix})`}
              />
            </svg>
            <span
              aria-hidden="true"
              className={`relative z-10 inline-flex h-16 w-16 items-center justify-center rounded-full border text-[18px] font-semibold tracking-[-0.02em] ${
                member.isLead
                  ? "border-[var(--brand-accent,#145CF2)]/25 bg-[#EFF6FF] text-[var(--brand-accent,#145CF2)]"
                  : "border-[#E5E7EB] bg-white text-[#111827]"
              }`}
            >
              {initials}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.04em] text-white uppercase ${
                member.isLead
                  ? "bg-[var(--brand-accent,#145CF2)]"
                  : "bg-[#111827]"
              }`}
            >
              {member.division || "Engineering"}
            </span>
          </div>

          <h3 className="mt-3 text-[16px] leading-[1.3] font-medium tracking-[-0.02em] text-[#111827]">
            {member.name}
          </h3>
          <p className="mt-1 text-[12.5px] font-medium text-[var(--brand-accent,#145CF2)]">
            {member.role}
          </p>
          {member.bio && (
            <p className="mt-2.5 text-[12px] leading-[1.6] text-[#6B7280]">
              {member.bio}
            </p>
          )}
        </div>

        {safeProfiles.length > 0 && (
          <div className="mt-4 border-t border-[#ECEEF2] pt-3">
            <div
              className={
                safeProfiles.length === 1
                  ? "flex"
                  : "grid grid-cols-2 gap-2"
              }
            >
              {safeProfiles.map((profile) => {
                const platform = getSocialPlatformMeta(profile.host);
                return (
                  <a
                    key={profile.href}
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={isClone ? -1 : undefined}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-[8px] bg-[var(--brand-accent,#145CF2)] px-3 py-2 text-[11.5px] font-semibold text-white transition-colors hover:bg-[var(--brand-accent-hover,#0F4CD1)] ${
                      safeProfiles.length === 1 ? "w-1/2" : "w-full min-w-0"
                    }`}
                  >
                    {platform.icon}
                    <span className="truncate">{platform.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

function buildMarqueeSet(members: TeamMemberItem[]): Array<{
  member: TeamMemberItem;
  isPaddingCopy: boolean;
  keySuffix: string;
}> {
  const repeatCount = Math.max(1, Math.ceil(4 / members.length));
  const items: Array<{
    member: TeamMemberItem;
    isPaddingCopy: boolean;
    keySuffix: string;
  }> = [];

  for (let pass = 0; pass < repeatCount; pass += 1) {
    for (const member of members) {
      items.push({
        member,
        isPaddingCopy: pass > 0,
        keySuffix: `p${pass}-${member.id}`,
      });
    }
  }

  return items;
}

/**
 * Auto-sliding horizontal team slider matching JuruKode's Swiss card aesthetic,
 * with smooth left/right edge fades inside the layout container.
 */
export function TeamOrganizationGrid({
  id = "team",
  headingTop,
  headingMuted,
  subtitle,
  members,
}: TeamOrganizationGridProps) {
  if (members.length === 0) {
    return null;
  }

  const marqueeSet = buildMarqueeSet(members);

  return (
    <section
      id={id}
      data-ui="team-organization"
      className="w-full border-t border-[#ECEEF2] bg-[#F3F4F6] py-20"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <TwoLineHeading top={headingTop} muted={headingMuted} />
          <p className="max-w-[340px] text-[12.5px] leading-[1.6] text-[#6B7280] lg:text-right">
            {subtitle}
          </p>
        </div>

        <RevealSection className="mt-10">
          <div
            data-ui="team-marquee"
            style={{ contain: "layout style paint" }}
            className="jk-marquee-viewport relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              data-ui="marquee-fade-left"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#F3F4F6] to-transparent sm:w-16 lg:w-24"
            />
            <div
              aria-hidden="true"
              data-ui="marquee-fade-right"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#F3F4F6] to-transparent sm:w-16 lg:w-24"
            />

            <div className="jk-marquee-track flex w-max items-stretch">
              <div className="flex shrink-0 items-stretch gap-5 pr-5">
                {marqueeSet.map(({ member, isPaddingCopy, keySuffix }) => (
                  <div
                    key={`a-${keySuffix}`}
                    aria-hidden={isPaddingCopy || undefined}
                    className="flex"
                  >
                    <TeamMemberCard
                      member={member}
                      patternSuffix={`a-${keySuffix}`}
                      isClone={isPaddingCopy}
                    />
                  </div>
                ))}
              </div>

              <div
                aria-hidden="true"
                className="flex shrink-0 items-stretch gap-5 pr-5"
              >
                {marqueeSet.map(({ member, keySuffix }) => (
                  <div key={`b-${keySuffix}`} className="flex">
                    <TeamMemberCard
                      member={member}
                      patternSuffix={`b-${keySuffix}`}
                      isClone
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
