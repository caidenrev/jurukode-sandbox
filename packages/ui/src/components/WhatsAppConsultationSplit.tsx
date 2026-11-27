"use client";

import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";
import { buildWhatsAppUrl } from "@jurukode/seo";
import type { ContactInfoItem } from "../types";
import { WhatsAppIcon } from "./WhatsAppIcon";

export interface WhatsAppConsultationSplitProps {
  id?: string;
  heading: string;
  subtitle: string;
  whatsappPhone?: string;
  brandName: string;
  contactItems: ContactInfoItem[];
  serviceOptions: string[];
  formTitle?: string;
  ctaLabel?: string;
}

function getDefaultContactIcon(index: number) {
  switch (index) {
    case 0:
      return <Phone className="h-4 w-4 text-white/90" aria-hidden="true" />;
    case 1:
      return <Mail className="h-4 w-4 text-white/90" aria-hidden="true" />;
    case 2:
      return <Clock className="h-4 w-4 text-white/90" aria-hidden="true" />;
    default:
      return <MapPin className="h-4 w-4 text-white/90" aria-hidden="true" />;
  }
}

/**
 * Split WhatsApp Consultation section matching the reference Contact band.
 * Left accent panel shows contact info; right white card builds a live
 * `https://wa.me/...` deep link with zero backend submission.
 */
export function WhatsAppConsultationSplit({
  id = "contact",
  heading,
  subtitle,
  whatsappPhone,
  brandName,
  contactItems,
  serviceOptions,
  formTitle = "Detail Konsultasi Gratis",
  ctaLabel = "Kirim via WhatsApp",
}: WhatsAppConsultationSplitProps) {
  const [fullName, setFullName] = useState("");
  const [selectedService, setSelectedService] = useState(
    serviceOptions[0] ?? "",
  );
  const [notes, setNotes] = useState("");

  const whatsappHref = useMemo(() => {
    const lines = [
      `Halo ${brandName}, saya ingin konsultasi gratis.`,
      fullName.trim() ? `Nama: ${fullName.trim()}` : null,
      selectedService.trim() ? `Layanan: ${selectedService.trim()}` : null,
      notes.trim() ? `Catatan: ${notes.trim()}` : null,
    ].filter((line): line is string => Boolean(line));

    return buildWhatsAppUrl({
      phone: whatsappPhone,
      brandName,
      intent: "konsultasi",
      customText: lines.join("\n"),
    });
  }, [brandName, fullName, notes, selectedService, whatsappPhone]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (typeof window !== "undefined") {
      window.open(whatsappHref, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section
      id={id}
      data-ui="contact-section"
      className="grid w-full grid-cols-1 lg:grid-cols-2"
    >
      <div className="flex items-center justify-end bg-[var(--brand-accent,#145CF2)] px-6 py-16 text-white lg:px-14 lg:py-20">
        <div className="w-full max-w-[530px]">
          <h2 className="text-[36px] leading-[1.12] font-normal tracking-[-0.03em] text-white">
            {heading}
          </h2>
          <p className="mt-3 max-w-[340px] text-[12px] leading-[1.6] text-white/80">
            {subtitle}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-7 rounded-[12px] border border-white/10 bg-white/12 p-6 sm:grid-cols-2">
            {contactItems.map((item, idx) => (
              <div key={item.label}>
                <div>{item.icon ?? getDefaultContactIcon(idx)}</div>
                <p className="mt-2.5 text-[12px] font-medium text-white">
                  {item.label}
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    className="mt-0.5 block text-[11px] leading-[1.45] text-white/80 hover:text-white hover:underline"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="mt-0.5 text-[11px] leading-[1.45] text-white/75">
                    {item.value}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-start bg-[#F3F4F6] px-6 py-16 lg:px-14 lg:py-20">
        <div className="w-full max-w-[530px] rounded-[12px] border border-[#ECEEF2] bg-white p-7">
          <h3 className="text-[17px] font-medium text-[#111827]">
            {formTitle}
          </h3>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="wa-full-name"
                  className="mb-1.5 block text-[10px] font-medium text-[#6B7280]"
                >
                  Nama Lengkap
                </label>
                <input
                  id="wa-full-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="cth. Budi Santoso"
                  className="w-full rounded-[6px] border border-[#E5E7EB] bg-white px-3 py-2.5 text-[11px] text-[#111827] placeholder:text-[#9CA3AF] focus:border-[var(--brand-accent,#145CF2)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="wa-service"
                  className="mb-1.5 block text-[10px] font-medium text-[#6B7280]"
                >
                  Layanan yang Dibutuhkan
                </label>
                <select
                  id="wa-service"
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full rounded-[6px] border border-[#E5E7EB] bg-white px-3 py-2.5 text-[11px] text-[#111827] focus:border-[var(--brand-accent,#145CF2)] focus:outline-none"
                >
                  {serviceOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="wa-notes"
                className="mb-1.5 block text-[10px] font-medium text-[#6B7280]"
              >
                Catatan Kebutuhan
              </label>
              <textarea
                id="wa-notes"
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ceritakan singkat kebutuhan sistem, fitur utama, atau target waktu Anda..."
                className="w-full resize-none rounded-[6px] border border-[#E5E7EB] bg-white px-3 py-2.5 text-[11px] text-[#111827] placeholder:text-[#9CA3AF] focus:border-[var(--brand-accent,#145CF2)] focus:outline-none"
              />
            </div>

            <div className="flex justify-end pt-1">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-[4px] bg-[var(--brand-accent,#145CF2)] px-7 py-3 text-[10px] font-semibold tracking-[0.06em] text-white uppercase transition-colors hover:bg-[var(--brand-accent-hover,#0F4CD1)]"
              >
                <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                <span>{ctaLabel}</span>
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
