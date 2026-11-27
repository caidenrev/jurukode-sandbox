import type { TestimonialItem } from "@jurukode/ui";

export const JOKI_TESTIMONIALS_SUMMARY = {
  label: "Rating Mahasiswa",
  score: "4.9",
  description:
    "Dari 350+ tugas coding, proyek web/mobile, IoT, Machine Learning, dan pendampingan skripsi IT.",
};

export const JOKI_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "testi-rafi",
    quote:
      "Awalnya panik karena error integrasi REST API Laravel & Flutter H-3 sidang. Tim JuruKode Joki langsung bantu beresin bug sekaligus jelasin alur kodenya sampai paham pas ditanya penguji.",
    author: "Rafi Pratama",
    role: "Mahasiswa S1 Teknik Informatika • Bandung",
    rating: 5,
    chatProofLabel: "Joki Aplikasi & Skripsi",
  },
  {
    id: "testi-nadia",
    quote:
      "Pesan paket BAB 1–3 dan diagram UML untuk seminar proposal. Revisi dari dosen pembimbing langsung ditangani cepat tanpa biaya tambahan, alur metodenya juga nyambung banget.",
    author: "Nadia Putri",
    role: "Mahasiswa S1 Sistem Informasi • Yogyakarta",
    rating: 5,
    chatProofLabel: "Skripsi BAB 1–3 & UML",
  },
  {
    id: "testi-bagas",
    quote:
      "Training model CNN buat klasifikasi gambar sempat mentok akurasi di 62%. Setelah dibantu preprocessing & tuning di sini, naik jadi 94% plus dibikinin web demo buat presentasi.",
    author: "Bagas Saputra",
    role: "Mahasiswa Ilmu Komputer • Surabaya",
    rating: 5,
    chatProofLabel: "Machine Learning & CV",
  },
  {
    id: "testi-alya",
    quote:
      "Sering ambil paket praktikum mingguan sama setup hosting cPanel kalau deadline tabrakan sama magang. Harganya masuk kantong mahasiswa dan selalu dikasih komentar kode yang rapi.",
    author: "Alya Rahmawati",
    role: "Mahasiswa D4 Rekayasa Perangkat Lunak • Malang",
    rating: 5,
    chatProofLabel: "Tugas IT & Hosting",
  },
];
