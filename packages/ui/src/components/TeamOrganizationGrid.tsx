import { ArrowUpRight } from "lucide-react";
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

function TeamMemberCard({
  member,
  patternSuffix,
  isClone = false,
}: {
  member: TeamMemberItem;
  patternSuffix: string;
  isClone?: boolean;
}) {
  const safeProfile = parseSafeHttpUrl(member.linkedinUrl);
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
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.04em] text-white uppercase ${
                member.isLead
                  ? "bg-[var(--brand-accent,#145CF2)]"
                  : "bg-[#111827]"
              }`}
            >
              {member.division || "Engineering"}
            </span>
            {member.isLead && (
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold tracking-[0.04em] text-[var(--brand-accent,#145CF2)] uppercase">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[var(--brand-accent,#145CF2)]"
                />
                Inti
              </span>
            )}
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

        {safeProfile && (
          <div className="mt-4 border-t border-[#ECEEF2] pt-3">
            <a
              href={safeProfile.href}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={isClone ? -1 : undefined}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#111827] transition-colors hover:text-[var(--brand-accent,#145CF2)]"
            >
              <span>Lihat Profil ({safeProfile.host})</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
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
