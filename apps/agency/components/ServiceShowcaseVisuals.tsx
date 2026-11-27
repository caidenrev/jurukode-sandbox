import Image from "next/image";
import type { ReactNode } from "react";
import {
  Bot,
  CalendarCheck2,
  CheckCircle2,
  Database,
  Lock,
  MapPin,
  MessageSquareText,
  QrCode,
  ShieldCheck,
  Webhook,
} from "lucide-react";

export type ServiceShowcaseVariant =
  | "website"
  | "erp"
  | "mobile"
  | "ai"
  | "api";

function DesktopWindowFrame({
  url,
  children,
  className = "",
}: {
  url: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[12px] border border-[#D1D5DB]/90 bg-white shadow-[0_18px_38px_-14px_rgba(17,24,39,0.14)] ${className}`}
    >
      <div className="flex items-center gap-1.5 border-b border-[#ECEEF2] bg-[#F8FAFC] px-3.5 py-2">
        <span className="h-2 w-2 rounded-full bg-[#EF4444]/80" aria-hidden="true" />
        <span className="h-2 w-2 rounded-full bg-[#F59E0B]/80" aria-hidden="true" />
        <span className="h-2 w-2 rounded-full bg-[#10B981]/80" aria-hidden="true" />
        <span className="ml-2 flex items-center gap-1 truncate rounded-[5px] border border-[#E5E7EB] bg-white px-2.5 py-0.5 text-[9.5px] font-medium text-[#6B7280]">
          <Lock className="h-2.5 w-2.5 shrink-0 text-[#9CA3AF]" aria-hidden="true" />
          <span className="truncate">{url}</span>
        </span>
      </div>
      <div>{children}</div>
    </div>
  );
}

function PhoneDeviceFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[24px] border-[5px] border-[#111827] bg-[#111827] shadow-[0_20px_38px_-12px_rgba(17,24,39,0.22)] ${className}`}
    >
      <div className="flex justify-center bg-[#111827] pb-1.5 pt-1" aria-hidden="true">
        <span className="h-1.5 w-10 rounded-full bg-[#27272A]" />
      </div>
      <div className="overflow-hidden rounded-[17px] bg-white">{children}</div>
    </div>
  );
}

