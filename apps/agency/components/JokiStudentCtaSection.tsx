import { ArrowUpRight, GraduationCap, ShieldCheck, Zap } from "lucide-react";
import { BrandLogo, WhatsAppIcon } from "@jurukode/ui";

export interface JokiStudentCtaSectionProps {
  jokiUrl: string;
  whatsappHref: string;
}

const GEN_Z_HIGHLIGHTS = [
  {
    icon: Zap,
    title: "Mulai Rp 10rb-an",
    description:
      "Fix bug kilat sampe sistem skripsi fullstack, aman banget buat dompet anak kos.",
  },
  {
    icon: ShieldCheck,
    title: "Privasi Anti Bocor",
    description:
      "Identitas, repo kode, dan file tugas lo 100% aman & rahasia terjaga.",
  },
  {
    icon: GraduationCap,
    title: "Diajarin Alurnya",
    description:
      "Nggak cuma jadi file-nya, tapi dapet briefing santai biar lo pede pas demo dosen.",
  },
] as const;

export function JokiStudentCtaSection({
  jokiUrl,
  whatsappHref,
}: JokiStudentCtaSectionProps) {
  return (
    <section
      aria-labelledby="joki-student-cta-heading"
      className="w-full border-y border-[#ECEEF2] bg-[#F8F9FB] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div
          style={{ ["--brand-accent" as string]: "#4F46E5" }}
          className="relative overflow-hidden rounded-[20px] border border-[#E0E7FF] bg-white p-7 shadow-xs sm:p-10 lg:p-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#4F46E5]/8 blur-3xl"
          />

          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <BrandLogo variant="joki" />
                <span className="rounded-full border border-[#4F46E5]/20 bg-[#EEF2FF] px-3 py-1 text-[10px] font-semibold tracking-[0.05em] text-[#4F46E5] uppercase">
                  Khusus Mahasiswa &amp; Pejuang Skripsi IT
                </span>
              </div>

              <h2
                id="joki-student-cta-heading"
                className="mt-6 text-[28px] leading-[1.18] font-medium tracking-[-0.025em] text-[#111827] sm:text-[36px]"
              >
                Lagi Kepepet Deadline Tugas atau Skripsi Bikin Overthinking?{" "}
                <span className="text-[#4F46E5]">
                  Serahin ke JuruKode Joki Aja!
                </span>
              </h2>

              <p className="mt-4 max-w-[580px] text-[14px] leading-[1.7] text-[#4B5563] sm:text-[15px]">
                Nyari bantuan buat tugas praktikum, web CRUD, mobile app,
                Machine Learning, IoT ESP32, atau aplikasi + naskah skripsi? Di{" "}
                <strong className="font-semibold text-[#111827]">
                  JuruKode Joki
                </strong>{" "}
                semua beres cepat, kodingan bersih anti error pas demo, plus
                dibriefing sampai lo paham pas ditanya dosen.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={jokiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-[8px] bg-[#4F46E5] px-5 py-3 text-[12px] font-semibold tracking-[0.04em] text-white uppercase transition-colors hover:bg-[#4338CA]"
                >
                  <span>Gas Cek Paket Joki</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-[8px] border border-[#D1D5DB] bg-white px-5 py-3 text-[12px] font-semibold tracking-[0.04em] text-[#111827] uppercase transition-colors hover:border-[#4F46E5]/40 hover:bg-[#EEF2FF]/50"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#16A34A]" />
                  <span>Spill Tugasmu di WA</span>
                </a>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-5">
              {GEN_Z_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-[12px] border border-[#ECEEF2] bg-[#FAFAFB] p-4 transition-colors hover:border-[#4F46E5]/30 hover:bg-white"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-[#EEF2FF] text-[#4F46E5]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[13.5px] font-semibold text-[#111827]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-[12px] leading-[1.55] text-[#6B7280]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
