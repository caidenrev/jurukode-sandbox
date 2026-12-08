"use client";

import { useState, type ReactNode } from "react";
import {
  ArrowRight,
  BrainCircuit,
  Check,
  Clock,
  Code2,
  Cpu,
  Globe,
  GraduationCap,
  Palette,
  ShieldCheck,
  Smartphone,
  Wrench,
} from "lucide-react";
import { buildWhatsAppUrl } from "@jurukode/seo";
import { formatIdr, WhatsAppIcon } from "@jurukode/ui";

export interface JokiEstimatorTask {
  id: string;
  label: string;
  min: number;
  max: number;
  turnaround: string;
  icon: ReactNode;
}

export interface JokiEstimatorUrgency {
  id: string;
  label: string;
  multiplier: number;
  badge: string;
  overrideTurnaround: string | null;
}

export interface JokiEstimatorAddon {
  id: string;
  label: string;
  cost: number;
  costLabel: string;
}

export const TASK_OPTIONS: readonly JokiEstimatorTask[] = [
  {
    id: "fix-bug",
    label: "Fix Bug & Error",
    min: 10_000,
    max: 50_000,
    turnaround: "2–24 jam",
    icon: <Wrench className="h-4 w-4 shrink-0" aria-hidden="true" />,
  },
  {
    id: "praktikum",
    label: "Tugas Praktikum / Coding",
    min: 50_000,
    max: 200_000,
    turnaround: "1–2 hari",
    icon: <Code2 className="h-4 w-4 shrink-0" aria-hidden="true" />,
  },
  {
    id: "web",
    label: "Website & Web CRUD",
    min: 300_000,
    max: 800_000,
    turnaround: "3–7 hari",
    icon: <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />,
  },
  {
    id: "mobile",
    label: "Aplikasi Mobile Flutter",
    min: 400_000,
    max: 1_200_000,
    turnaround: "4–10 hari",
    icon: <Smartphone className="h-4 w-4 shrink-0" aria-hidden="true" />,
  },
  {
    id: "ml",
    label: "Machine Learning & AI",
    min: 350_000,
    max: 1_500_000,
    turnaround: "3–10 hari",
    icon: <BrainCircuit className="h-4 w-4 shrink-0" aria-hidden="true" />,
  },
  {
    id: "iot",
    label: "IoT & ESP32 / Arduino",
    min: 250_000,
    max: 900_000,
    turnaround: "3–7 hari",
    icon: <Cpu className="h-4 w-4 shrink-0" aria-hidden="true" />,
  },
  {
    id: "skripsi",
    label: "Skripsi & TA IT (BAB 1–5)",
    min: 500_000,
    max: 3_600_000,
    turnaround: "5–14 hari",
    icon: <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />,
  },
  {
    id: "diagram",
    label: "UML, ERD & UI/UX Figma",
    min: 50_000,
    max: 300_000,
    turnaround: "1–3 hari",
    icon: <Palette className="h-4 w-4 shrink-0" aria-hidden="true" />,
  },
];

export const URGENCY_OPTIONS: readonly JokiEstimatorUrgency[] = [
  {
    id: "santai",
    label: "Santai (> 5 hari)",
    multiplier: 1,
    badge: "Tarif Normal",
    overrideTurnaround: null,
  },
  {
    id: "normal",
    label: "Normal (2–4 hari)",
    multiplier: 1.15,
    badge: "Prioritas",
    overrideTurnaround: "2–4 hari",
  },
  {
    id: "ekspres",
    label: "Ekspres (< 24 jam)",
    multiplier: 1.35,
    badge: "Kebut Deadline",
    overrideTurnaround: "≤ 24 jam",
  },
];

export const ADDON_OPTIONS: readonly JokiEstimatorAddon[] = [
  {
    id: "briefing",
    label: "Briefing Paham Kode & Alur Sidang",
    cost: 0,
    costLabel: "Gratis",
  },
  {
    id: "panduan",
    label: "Video Demo & Panduan Run di Laptop",
    cost: 0,
    costLabel: "Gratis",
  },
  {
    id: "deploy",
    label: "Setup Domain / Hosting / Deploy",
    cost: 75_000,
    costLabel: "+Rp 75rb",
  },
  {
    id: "dokumen",
    label: "Dokumentasi PDF + Diagram UML/ERD",
    cost: 100_000,
    costLabel: "+Rp 100rb",
  },
];

export function roundToFiveThousand(amount: number): number {
  return Math.round(amount / 5_000) * 5_000;
}

export interface JokiEstimatorSectionProps {
  whatsappPhone: string;
  brandName: string;
}

/**
 * Interactive quick-estimate calculator helping students gauge cost, turnaround,
 * and prefill a concise WhatsApp brief in one click.
 */
