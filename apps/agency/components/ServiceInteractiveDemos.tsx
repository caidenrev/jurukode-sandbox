"use client";

import { useEffect, useRef, useState } from "react";
import { ArchScene } from "@jurukode/ui";
import {
  Activity,
  Bot,
  CheckCircle2,
  Code2,
  Cpu,
  CreditCard,
  Layers,
  RefreshCw,
  Smartphone,
  Webhook,
} from "lucide-react";

type WebsiteTabKey = "landing" | "dashboard" | "sistem-info";
type CleanCodeMode = "sebelum" | "sesudah";

const WEBSITE_TABS: Record<
  WebsiteTabKey,
  {
    label: string;
    title: string;
    metricLabel: string;
    metricValue: string;
    highlights: string[];
  }
> = {
  landing: {
    label: "Landing Page",
    title: "Company Profile & Konversi WhatsApp",
    metricLabel: "Skor Lighthouse",
    metricValue: "98 / 100",
    highlights: [
      "Hero dengan pesan nilai jelas & CTA WhatsApp di atas lipatan",
      "Struktur HTML semantik dan JSON-LD Organization otomatis",
      "Aset gambar ringan serta responsif di perangkat seluler",
    ],
  },
  dashboard: {
    label: "Dashboard",
    title: "Dashboard KPI & Penjualan Harian",
    metricLabel: "Latensi Query",
    metricValue: "< 45 ms",
    highlights: [
      "Grafik omzet cabang, konversi tim sales, dan stok minimum",
      "Filter tanggal dinamis serta ekspor laporan Excel/PDF",
      "Kontrol akses peran pimpinan, finance, dan operasional",
    ],
  },
  "sistem-info": {
    label: "Sistem Info",
    title: "Portal Layanan & Alur Persetujuan",
    metricLabel: "SLA Tracking",
    metricValue: "Real-Time",
    highlights: [
      "Pelacakan status tiket dari pengajuan hingga penyelesaian",
      "Notifikasi status otomatis ke WhatsApp penanggung jawab",
      "Riwayat audit perubahan data tersimpan rapi di PostgreSQL",
    ],
  },
};

const ERP_MODULES = [
  {
    step: 1,
    name: "CRM & Pipeline Penawaran",
    summary: "Catat prospek B2B, buat penawaran PDF bernomor otomatis, dan pantau follow-up tim sales.",
    status: "Aktif • 24 Prospek",
  },
  {
    step: 2,
    name: "Pengadaan & Supplier",
    summary: "Purchase order berjenjang dengan persetujuan manajer serta perbandingan harga vendor.",
    status: "Aktif • 12 PO Berjalan",
  },
  {
    step: 3,
    name: "Gudang Multi-Cabang",
    summary: "Pantau kartu stok real-time, transfer antar gudang, dan notifikasi batas minimum otomatis.",
    status: "Aktif • 8 Gudang Tersinkron",
  },
  {
    step: 4,
    name: "Penagihan & Invoice",
    summary: "Terbitkan faktur otomatis dari surat jalan lengkap dengan pengingat piutang jatuh tempo.",
    status: "Aktif • 98% Tertagih",
  },
  {
    step: 5,
    name: "HR & Operasional Staf",
    summary: "Kelola penugasan tim lapangan, jadwal shift, dan rekap lembur per divisi.",
    status: "Aktif • 64 Karyawan",
  },
  {
    step: 6,
    name: "Laporan Eksekutif",
    summary: "Ringkasan margin kotor, arus kas operasional, dan performa cabang dalam satu tampilan.",
    status: "Aktif • Real-Time",
  },
];