function WebsiteServiceVisual() {
  return (
    <div className="relative flex items-end gap-4 pb-1">
      <DesktopWindowFrame url="jurukode.id — Portal B2B" className="min-w-0 flex-1">
        <div className="bg-white p-4">
          <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-[3px] bg-[#145CF2]" />
              <span className="text-[11px] font-bold text-[#111827]">JuruKode Web</span>
            </div>
            <div className="flex items-center gap-2 text-[9px] font-medium text-[#6B7280]">
              <span>Produk</span>
              <span>Harga</span>
              <span className="rounded bg-[#145CF2] px-2 py-0.5 font-semibold text-white">
                Konsultasi
              </span>
            </div>
          </div>

          <div className="mt-3 rounded-[9px] bg-[#0A0B0E] p-3.5 text-white">
            <span className="text-[8.5px] font-semibold tracking-[0.06em] text-[#60A5FA] uppercase">
              NEXT.JS SSR • CORE WEB VITALS 99
            </span>
            <p className="mt-1 text-[13px] leading-snug font-semibold">
              Website Bisnis &amp; Katalog Order Otomatis
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              <span className="rounded bg-[#145CF2] px-2.5 py-1 text-[9px] font-semibold text-white">
                Order via WhatsApp
              </span>
              <span className="rounded bg-white/10 px-2.5 py-1 text-[9px] font-medium text-[#E5E7EB]">
                LCP 1.1 Detik
              </span>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2">
            {[
              { label: "SEO Score", val: "99 / 100" },
              { label: "Konversi WA", val: "+2,4x" },
              { label: "Uptime SLA", val: "99,9%" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-[7px] border border-[#ECEEF2] bg-[#F8FAFC] p-2"
              >
                <span className="block text-[8.5px] text-[#6B7280]">{stat.label}</span>
                <strong className="mt-0.5 block text-[11px] font-bold text-[#111827]">
                  {stat.val}
                </strong>
              </div>
            ))}
          </div>
        </div>
      </DesktopWindowFrame>

      <PhoneDeviceFrame className="z-10 hidden w-[136px] shrink-0 sm:-ml-10 sm:block">
        <Image
          src="/images/services/ui-mobile-2-client-portal.png"
          alt="Tampilan mobile website dan katalog paket JuruKode"
          width={1080}
          height={1920}
          className="block h-[230px] w-full object-cover object-top"
        />
      </PhoneDeviceFrame>
    </div>
  );
}

function ErpServiceVisual() {
  return (
    <div className="relative flex items-end gap-4 pb-1">
      <DesktopWindowFrame
        url="erp.nusantaralogistik.id"
        className="min-w-0 flex-1"
      >
        <Image
          src="/images/services/ui-laptop-1-erp-dashboard.png"
          alt="Dashboard ERP multi-gudang dan rekonsiliasi QRIS real-time"
          width={2560}
          height={1440}
          className="block h-[258px] w-full object-cover object-top"
        />
      </DesktopWindowFrame>

      <PhoneDeviceFrame className="z-10 hidden w-[144px] shrink-0 sm:-ml-12 sm:block">
        <div className="bg-[#F8FAFC] p-2.5 text-[#111827]">
          <div className="flex items-center justify-between">
            <span className="text-[8.5px] font-bold text-[#145CF2] uppercase">
              ERP Approval
            </span>
            <span className="rounded-full bg-[#ECFDF5] px-1.5 py-0.5 text-[7.5px] font-semibold text-[#047857]">
              Live
            </span>
          </div>
          <div className="mt-2 rounded-[8px] border border-[#E5E7EB] bg-white p-2">
            <span className="block text-[8px] text-[#6B7280]">PO #2048 • Surabaya</span>
            <strong className="mt-0.5 block text-[10.5px] font-bold">
              Rp 48.200.000
            </strong>
            <span className="mt-1 inline-flex items-center gap-1 text-[8px] font-semibold text-[#059669]">
              <CheckCircle2 className="h-2.5 w-2.5" aria-hidden="true" />
              Disetujui Direktur
            </span>
          </div>
          <div className="mt-2 rounded-[8px] bg-[#0A0B0E] p-2 text-white">
            <span className="block text-[8px] text-[#9CA3AF]">Surat Jalan #SJ-881</span>
            <strong className="mt-0.5 block text-[9.5px] font-semibold">
              8 Gudang Tersinkron
            </strong>
          </div>
        </div>
      </PhoneDeviceFrame>
    </div>
  );
}

function MobileServiceVisual() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-5 pb-1 sm:flex-nowrap sm:justify-start sm:gap-7">
      <PhoneDeviceFrame className="w-[184px] shrink-0">
        <div className="bg-[#F8FAFC] p-3 text-[#111827]">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold">JuruKode Fleet</span>
            <span className="rounded-full bg-[#EFF6FF] px-2 py-0.5 text-[8px] font-semibold text-[#145CF2]">
              Online Sync
            </span>
          </div>

          <div className="mt-2.5 rounded-[10px] bg-[#145CF2] p-2.5 text-white">
            <span className="block text-[8px] text-white/80 uppercase">
              Rute Hari Ini • Kurir #04
            </span>
            <strong className="mt-0.5 block text-[12px] font-bold">
              14 / 16 Pengiriman
            </strong>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/25">
              <div className="h-full w-[86%] rounded-full bg-white" />
            </div>
          </div>

          <div className="mt-2.5 space-y-1.5">
            <div className="flex items-center gap-2 rounded-[8px] border border-[#E5E7EB] bg-white p-2">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#145CF2]" aria-hidden="true" />
              <div className="min-w-0">
                <span className="block truncate text-[9px] font-semibold">
                  Check-in GPS Tervalidasi
                </span>
                <span className="block text-[7.5px] text-[#6B7280]">
                  Gudang Kemang • -6.2607
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-[8px] border border-[#E5E7EB] bg-white p-2">
              <CheckCircle2
                className="h-3.5 w-3.5 shrink-0 text-[#059669]"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <span className="block truncate text-[9px] font-semibold">
                  Bukti Foto &amp; Tanda Tangan
                </span>
                <span className="block text-[7.5px] text-[#6B7280]">
                  Tersimpan Mode Offline ✓
                </span>
              </div>
            </div>
          </div>
        </div>
      </PhoneDeviceFrame>

      <PhoneDeviceFrame className="hidden w-[166px] shrink-0 sm:block">
        <Image
          src="/images/services/ui-mobile-1-whatsapp-chat.png"
          alt="Notifikasi resi dan konsultasi aplikasi mobile via WhatsApp"
          width={1080}
          height={1920}
          className="block h-[248px] w-full object-cover object-top"
        />
      </PhoneDeviceFrame>
    </div>
  );
}

function AiWorkflowVisual() {
  return (
    <div data-ui="ai-n8n-workflow" className="relative w-full select-none">
      {/* Desktop n8n-style node & curved bezier workflow canvas directly on #F3F4F6 without enclosing box */}
      <div className="relative hidden h-[300px] w-full sm:block">
        <svg
          viewBox="0 0 760 300"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          {/* Trigger -> AI Agent */}
          <path
            d="M 184 128 C 218 128, 224 128, 258 128"
            stroke="#CBD5E1"
            strokeWidth="2.5"
          />
          <path
            d="M 184 128 C 218 128, 224 128, 258 128"
            stroke="#145CF2"
            strokeWidth="2.5"
            className="jk-workflow-line"
          />

          {/* AI Agent -> Vector DB (bottom-left sub-node) */}
          <path
            d="M 332 174 C 332 204, 294 204, 294 226"
            stroke="#CBD5E1"
            strokeWidth="2"
          />
          <path
            d="M 332 174 C 332 204, 294 204, 294 226"
            stroke="#145CF2"
            strokeWidth="2"
            className="jk-workflow-line"
          />

          {/* AI Agent -> Context Memory (bottom-right sub-node) */}
          <path
            d="M 412 174 C 412 204, 450 204, 450 226"
            stroke="#CBD5E1"
            strokeWidth="2"
          />
          <path
            d="M 412 174 C 412 204, 450 204, 450 226"
            stroke="#145CF2"
            strokeWidth="2"
            className="jk-workflow-line"
          />

          {/* AI Agent -> Auto-Reply WA (top-right branch) */}
          <path
            d="M 484 114 C 520 114, 520 60, 558 60"
            stroke="#CBD5E1"
            strokeWidth="2.5"
          />
          <path
            d="M 484 114 C 520 114, 520 60, 558 60"
            stroke="#10B981"
            strokeWidth="2.5"
            className="jk-workflow-line"
          />

          {/* AI Agent -> Calendar & CRM (bottom-right branch) */}
          <path
            d="M 484 142 C 520 142, 520 198, 558 198"
            stroke="#CBD5E1"
            strokeWidth="2.5"
          />
          <path
            d="M 484 142 C 520 142, 520 198, 558 198"
            stroke="#145CF2"
            strokeWidth="2.5"
            className="jk-workflow-line"
          />

          {/* Connector port dots */}
          <circle cx="184" cy="128" r="4.5" fill="#10B981" />
          <circle cx="258" cy="128" r="4.5" fill="#145CF2" />
          <circle cx="484" cy="114" r="4.5" fill="#10B981" />
          <circle cx="484" cy="142" r="4.5" fill="#145CF2" />
          <circle cx="558" cy="60" r="4.5" fill="#10B981" />
          <circle cx="558" cy="198" r="4.5" fill="#145CF2" />
        </svg>

        {/* Node 1: Trigger */}
        <div
          style={{ left: "1.5%", top: "28%", width: "22.8%" }}
          className="absolute rounded-[11px] border border-[#D1D5DB] bg-white p-3 shadow-sm"
        >
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] bg-[#ECFDF5] text-[#059669]">
              <Webhook className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <span className="block text-[8px] font-bold tracking-[0.06em] text-[#059669] uppercase">
                Trigger
              </span>
              <strong className="block truncate text-[11px] font-semibold text-[#111827]">
                WhatsApp Webhook
              </strong>
            </div>
          </div>
          <p className="mt-1.5 text-[9.5px] leading-snug text-[#6B7280]">
            Pesan &amp; dokumen klien masuk
          </p>
        </div>

        {/* Node 2: AI Agent Center Hub */}
        <div
          style={{ left: "34%", top: "23%", width: "29.7%" }}
          className="absolute rounded-[12px] border-2 border-[#145CF2] bg-white p-3.5 shadow-[0_12px_28px_-10px_rgba(20,92,242,0.22)]"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-[#145CF2] text-white">
                <Bot className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <span className="block text-[8px] font-bold tracking-[0.06em] text-[#145CF2] uppercase">
                  AI Agent • LLM RAG
                </span>
                <strong className="block text-[11.5px] font-bold text-[#111827]">
                  Knowledge Router
                </strong>
              </div>
            </div>
            <span className="h-2 w-2 rounded-full bg-[#10B981]" aria-hidden="true" />
          </div>
          <p className="mt-2 text-[9.5px] leading-snug text-[#4B5563]">
            Membaca SOP internal, cek ketersediaan jadwal, &amp; menyusun jawaban presisi.
          </p>
        </div>

        {/* Sub-node 2a: Vector DB */}
        <div
          style={{ left: "26.5%", top: "75%", width: "22%" }}
          className="absolute flex items-center gap-2 rounded-[10px] border border-[#E5E7EB] bg-white px-2.5 py-2 shadow-sm"
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] bg-[#EFF6FF] text-[#145CF2]">
            <Database className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <strong className="block truncate text-[10px] font-semibold text-[#111827]">
              Vector DB
            </strong>
            <span className="block truncate text-[8.5px] text-[#6B7280]">
              SOP &amp; Katalog PDF
            </span>
          </div>
        </div>

        {/* Sub-node 2b: Memory */}
        <div
          style={{ left: "51%", top: "75%", width: "22%" }}
          className="absolute flex items-center gap-2 rounded-[10px] border border-[#E5E7EB] bg-white px-2.5 py-2 shadow-sm"
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] bg-[#F3F4F6] text-[#374151]">
            <Bot className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <strong className="block truncate text-[10px] font-semibold text-[#111827]">
              Context Memory
            </strong>
            <span className="block truncate text-[8.5px] text-[#6B7280]">
              Sesi Multi-Turn
            </span>
          </div>
        </div>

        {/* Node 3a: Auto-Reply Branch */}
        <div
          style={{ left: "73.5%", top: "6%", width: "25%" }}
          className="absolute rounded-[11px] border border-[#D1FAE5] bg-white p-3 shadow-sm"
        >
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] bg-[#ECFDF5] text-[#059669]">
              <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <span className="block text-[8px] font-bold text-[#059669] uppercase">
                Auto-Reply
              </span>
              <strong className="block truncate text-[10.5px] font-semibold text-[#111827]">
                Balas WA Instan
              </strong>
            </div>
          </div>
          <p className="mt-1.5 text-[9px] text-[#4B5563]">
            74% pertanyaan berulang selesai &lt; 2 dtk
          </p>
        </div>

        {/* Node 3b: Calendar & CRM Branch */}
        <div
          style={{ left: "73.5%", top: "53%", width: "25%" }}
          className="absolute rounded-[11px] border border-[#DBEAFE] bg-white p-3 shadow-sm"
        >
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] bg-[#EFF6FF] text-[#145CF2]">
              <CalendarCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <span className="block text-[8px] font-bold text-[#145CF2] uppercase">
                Action
              </span>
              <strong className="block truncate text-[10.5px] font-semibold text-[#111827]">
                Booking &amp; CRM
              </strong>
            </div>
          </div>
          <p className="mt-1.5 text-[9px] text-[#4B5563]">
            Sinkron jadwal &amp; eskalasi tim admin
          </p>
        </div>
      </div>

      {/* Mobile vertical n8n node & curved SVG fork flow (zero enclosing box) */}
      <div className="flex flex-col items-stretch sm:hidden">
        <div className="rounded-[11px] border border-[#D1D5DB] bg-white p-3 shadow-sm">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] bg-[#ECFDF5] text-[#059669]">
              <Webhook className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <span className="block text-[8.5px] font-bold tracking-[0.06em] text-[#059669] uppercase">
                01 Trigger • WhatsApp Webhook
              </span>
              <p className="mt-0.5 text-[11px] font-semibold text-[#111827]">
                Pesan &amp; dokumen klien masuk real-time
              </p>
            </div>
          </div>
        </div>

        <svg
          viewBox="0 0 320 32"
          fill="none"
          className="pointer-events-none block h-[32px] w-full"
          aria-hidden="true"
        >
          <path d="M 160 0 L 160 32" stroke="#CBD5E1" strokeWidth="2.5" />
          <path
            d="M 160 0 L 160 32"
            stroke="#145CF2"
            strokeWidth="2.5"
            className="jk-workflow-line"
          />
          <circle cx="160" cy="3" r="4" fill="#10B981" />
          <circle cx="160" cy="29" r="4" fill="#145CF2" />
        </svg>

        <div className="rounded-[12px] border-2 border-[#145CF2] bg-white p-3.5 shadow-[0_10px_24px_-10px_rgba(20,92,242,0.22)]">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-[#145CF2] text-white">
                <Bot className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="block text-[8.5px] font-bold tracking-[0.06em] text-[#145CF2] uppercase">
                  02 AI Knowledge Agent • LLM RAG
                </span>
                <p className="mt-0.5 text-[11.5px] font-bold text-[#111827]">
                  Cocokkan SOP, Vector DB &amp; Jadwal
                </p>
              </div>
            </div>
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#10B981]" aria-hidden="true" />
          </div>
        </div>

        <svg
          viewBox="0 0 320 40"
          fill="none"
          className="pointer-events-none block h-[40px] w-full"
          aria-hidden="true"
        >
          <path
            d="M 160 0 C 160 20, 78 16, 78 40"
            stroke="#CBD5E1"
            strokeWidth="2.5"
          />
          <path
            d="M 160 0 C 160 20, 78 16, 78 40"
            stroke="#10B981"
            strokeWidth="2.5"
            className="jk-workflow-line"
          />
          <path
            d="M 160 0 C 160 20, 242 16, 242 40"
            stroke="#CBD5E1"
            strokeWidth="2.5"
          />
          <path
            d="M 160 0 C 160 20, 242 16, 242 40"
            stroke="#145CF2"
            strokeWidth="2.5"
            className="jk-workflow-line"
          />
          <circle cx="160" cy="3" r="4" fill="#145CF2" />
          <circle cx="78" cy="37" r="4" fill="#10B981" />
          <circle cx="242" cy="37" r="4" fill="#145CF2" />
        </svg>

        <div className="grid w-full grid-cols-2 gap-2.5">
          <div className="rounded-[11px] border border-[#D1FAE5] bg-white p-2.5 shadow-sm">
            <div className="flex items-center gap-1.5">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] bg-[#ECFDF5] text-[#059669]">
                <MessageSquareText className="h-3 w-3" aria-hidden="true" />
              </span>
              <span className="text-[8.5px] font-bold text-[#059669] uppercase">
                Auto-Reply
              </span>
            </div>
            <p className="mt-1.5 text-[10.5px] font-semibold text-[#111827]">
              74% chat terjawab &lt; 2 dtk
            </p>
          </div>
          <div className="rounded-[11px] border border-[#DBEAFE] bg-white p-2.5 shadow-sm">
            <div className="flex items-center gap-1.5">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] bg-[#EFF6FF] text-[#145CF2]">
                <CalendarCheck2 className="h-3 w-3" aria-hidden="true" />
              </span>
              <span className="text-[8.5px] font-bold text-[#145CF2] uppercase">
                Booking CRM
              </span>
            </div>
            <p className="mt-1.5 text-[10.5px] font-semibold text-[#111827]">
              Eskalasi &amp; jadwal otomatis
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ApiIntegrationVisual() {
  return (
    <div className="relative flex items-end gap-4 pb-1">
      <DesktopWindowFrame
        url="api.jurukode.id/v1/webhooks/midtrans"
        className="min-w-0 flex-1"
      >
        <div className="bg-[#0A0B0E] p-4 font-mono text-[10.5px] leading-[1.6] text-[#E5E7EB]">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <span className="text-[#93C5FD]">POST /v1/webhooks/settlement</span>
            <span className="rounded-full bg-[#10B981]/20 px-2 py-0.5 font-sans text-[9px] font-semibold text-[#34D399]">
              200 OK • 38ms
            </span>
          </div>
          <pre className="mt-2.5 overflow-x-auto text-[10px] text-[#CBD5E1]">
{`{
  "order_id": "INV-JK-2026-0842",
  "payment_type": "qris_dynamic",
  "gross_amount": 2450000,
  "status": "settlement",
  "signature_verified": true
}`}
          </pre>
          <div className="mt-3 flex items-center gap-2 border-t border-white/10 pt-2.5 font-sans text-[9.5px] text-[#9CA3AF]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#34D399]" aria-hidden="true" />
            <span>Idempotent lock &amp; HMAC-SHA512 signature verified</span>
          </div>
        </div>
      </DesktopWindowFrame>

      <PhoneDeviceFrame className="z-10 hidden w-[144px] shrink-0 sm:-ml-10 sm:block">
        <div className="bg-white p-3 text-center text-[#111827]">
          <span className="text-[8.5px] font-bold tracking-[0.06em] text-[#145CF2] uppercase">
            QRIS Otomatis
          </span>
          <div className="mx-auto mt-2 flex h-16 w-16 items-center justify-center rounded-[10px] border border-[#E5E7EB] bg-[#F8FAFC] text-[#111827]">
            <QrCode className="h-11 w-11" aria-hidden="true" />
          </div>
          <strong className="mt-2 block text-[12px] font-bold">
            Rp 2.450.000
          </strong>
          <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2 py-0.5 text-[8px] font-semibold text-[#047857]">
            <CheckCircle2 className="h-2.5 w-2.5" aria-hidden="true" />
            Lunas Real-Time
          </span>
        </div>
      </PhoneDeviceFrame>
    </div>
  );
}

/**
 * Renders device-framed product previews and a box-free n8n-style AI workflow
 * diagram for the `ServicesExplorer` tabs on the B2B homepage.
 */
export function ServiceShowcaseVisuals({
  variant,
}: {
  variant: ServiceShowcaseVariant;
}) {
  switch (variant) {
    case "website":
      return <WebsiteServiceVisual />;
    case "erp":
      return <ErpServiceVisual />;
    case "mobile":
      return <MobileServiceVisual />;
    case "ai":
      return <AiWorkflowVisual />;
    case "api":
      return <ApiIntegrationVisual />;
  }
}
