import { ArrowUpRight } from "lucide-react";
import { BrandLogo, WhatsAppIcon } from "@jurukode/ui";

export interface JokiStudentCtaSectionProps {
  jokiUrl: string;
  whatsappHref: string;
}

const GEN_Z_HIGHLIGHTS = [
  {
    index: "01",
    title: "Mulai Rp 10rb-an",
    description:
      "Fix bug kilat sampe sistem skripsi fullstack, aman banget buat dompet anak kos.",
  },
  {
    index: "02",
    title: "Privasi Anti Bocor",
    description:
      "Identitas, repo kode, dan file tugas lo 100% aman & rahasia terjaga.",
  },
  {
    index: "03",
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
          className="relative overflow-hidden rounded-[16px] border border-[#E5E7EB] bg-white p-7 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <BrandLogo variant="joki" />
                <span className="rounded-full border border-[#E5E7EB] bg-[#F9FAFB] px-3 py-1 text-[10px] font-medium tracking-[0.06em] text-[#4B5563] uppercase">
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

              <p className="mt-4 max-w-[560px] text-[14px] leading-[1.7] text-[#4B5563] sm:text-[15px]">
                Nyari bantuan buat tugas praktikum, web CRUD, mobile app,
                Machine Learning, IoT ESP32, atau aplikasi + naskah skripsi? Di{" "}
                <strong className="font-semibold text-[#111827]">
                  JuruKode Joki
                </strong>{" "}
                semua beres cepat, kodingan bersih anti error pas demo, plus
                dibriefing sampai lo paham pas ditanya dosen.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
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
                  className="inline-flex items-center justify-center gap-2 rounded-[8px] border border-[#E5E7EB] bg-white px-5 py-3 text-[12px] font-semibold tracking-[0.04em] text-[#111827] uppercase transition-colors hover:border-[#D1D5DB] hover:bg-[#F9FAFB]"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#16A34A]" />
                  <span>Spill Tugasmu di WA</span>
                </a>
              </div>
            </div>

            <div className="border-t border-[#ECEEF2] pt-7 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <dl className="divide-y divide-[#ECEEF2]">
                {GEN_Z_HIGHLIGHTS.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-baseline gap-4 py-5 first:pt-0 last:pb-0"
                  >
                    <span className="shrink-0 font-mono text-[11px] font-medium tracking-[0.04em] text-[#9CA3AF] tabular-nums">
                      {item.index}
                    </span>
                    <div>
                      <dt className="text-[14px] font-semibold tracking-[-0.01em] text-[#111827]">
                        {item.title}
                      </dt>
                      <dd className="mt-1 text-[13px] leading-[1.6] text-[#6B7280]">
                        {item.description}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
