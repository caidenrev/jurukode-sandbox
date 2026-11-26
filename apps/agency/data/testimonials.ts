import type { TestimonialItem } from "@jurukode/ui";

export const AGENCY_TESTIMONIALS_SUMMARY = {
  label: "Rating Klien Bisnis",
  score: "4.9",
  description:
    "Berdasarkan 40+ proyek UMKM, agensi, dan korporasi dengan garansi pasca-rilis.",
};

export const AGENCY_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "testi-hendrawan",
    quote:
      "Sebelumnya rekap stok 6 cabang kami selalu selisih tiap akhir bulan. Setelah JuruKode membangun dashboard ERP custom, tim gudang dan finance bekerja di satu data real-time.",
    author: "Hendrawan Wijaya",
    role: "Operations Director, PT Nusantara Logistik Niaga",
    rating: 5,
    chatProofLabel: "Proyek ERP Gudang",
  },
  {
    id: "testi-ratna",
    quote:
      "Website company profile dan katalog B2B kami selesai tepat waktu sesuai jadwal. Inquiry dari Google meningkat signifikan karena strukturnya rapi dan cepat dibuka di HP.",
    author: "Ratna Kusuma",
    role: "Founder, Karya Kemasan Indonesia",
    rating: 5,
    chatProofLabel: "Website & SEO B2B",
  },
  {
    id: "testi-dimas",
    quote:
      "Integrasi payment gateway QRIS dan Virtual Account berjalan mulus tanpa error rekonsiliasi. Dokumentasi kode dan serah terima ke tim internal kami juga sangat jelas.",
    author: "Dimas Prasetyo",
    role: "Head of Digital, Kopi Seduh Nusantara",
    rating: 5,
    chatProofLabel: "Integrasi Payment Gateway",
  },
  {
    id: "testi-sinta",
    quote:
      "Chatbot AI yang dibangun JuruKode sangat membantu tim CS kami menyaring pertanyaan SOP dan jadwal layanan sebelum eskalasi ke staf manusia.",
    author: "dr. Sinta Maharani",
    role: "Manajer Operasional, Klinik Sehat Sentosa",
    rating: 5,
    chatProofLabel: "AI Knowledge Assistant",
  },
];