export function JokiEstimatorSection({
  whatsappPhone,
  brandName,
}: JokiEstimatorSectionProps) {
  const [selectedTaskId, setSelectedTaskId] = useState<string>("web");
  const [selectedUrgencyId, setSelectedUrgencyId] = useState<string>("santai");
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([
    "briefing",
    "panduan",
  ]);

  const activeTask =
    TASK_OPTIONS.find((item) => item.id === selectedTaskId) ?? TASK_OPTIONS[0]!;
  const activeUrgency =
    URGENCY_OPTIONS.find((item) => item.id === selectedUrgencyId) ??
    URGENCY_OPTIONS[0]!;
  const activeAddons = ADDON_OPTIONS.filter((item) =>
    selectedAddonIds.includes(item.id),
  );

  const addonsCost = activeAddons.reduce((sum, item) => sum + item.cost, 0);
  const estimatedMin = roundToFiveThousand(
    activeTask.min * activeUrgency.multiplier + addonsCost,
  );
  const estimatedMax = roundToFiveThousand(
    activeTask.max * activeUrgency.multiplier + addonsCost,
  );
  const estimatedTurnaround =
    activeUrgency.overrideTurnaround ?? activeTask.turnaround;

  function toggleAddon(id: string) {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  const addonSummary =
    activeAddons.length > 0
      ? activeAddons.map((item) => item.label).join(", ")
      : "Standar tanpa tambahan";

  const whatsappHref = buildWhatsAppUrl({
    phone: whatsappPhone,
    brandName,
    intent: "konsultasi",
    customText: [
      `Halo ${brandName}, saya mau konsultasi estimasi tugas:`,
      `- Jenis Tugas: ${activeTask.label}`,
      `- Target Deadline: ${activeUrgency.label}`,
      `- Opsi Tambahan: ${addonSummary}`,
      `- Estimasi di Web: ${formatIdr(estimatedMin)} – ${formatIdr(estimatedMax)} (${estimatedTurnaround})`,
      "Berikut saya kirimkan detail brief/soalnya.",
    ].join("\n"),
  });

  return (
    <section
      id="estimasi"
      data-ui="joki-estimator"
      className="w-full bg-white py-20"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <h2 className="text-[36px] leading-[1.12] font-normal tracking-[-0.03em] text-[#111827]">
            Kalkulator Estimasi
            <br />
            <span className="text-[#6B7280]">Cek Biaya &amp; Deadline Tugas</span>
          </h2>
          <p className="max-w-[360px] text-[12.5px] leading-[1.6] text-[#6B7280] lg:text-right">
            Pilih bidang tugas, tenggat waktu, dan kebutuhan pendampingan untuk
            melihat perkiraan tarif sebelum chat admin WhatsApp.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[1.25fr_0.95fr]">
          {/* Left: Interactive Controls */}
          <div className="rounded-[14px] border border-[#ECEEF2] bg-[#FAFAFB] p-6 sm:p-7">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.06em] text-[#6B7280] uppercase">
                1. Pilih Jenis Tugas atau Proyek
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {TASK_OPTIONS.map((task) => {
                  const isActive = task.id === activeTask.id;
                  return (
                    <button
                      key={task.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedTaskId(task.id)}
                      className={`flex cursor-pointer items-center justify-between gap-3 rounded-[10px] border px-3.5 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-accent,#4F46E5)] ${
                        isActive
                          ? "border-[var(--brand-accent,#4F46E5)] bg-white text-[#111827] ring-1 ring-[var(--brand-accent,#4F46E5)]/25"
                          : "border-[#ECEEF2] bg-white/80 text-[#374151] hover:border-[#D1D5DB] hover:bg-white"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span
                          className={
                            isActive
                              ? "text-[var(--brand-accent,#4F46E5)]"
                              : "text-[#6B7280]"
                          }
                        >
                          {task.icon}
                        </span>
                        <span className="truncate text-[12.5px] font-medium">
                          {task.label}
                        </span>
                      </span>
                      <span className="shrink-0 text-[10.5px] font-medium text-[#6B7280] tabular-nums">
                        {formatIdr(task.min).replace(",00", "")}+
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6">
              <p className="text-[11px] font-semibold tracking-[0.06em] text-[#6B7280] uppercase">
                2. Target Deadline Pengerjaan
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {URGENCY_OPTIONS.map((urgency) => {
                  const isActive = urgency.id === activeUrgency.id;
                  return (
                    <button
                      key={urgency.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedUrgencyId(urgency.id)}
                      className={`flex cursor-pointer flex-col justify-between gap-1 rounded-[10px] border px-3.5 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-accent,#4F46E5)] ${
                        isActive
                          ? "border-[var(--brand-accent,#4F46E5)] bg-white ring-1 ring-[var(--brand-accent,#4F46E5)]/25"
                          : "border-[#ECEEF2] bg-white/80 hover:border-[#D1D5DB] hover:bg-white"
                      }`}
                    >
                      <span
                        className={`text-[10px] font-semibold tracking-[0.04em] uppercase ${
                          isActive
                            ? "text-[var(--brand-accent,#4F46E5)]"
                            : "text-[#6B7280]"
                        }`}
                      >
                        {urgency.badge}
                      </span>
                      <span className="text-[12.5px] font-medium text-[#111827]">
                        {urgency.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6">
              <p className="text-[11px] font-semibold tracking-[0.06em] text-[#6B7280] uppercase">
                3. Opsi Tambahan &amp; Pendampingan
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {ADDON_OPTIONS.map((addon) => {
                  const isSelected = selectedAddonIds.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => toggleAddon(addon.id)}
                      className={`flex cursor-pointer items-center justify-between gap-2.5 rounded-[10px] border px-3.5 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-accent,#4F46E5)] ${
                        isSelected
                          ? "border-[var(--brand-accent,#4F46E5)] bg-white text-[#111827]"
                          : "border-[#ECEEF2] bg-white/80 text-[#4B5563] hover:border-[#D1D5DB] hover:bg-white"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <span
                          aria-hidden="true"
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border ${
                            isSelected
                              ? "border-[var(--brand-accent,#4F46E5)] bg-[var(--brand-accent,#4F46E5)] text-white"
                              : "border-[#D1D5DB] bg-white"
                          }`}
                        >
                          {isSelected ? <Check className="h-3 w-3" /> : null}
                        </span>
                        <span className="truncate text-[12px] font-medium">
                          {addon.label}
                        </span>
                      </span>
                      <span
                        className={`shrink-0 text-[10.5px] font-semibold ${
                          addon.cost === 0
                            ? "text-emerald-600"
                            : "text-[#4B5563]"
                        }`}
                      >
                        {addon.costLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Live Estimate Summary */}
          <aside className="flex flex-col justify-between rounded-[14px] bg-[#111827] p-6 text-white sm:p-7">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[10.5px] font-medium text-white/90">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  Estimasi {estimatedTurnaround}
                </span>
                <span className="text-[11px] font-medium text-white/60">
                  Tanpa DP di web
                </span>
              </div>

              <p className="mt-6 text-[11px] font-semibold tracking-[0.06em] text-white/65 uppercase">
                Perkiraan Biaya Pengerjaan
              </p>
              <p
                data-ui="estimator-price-range"
                className="mt-2 text-[28px] leading-tight font-medium tracking-[-0.02em] text-white tabular-nums sm:text-[32px]"
              >
                {formatIdr(estimatedMin)} – {formatIdr(estimatedMax)}
              </p>
              <p className="mt-2 text-[12px] leading-[1.6] text-white/70">
                Tarif final ditentukan sesuai tingkat kesulitan soal, jumlah
                fitur, atau revisi modul saat Anda kirim brief ke WhatsApp.
              </p>

              <div className="mt-6 space-y-2.5 border-t border-white/12 pt-5 text-[12px]">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/65">Bidang Tugas</span>
                  <span className="font-medium text-white">
                    {activeTask.label}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/65">Target Selesai</span>
                  <span className="font-medium text-white">
                    {activeUrgency.label}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/65">Tambahan Terpilih</span>
                  <span className="font-medium text-white">
                    {activeAddons.length} opsi
                  </span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-2 rounded-[10px] border border-white/10 bg-white/6 p-3.5 text-[11.5px] text-white/85 sm:grid-cols-2">
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck
                    className="h-4 w-4 shrink-0 text-[#818CF8]"
                    aria-hidden="true"
                  />
                  Privasi 100% Terjaga
                </span>
                <span className="inline-flex items-center gap-2">
                  <Check
                    className="h-4 w-4 shrink-0 text-[#34D399]"
                    aria-hidden="true"
                  />
                  Revisi Catatan Dosen
                </span>
              </div>
            </div>

            <div className="mt-7 space-y-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-[8px] bg-[var(--brand-accent,#4F46E5)] px-5 py-3.5 text-[12px] font-semibold tracking-[0.04em] text-white uppercase transition-colors hover:bg-[var(--brand-accent-hover,#4338CA)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Kirim Estimasi ke WhatsApp</span>
              </a>
              <a
                href="#harga"
                className="inline-flex w-full items-center justify-center gap-1.5 text-[11.5px] font-medium text-white/75 transition-colors hover:text-white"
              >
                <span>Lihat daftar lengkap 44 paket harga</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