const PAYMENT_CHANNELS = [
  {
    id: "qris",
    label: "QRIS Dinamis",
    amount: "Rp 3.500.000",
    event: "payment.settled",
    latency: "1,2 detik",
  },
  {
    id: "va-bca",
    label: "Virtual Account BCA",
    amount: "Rp 10.000.000",
    event: "va.paid",
    latency: "1,8 detik",
  },
  {
    id: "ewallet",
    label: "E-Wallet Bisnis",
    amount: "Rp 2.500.000",
    event: "ewallet.captured",
    latency: "0,9 detik",
  },
] as const;

const CODE_CHECK_ITEMS = [
  "TypeScript strict end-to-end",
  "Transaksi database atomik",
  "Validasi skema input",
  "Pengujian otomatis",
] as const;

type CheckStatus = "idle" | "running" | "pass";

interface WebhookLogEntry {
  id: string;
  time: string;
  level: "INFO" | "NOTICE";
  message: string;
}

const INITIAL_WEBHOOK_LOGS: WebhookLogEntry[] = [
  {
    id: "init-2",
    time: "09:41:12",
    level: "NOTICE",
    message: "Webhook ganda INV-1041 diabaikan",
  },
  {
    id: "init-1",
    time: "09:41:11",
    level: "INFO",
    message: "QRIS Dinamis lunas INV-1041 Rp 3.500.000",
  },
];

export function CleanCodeComparisonToggle() {
  const [mode, setMode] = useState<CleanCodeMode>("sesudah");
  const [checkStatuses, setCheckStatuses] = useState<CheckStatus[]>(() =>
    CODE_CHECK_ITEMS.map(() => "idle"),
  );
  const [isChecking, setIsChecking] = useState(false);
  const checkTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const timers = checkTimersRef.current;
    return () => {
      timers.forEach(clearTimeout);
    };
  }, []);

  const handleRunChecks = () => {
    if (isChecking) return;
    checkTimersRef.current.forEach(clearTimeout);
    checkTimersRef.current.length = 0;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setCheckStatuses(CODE_CHECK_ITEMS.map(() => "pass"));
      return;
    }

    setIsChecking(true);
    setCheckStatuses(CODE_CHECK_ITEMS.map(() => "idle"));

    CODE_CHECK_ITEMS.forEach((_, index) => {
      const startTimer = setTimeout(() => {
        setCheckStatuses((prev) =>
          prev.map((status, idx) => (idx === index ? "running" : status)),
        );
      }, index * 420);

      const passTimer = setTimeout(() => {
        setCheckStatuses((prev) =>
          prev.map((status, idx) => (idx === index ? "pass" : status)),
        );
      }, index * 420 + 320);

      checkTimersRef.current.push(startTimer, passTimer);
    });

    const doneTimer = setTimeout(() => {
      setIsChecking(false);
    }, CODE_CHECK_ITEMS.length * 420 + 150);
    checkTimersRef.current.push(doneTimer);
  };

  return (
    <div className="rounded-[12px] border border-[#ECEEF2] bg-[#F8F9FB] p-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.06em] text-[var(--brand-accent,#145CF2)] uppercase">
            <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Standar Engineering JuruKode</span>
          </span>
          <h3 className="mt-1 text-[17px] font-medium text-[#111827]">
            Perbandingan Kualitas Arsitektur & Kode
          </h3>
        </div>

        <div
          role="group"
          aria-label="Pilih mode perbandingan kode"
          className="inline-flex rounded-full border border-[#ECEEF2] bg-white p-1"
        >
          <button
            type="button"
            aria-pressed={mode === "sebelum"}
            onClick={() => setMode("sebelum")}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-[11px] font-medium transition-colors ${
              mode === "sebelum"
                ? "bg-[#111827] text-white"
                : "text-[#6B7280] hover:text-[#111827]"
            }`}
          >
            Sebelum
          </button>
          <button
            type="button"
            aria-pressed={mode === "sesudah"}
            onClick={() => setMode("sesudah")}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-[11px] font-medium transition-colors ${
              mode === "sesudah"
                ? "bg-[var(--brand-accent,#145CF2)] text-white"
                : "text-[#6B7280] hover:text-[#111827]"
            }`}
          >
            Sesudah
          </button>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="min-w-0 rounded-[10px] bg-[#0A0B0E] p-4 font-mono text-[11px] leading-[1.65] text-white/90">
          <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-2 text-[10px] text-white/50">
            <span>
              {mode === "sebelum"
                ? "legacy-order-handler.js"
                : "services/order.service.ts"}
            </span>
            <span
              className={
                mode === "sebelum" ? "text-amber-400" : "text-emerald-400"
              }
            >
              {mode === "sebelum" ? "Tanpa Validasi & Tipe" : "Typed & Idempotent"}
            </span>
          </div>
          {mode === "sebelum" ? (
            <pre className="overflow-x-auto text-white/75">{`app.post("/bayar", async (req, res) => {
  // Query SQL langsung tanpa validasi skema
  await db.query("UPDATE orders SET status='paid' WHERE id=" + req.body.id);
  res.send("ok");
});`}</pre>
          ) : (
            <pre className="overflow-x-auto text-blue-200">{`export async function settleInvoice(payload: WebhookInput) {
  const verified = verifySignature(payload.signature, payload.rawBody);
  if (!verified) throw new UnauthorizedError("Signature tidak valid");
  return db.transaction((tx) => markInvoicePaidIdempotent(tx, payload.orderId));
}`}</pre>
          )}
        </div>

        <ArchScene
          mode={mode}
          className="aspect-[420/260] w-full self-center"
        />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-[10px] border border-[#ECEEF2] bg-white p-5">
          <p className="text-[11px] font-semibold tracking-[0.06em] text-[#6B7280] uppercase">
            {mode === "sebelum"
              ? "Risiko Kode Konvensional"
              : "Keunggulan Clean Code JuruKode"}
          </p>
          <ul className="mt-3 space-y-2.5 text-[12px] text-[#374151]">
            {(mode === "sebelum"
              ? [
                  "Rentan error tipe data saat fitur berkembang dan sulit diuji otomatis",
                  "Risiko transaksi ganda atau SQL injection karena input tanpa validasi",
                  "Sulit diserahterimakan ke tim developer internal perusahaan",
                ]
              : [
                  "TypeScript strict end-to-end dengan pemisahan layer bisnis yang jelas",
                  "Validasi skema input, transaksi atomik, dan proteksi webhook idempotent",
                  "Dilengkapi automated test dan dokumentasi serah terima yang rapi",
                ]
            ).map((point) => (
              <li key={point} className="flex items-start gap-2">
                <CheckCircle2
                  className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                    mode === "sebelum"
                      ? "text-[#9CA3AF]"
                      : "text-[var(--brand-accent,#145CF2)]"
                  }`}
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col justify-between rounded-[10px] border border-[#ECEEF2] bg-white p-5">
          <div>
            <p className="text-[12.5px] font-semibold text-[#111827]">
              Standar kode yang bisa dicek.{" "}
              <span className="font-normal text-[#6B7280]">
                TypeScript strict dan pengujian otomatis di setiap proyek.
              </span>
            </p>

            <div className="mt-3 divide-y divide-[#ECEEF2] rounded-[8px] border border-[#ECEEF2]">
              {CODE_CHECK_ITEMS.map((label, index) => {
                const status = checkStatuses[index];
                return (
                  <div
                    key={label}
                    className="flex items-center justify-between gap-3 px-3 py-2 text-[11.5px]"
                  >
                    <span className="text-[#111827]">{label}</span>
                    <span
                      className={`shrink-0 rounded-[6px] px-2 py-0.5 font-mono text-[10.5px] transition-colors ${
                        status === "pass"
                          ? "bg-emerald-50 text-emerald-700"
                          : status === "running"
                            ? "border border-[var(--brand-accent,#145CF2)] text-[var(--brand-accent,#145CF2)]"
                            : "border border-[#ECEEF2] text-[#6B7280]"
                      }`}
                    >
                      {status === "pass"
                        ? "Lulus"
                        : status === "running"
                          ? "Memeriksa"
                          : "Menunggu"}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              disabled={isChecking}
              onClick={handleRunChecks}
              className="cursor-pointer rounded-[8px] bg-[#111827] px-3.5 py-2 text-[11.5px] font-semibold text-white transition-opacity hover:bg-[#1F2937] disabled:cursor-default disabled:opacity-50"
            >
              {isChecking ? "Memeriksa..." : "Jalankan pemeriksaan"}
            </button>
            <span className="text-[11px] text-[#6B7280]">
              Simulasi check CI sebelum rilis.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export interface ServiceInteractiveDemosProps {
  variant: "website" | "erp" | "mobile" | "ai" | "uiux" | "payment";
}

export function ServiceInteractiveDemos({
  variant,
}: ServiceInteractiveDemosProps) {
  const [websiteTab, setWebsiteTab] = useState<WebsiteTabKey>("landing");
  const [erpStep, setErpStep] = useState<number>(1);
  const [aiTrainingCount, setAiTrainingCount] = useState<number>(1);
  const [aiStatus, setAiStatus] = useState<string>(
    "142 dokumen SOP & katalog terindeks siap menjawab pertanyaan.",
  );
  const [paymentId, setPaymentId] = useState<
    (typeof PAYMENT_CHANNELS)[number]["id"]
  >("qris");
  const [mobileSynced, setMobileSynced] = useState<boolean>(true);
  const [webhookLogs, setWebhookLogs] = useState<WebhookLogEntry[]>(
    INITIAL_WEBHOOK_LOGS,
  );
  const [webhookBusy, setWebhookBusy] = useState(false);
  const invoiceCounterRef = useRef(1041);
  const webhookTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const timers = webhookTimersRef.current;
    return () => {
      timers.forEach(clearTimeout);
    };
  }, []);

  if (variant === "website" || variant === "uiux") {
    const active = WEBSITE_TABS[websiteTab];
    return (
      <div className="space-y-6">
        <div className="rounded-[12px] border border-[#ECEEF2] bg-white p-6">
          <div className="flex flex-col justify-between gap-4 border-b border-[#ECEEF2] pb-5 sm:flex-row sm:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.06em] text-[var(--brand-accent,#145CF2)] uppercase">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Simulasi Arsitektur Tampilan</span>
              </span>
              <h3 className="mt-1 text-[18px] font-medium text-[#111827]">
                Pratinjau Mode Produk Web & UI/UX
              </h3>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Pilih mode tampilan web">
              {(Object.keys(WEBSITE_TABS) as WebsiteTabKey[]).map((key) => {
                const isActive = websiteTab === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setWebsiteTab(key)}
                    className={`cursor-pointer rounded-full px-4 py-2 text-[11px] font-medium transition-colors ${
                      isActive
                        ? "bg-[var(--brand-accent,#145CF2)] text-white"
                        : "border border-[#ECEEF2] bg-[#F3F4F6] text-[#374151] hover:border-[#D1D5DB]"
                    }`}
                  >
                    {WEBSITE_TABS[key].label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1.3fr_0.7fr]">
            <div className="rounded-[10px] border border-[#ECEEF2] bg-[#F8F9FB] p-5">
              <p className="text-[14px] font-semibold text-[#111827]">
                {active.title}
              </p>
              <ul className="mt-4 space-y-2.5">
                {active.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[12px] text-[#374151]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--brand-accent,#145CF2)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between rounded-[10px] bg-[var(--brand-accent,#145CF2)] p-5 text-white">
              <span className="text-[11px] font-medium text-white/80">
                {active.metricLabel}
              </span>
              <div className="mt-6">
                <p className="text-[36px] leading-none font-normal tracking-[-0.03em]">
                  {active.metricValue}
                </p>
                <p className="mt-2 text-[11px] text-white/80">
                  Diuji pada perangkat desktop dan seluler sebelum serah terima.
                </p>
              </div>
            </div>
          </div>
        </div>

        <CleanCodeComparisonToggle />
      </div>
    );
  }

  if (variant === "erp") {
    const activeModule =
      ERP_MODULES.find((item) => item.step === erpStep) ?? ERP_MODULES[0];
    return (
      <div className="rounded-[12px] border border-[#ECEEF2] bg-white p-6">
        <div className="flex flex-col justify-between gap-3 border-b border-[#ECEEF2] pb-5 sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.06em] text-[var(--brand-accent,#145CF2)] uppercase">
              <Activity className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Simulasi Stepper 6 Modul ERP</span>
            </span>
            <h3 className="mt-1 text-[18px] font-medium text-[#111827]">
              Pilih Modul 1–6 untuk Melihat Alur Kerja Terpadu
            </h3>
          </div>
          <span className="rounded-full bg-[#F3F4F6] px-3 py-1 text-[11px] font-medium text-[#374151]">
            Modul {activeModule.step} dari 6
          </span>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {ERP_MODULES.map((mod) => {
            const selected = mod.step === activeModule.step;
            return (
              <button
                key={mod.step}
                type="button"
                aria-pressed={selected}
                onClick={() => setErpStep(mod.step)}
                className={`cursor-pointer rounded-[8px] border px-3 py-3 text-left transition-colors ${
                  selected
                    ? "border-[var(--brand-accent,#145CF2)] bg-[var(--brand-accent,#145CF2)] text-white"
                    : "border-[#ECEEF2] bg-[#F8F9FB] text-[#111827] hover:border-[#D1D5DB]"
                }`}
              >
                <span className="block text-[10px] font-semibold opacity-75">
                  Modul 0{mod.step}
                </span>
                <span className="mt-1 block text-[11px] font-medium leading-snug">
                  {mod.name}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex flex-col justify-between gap-4 rounded-[10px] border border-[#ECEEF2] bg-[#F8F9FB] p-5 sm:flex-row sm:items-center">
          <div>
            <h4 className="text-[15px] font-semibold text-[#111827]">
              {activeModule.name}
            </h4>
            <p className="mt-1 max-w-[600px] text-[12px] leading-[1.6] text-[#6B7280]">
              {activeModule.summary}
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-emerald-50 px-3.5 py-1.5 text-[11px] font-semibold text-emerald-700">
            {activeModule.status}
          </span>
        </div>
      </div>
    );
  }

  if (variant === "ai") {
    const handleRetrain = () => {
      const nextCount = aiTrainingCount + 1;
      setAiTrainingCount(nextCount);
      setAiStatus(
        `Pembaruan indeks #${nextCount} selesai: 158 dokumen SOP & katalog terbaru aktif digunakan.`,
      );
    };

    return (
      <div className="rounded-[12px] border border-[#ECEEF2] bg-white p-6">
        <div className="flex flex-col justify-between gap-4 border-b border-[#ECEEF2] pb-5 sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.06em] text-[var(--brand-accent,#145CF2)] uppercase">
              <Bot className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Simulasi AI Knowledge Assistant</span>
            </span>
            <h3 className="mt-1 text-[18px] font-medium text-[#111827]">
              Pembaruan Pengetahuan & Uji Respons RAG
            </h3>
          </div>

          <button
            type="button"
            onClick={handleRetrain}
            className="inline-flex cursor-pointer items-center gap-2 rounded-[6px] bg-[var(--brand-accent,#145CF2)] px-4 py-2.5 text-[11px] font-semibold text-white transition-colors hover:bg-[var(--brand-accent-hover,#0F4CD1)]"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Latih ulang</span>
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-[10px] border border-[#ECEEF2] bg-[#F8F9FB] p-5">
            <div className="flex items-center gap-2 text-[11px] font-semibold text-[#111827]">
              <Cpu className="h-4 w-4 text-[var(--brand-accent,#145CF2)]" aria-hidden="true" />
              <span>Status Vector Index</span>
            </div>
            <p className="mt-2 text-[12px] leading-[1.6] text-[#374151]">
              {aiStatus}
            </p>
            <p className="mt-3 text-[11px] text-[#6B7280]">
              Versi Indeks Aktif: v1.{aiTrainingCount} • Guardrail Sitasi: Aktif
            </p>
          </div>

          <div className="rounded-[10px] bg-[#0A0B0E] p-5 text-white">
            <p className="text-[10px] font-semibold tracking-[0.06em] text-white/50 uppercase">
              Contoh Jawaban Berbasis SOP Internal
            </p>
            <p className="mt-2 text-[12px] text-white/80">
              &ldquo;Berapa estimasi pengiriman pesanan B2B ke area Jawa Timur?&rdquo;
            </p>
            <p className="mt-3 rounded-[8px] bg-white/10 p-3 text-[11px] leading-[1.6] text-blue-100">
              Berdasarkan SOP Logistik Bab 4.2, pengiriman reguler Jawa Timur
              memakan waktu 2–3 hari kerja setelah konfirmasi pelunasan webhook.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "mobile") {
    return (
      <div className="rounded-[12px] border border-[#ECEEF2] bg-white p-6">
        <div className="flex flex-col justify-between gap-4 border-b border-[#ECEEF2] pb-5 sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.06em] text-[var(--brand-accent,#145CF2)] uppercase">
              <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Simulasi Aplikasi Lapangan</span>
            </span>
            <h3 className="mt-1 text-[18px] font-medium text-[#111827]">
              Mode Offline-First & Sinkronisasi Real-Time
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setMobileSynced((prev) => !prev)}
            className="cursor-pointer rounded-full border border-[#ECEEF2] bg-[#F3F4F6] px-4 py-2 text-[11px] font-medium text-[#111827] hover:border-[#D1D5DB]"
          >
            {mobileSynced
              ? "Simulasikan Area Tanpa Sinyal"
              : "Simulasikan Sinyal Pulih & Sinkron"}
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-[10px] border border-[#ECEEF2] bg-[#F8F9FB] p-4">
            <p className="text-[10px] font-semibold text-[#6B7280] uppercase">
              Status Koneksi
            </p>
            <p className="mt-1.5 text-[14px] font-semibold text-[#111827]">
              {mobileSynced ? "Online • Tersinkron" : "Offline • Antrean Lokal"}
            </p>
          </div>
          <div className="rounded-[10px] border border-[#ECEEF2] bg-[#F8F9FB] p-4">
            <p className="text-[10px] font-semibold text-[#6B7280] uppercase">
              Laporan Kunjungan
            </p>
            <p className="mt-1.5 text-[14px] font-semibold text-[#111827]">
              {mobileSynced ? "18 / 18 Terkirim ke Server" : "15 Terkirim • 3 Antre Lokal"}
            </p>
          </div>
          <div className="rounded-[10px] border border-[#ECEEF2] bg-[#F8F9FB] p-4">
            <p className="text-[10px] font-semibold text-[#6B7280] uppercase">
              Validasi Lokasi & Foto
            </p>
            <p className="mt-1.5 text-[14px] font-semibold text-[#111827]">
              Geo-Tag GPS Terkunci
            </p>
          </div>
        </div>
      </div>
    );
  }

  // payment
  const selectedPayment =
    PAYMENT_CHANNELS.find((ch) => ch.id === paymentId) ?? PAYMENT_CHANNELS[0];

  const handleSendWebhook = () => {
    if (webhookBusy) return;
    setWebhookBusy(true);
    invoiceCounterRef.current += 1;
    const inv = `INV-${invoiceCounterRef.current}`;
    const nowTime = new Date().toTimeString().slice(0, 8);

    setWebhookLogs((prev) =>
      [
        {
          id: `${inv}-info`,
          time: nowTime,
          level: "INFO" as const,
          message: `${selectedPayment.label} lunas ${inv} ${selectedPayment.amount}`,
        },
        ...prev,
      ].slice(0, 4),
    );

    const dupTimer = setTimeout(() => {
      const dupTime = new Date().toTimeString().slice(0, 8);
      setWebhookLogs((prev) =>
        [
          {
            id: `${inv}-dup`,
            time: dupTime,
            level: "NOTICE" as const,
            message: `Webhook ganda ${inv} diabaikan`,
          },
          ...prev,
        ].slice(0, 4),
      );
    }, 450);

    const unlockTimer = setTimeout(() => {
      setWebhookBusy(false);
    }, 850);

    webhookTimersRef.current.push(dupTimer, unlockTimer);
  };

  return (
    <div className="rounded-[12px] border border-[#ECEEF2] bg-white p-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[#ECEEF2] pb-5 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.06em] text-[var(--brand-accent,#145CF2)] uppercase">
            <Webhook className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Simulasi Webhook Payment Gateway</span>
          </span>
          <h3 className="mt-1 text-[18px] font-medium text-[#111827]">
            Pembayaran Aman dari Webhook Ganda
          </h3>
          <p className="mt-1 text-[12px] text-[#6B7280]">
            Midtrans dan Xendit bisa mengirim notifikasi dua kali. Tiap invoice hanya diproses sekali.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {PAYMENT_CHANNELS.map((channel) => {
            const active = channel.id === selectedPayment.id;
            return (
              <button
                key={channel.id}
                type="button"
                aria-pressed={active}
                onClick={() => setPaymentId(channel.id)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] font-medium transition-colors ${
                  active
                    ? "bg-[var(--brand-accent,#145CF2)] text-white"
                    : "border border-[#ECEEF2] bg-[#F3F4F6] text-[#374151] hover:border-[#D1D5DB]"
                }`}
              >
                <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{channel.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="min-w-0 rounded-[10px] bg-[#0A0B0E] p-4 font-mono text-[11px] leading-[1.6] text-emerald-300">
          <p className="mb-2 text-[10px] text-white/50">
            POST /api/webhooks/payment • 200 OK ({selectedPayment.latency})
          </p>
          <pre className="overflow-x-auto">{`{
  "event": "${selectedPayment.event}",
  "channel": "${selectedPayment.label}",
  "amount_idr": "${selectedPayment.amount}",
  "signature_verified": true,
  "invoice_status": "PAID"
}`}</pre>
        </div>

        <div className="flex min-w-0 flex-col justify-between rounded-[10px] border border-[#ECEEF2] bg-[#F8F9FB] p-4 sm:p-5">
          <div className="space-y-2">
            {webhookLogs.map((entry) => (
              <div
                key={entry.id}
                className="truncate rounded-[8px] border border-[#ECEEF2] bg-white px-3 py-2 font-mono text-[11px] text-[#111827]"
              >
                <time className="mr-2 text-[#6B7280]">{entry.time}</time>
                <span
                  className={
                    entry.level === "INFO"
                      ? "mr-1.5 font-semibold text-[var(--brand-accent,#145CF2)]"
                      : "mr-1.5 font-semibold text-amber-600"
                  }
                >
                  [{entry.level}]
                </span>
                <span>{entry.message}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={webhookBusy}
              onClick={handleSendWebhook}
              className="cursor-pointer rounded-[8px] bg-[#111827] px-3.5 py-2 text-[11.5px] font-semibold text-white transition-opacity hover:bg-[#1F2937] disabled:cursor-default disabled:opacity-50"
            >
              {webhookBusy ? "Memproses..." : "Kirim webhook"}
            </button>
            <p className="text-[11px] font-semibold text-emerald-700">
              Status: Terverifikasi &amp; Idempotent
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
