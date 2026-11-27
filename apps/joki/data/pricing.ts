import type { PricingPackage } from "@jurukode/ui";

export const JOKI_PRICING_CATEGORIES = [
  "Website & Web App",
  "Skripsi & TA IT",
  "Aplikasi Mobile",
  "AI & Machine Learning",
  "IoT & Hardware",
  "Desain UI/UX",
  "Coding & Tugas IT",
  "Database & Backend",
  "Diagram & Sistem",
  "Setup Domain & Hosting",
  "Paket Umum",
] as const;

export type JokiPricingCategory = (typeof JOKI_PRICING_CATEGORIES)[number];

export const JOKI_PACKAGES: PricingPackage[] = [
  // 1. Website & Web App (4)
  {
    id: "web-fix-bug",
    name: "Fix Bug Website",
    category: "Website & Web App",
    price: 10_000,
    description:
      "Perbaikan cepat error HTML, CSS, JavaScript, PHP/Laravel, atau bug layout responsif pada website tugas maupun proyek.",
    turnaround: "2–24 jam",
    features: [
      "Diagnosa error console & server log",
      "Perbaikan tampilan mobile atau routing",
      "Penjelasan singkat penyebab bug via WA",
    ],
  },
  {
    id: "web-landing-page",
    name: "Landing Page / Web Profil",
    category: "Website & Web App",
    price: 300_000,
    description:
      "Website profil atau landing page modern responsif menggunakan HTML/CSS, Tailwind, React, atau Next.js untuk proyek kuliah.",
    turnaround: "2–4 hari",
    features: [
      "Desain bersih responsif desktop & HP",
      "Struktur kode rapi mudah dipresentasikan",
      "Gratis revisi minor hingga siap kumpul",
    ],
  },
  {
    id: "web-crud-fullstack",
    name: "Web App CRUD / Fullstack",
    category: "Website & Web App",
    price: 500_000,
    recommended: true,
    description:
      "Aplikasi web fullstack dengan autentikasi login, manajemen data CRUD, relasi database MySQL/PostgreSQL, dan ekspor laporan.",
    turnaround: "4–7 hari",
    features: [
      "Auth login multi-role (admin & pengguna)",
      "CRUD lengkap + pencarian & filter data",
      "File SQL database + panduan instalasi lokal",
    ],
  },
  {
    id: "web-skripsi-kompleks",
    name: "Sistem Web Kompleks / Skripsi Web",
    category: "Website & Web App",
    price: 1_300_000,
    description:
      "Sistem informasi skripsi end-to-end dengan algoritma khusus (SPK/SAW/TOPSIS/Naive Bayes), grafik analitik, dan laporan PDF/Excel.",
    turnaround: "7–14 hari",
    features: [
      "Implementasi metode/algoritma sesuai proposal",
      "Dashboard interaktif + cetak laporan PDF",
      "Sesi briefing kode sampai siap demo sidang",
    ],
  },

  // 2. Skripsi & TA IT (8)
  {
    id: "skripsi-bab-1",
    name: "Skripsi - BAB 1",
    category: "Skripsi & TA IT",
    price: 500_000,
    description:
      "Penyusunan latar belakang, rumusan masalah, tujuan, batasan masalah, dan kerangka pikir yang selaras dengan judul IT Anda.",
    turnaround: "3–5 hari",
    features: [
      "Penyelarasan masalah dengan objek penelitian",
      "Format penulisan sesuai pedoman kampus",
      "Revisi mengikuti catatan dosen pembimbing",
    ],
  },
  {
    id: "skripsi-bab-2",
    name: "Skripsi - BAB 2",
    category: "Skripsi & TA IT",
    price: 500_000,
    description:
      "Tinjauan pustaka, landasan teori teknis, dan matriks perbandingan penelitian terdahulu dengan sitasi jurnal terbaru.",
    turnaround: "3–5 hari",
    features: [
      "Referensi jurnal 5 tahun terakhir",
      "Tabel penelitian terdahulu terstruktur",
      "Sitasi rapi (IEEE / APA / Mendeley)",
    ],
  },
  {
    id: "skripsi-bab-3",
    name: "Skripsi - BAB 3",
    category: "Skripsi & TA IT",
    price: 600_000,
    description:
      "Metodologi penelitian, alur SDLC/penelitian, perancangan UML/DFD/ERD, serta rancangan antarmuka sistem.",
    turnaround: "4–6 hari",
    features: [
      "Diagram UML / DFD & desain database ERD",
      "Penjelasan metode & instrumen pengujian",
      "Wireframe / mockup antarmuka sistem",
    ],
  },
  {
    id: "skripsi-bab-4",
    name: "Skripsi - BAB 4",
    category: "Skripsi & TA IT",
    price: 1_000_000,
    description:
      "Penulisan hasil implementasi sistem, tangkapan layar aplikasi, hasil pengujian Blackbox/UAT/akurasi model, dan pembahasan.",
    turnaround: "5–7 hari",
    features: [
      "Dokumentasi lengkap setiap modul program",
      "Tabel pengujian Blackbox / akurasi evaluasi",
      "Analisis hasil sesuai rumusan masalah",
    ],
  },
  {
    id: "skripsi-bab-5",
    name: "Skripsi - BAB 5",
    category: "Skripsi & TA IT",
    price: 800_000,
    description:
      "Penyusunan kesimpulan yang menjawab setiap rumusan masalah, saran pengembangan lanjutan, serta penyelarasan abstrak & daftar pustaka.",
    turnaround: "2–4 hari",
    features: [
      "Kesimpulan sinkron dengan hasil BAB 4",
      "Abstrak Indonesia & Inggris + daftar pustaka",
      "Final check kerapian format naskah",
    ],
  },
  {
    id: "skripsi-bab-1-3",
    name: "Skripsi - BAB 1–3",
    category: "Skripsi & TA IT",
    price: 1_200_000,
    recommended: true,
    description:
      "Paket lengkap proposal seminar (Sempro) BAB 1 hingga BAB 3 beserta diagram perancangan sistem dan slide presentasi.",
    turnaround: "7–10 hari",
    features: [
      "Naskah utuh BAB 1, BAB 2 & BAB 3",
      "Diagram perancangan sistem & jadwal penelitian",
      "Bonus revisi bimbingan hingga ACC Sempro",
    ],
  },
  {
    id: "skripsi-bab-4-5",
    name: "Skripsi - BAB 4–5",
    category: "Skripsi & TA IT",
    price: 1_800_000,
    description:
      "Penyelesaian laporan akhir hasil penelitian, pengujian menyeluruh, kesimpulan, abstrak, dan persiapan dokumen sidang tugas akhir.",
    turnaround: "7–10 hari",
    features: [
      "Pengujian Blackbox / UAT / metrik model lengkap",
      "Pembahasan mendalam + lampiran teknis",
      "Revisi pasca-bimbingan hingga siap sidang",
    ],
  },
  {
    id: "skripsi-full",
    name: "Skripsi - Full",
    category: "Skripsi & TA IT",
    price: 3_600_000,
    recommended: true,
    description:
      "Pendampingan komprehensif dari judul, naskah BAB 1–5, pembuatan program/sistem skripsi, hingga simulasi tanya-jawab sidang.",
    turnaround: "14–30 hari",
    features: [
      "Naskah BAB 1–5 + full source code program",
      "Diagram sistem, pengujian & slide PPT sidang",
      "Bimbingan teknis 1-on-1 sampai lulus sidang",
    ],
  },

  // 3. Aplikasi Mobile (4)
  {
    id: "mobile-fix-bug",
    name: "Fix Bug Aplikasi Mobile",
    category: "Aplikasi Mobile",
    price: 50_000,
    description:
      "Perbaikan build error Gradle, dependensi Flutter/React Native/Kotlin, crash screen, atau masalah pemanggilan API.",
    turnaround: "1–2 hari",
    features: [
      "Perbaikan error build APK & dependency conflict",
      "Debugging state management & API response",
      "Verifikasi berjalan normal di emulator/HP",
    ],
  },
  {
    id: "mobile-sederhana",
    name: "Aplikasi Mobile Sederhana",
    category: "Aplikasi Mobile",
    price: 500_000,
    description:
      "Aplikasi mobile 3–6 halaman dengan penyimpanan lokal (SQLite/Hive) atau Firebase Auth/Firestore untuk tugas proyek mobile.",
    turnaround: "4–7 hari",
    features: [
      "UI Flutter / Kotlin / React Native rapi",
      "CRUD lokal atau integrasi Firebase dasar",
      "File APK siap install + source code penuh",
    ],
  },
  {
    id: "mobile-full-rest-api",
    name: "Full Mobile App + REST API",
    category: "Aplikasi Mobile",
    price: 1_800_000,
    recommended: true,
    description:
      "Aplikasi Android lengkap terhubung REST API backend & database cloud, autentikasi JWT, upload gambar, dan notifikasi.",
    turnaround: "10–14 hari",
    features: [
      "Aplikasi mobile + backend REST API terpadu",
      "Fitur kamera, GPS/Maps, atau scan QR",
      "Dokumentasi endpoint & panduan demo",
    ],
  },
  {
    id: "mobile-enterprise-system",
    name: "Enterprise Mobile System",
    category: "Aplikasi Mobile",
    price: 2_200_000,
    description:
      "Ekosistem multi-aplikasi (user app + admin web panel) dengan pelacakan real-time, push notification, dan arsitektur scalable.",
    turnaround: "14–21 hari",
    features: [
      "Aplikasi mobile + dashboard admin web",
      "Real-time sync, role access & audit log",
      "Full source code, APK release & briefing kode",
    ],
  },

  // 4. AI & Machine Learning (4)
  {
    id: "ml-data-cleaning",
    name: "Data Cleaning & Preprocessing",
    category: "AI & Machine Learning",
    price: 75_000,
    description:
      "Pembersihan dataset CSV/Excel, handling missing value, encoding kategorikal, normalisasi, dan Exploratory Data Analysis (EDA).",
    turnaround: "1–2 hari",
    features: [
      "Jupyter/Colab notebook rapi & terstruktur",
      "Visualisasi distribusi data & korelasi",
      "Dataset siap pakai untuk training model",
    ],
  },
  {
    id: "ml-klasifikasi-regresi",
    name: "Training Model Klasifikasi / Regresi",
    category: "AI & Machine Learning",
    price: 450_000,
    recommended: true,
    description:
      "Pemodelan Machine Learning (Random Forest, SVM, XGBoost, KNN, Naive Bayes) dengan evaluasi confusion matrix & hyperparameter tuning.",
    turnaround: "3–5 hari",
    features: [
      "Perbandingan metrik akurasi, presisi, recall, F1",
      "Grafik ROC, confusion matrix & feature importance",
      "Notebook Python siap presentasi & ekspor model",
    ],
  },
  {
    id: "ml-deep-learning-cv",
    name: "Deep Learning & Computer Vision",
    category: "AI & Machine Learning",
    price: 1_200_000,
    description:
      "Pelatihan model CNN, YOLO object detection, atau transfer learning (ResNet/MobileNet/EfficientNet) dengan TensorFlow atau PyTorch.",
    turnaround: "5–10 hari",
    features: [
      "Augmentasi dataset & evaluasi kurva loss/accuracy",
      "Inference deteksi gambar/video real-time",
      "File weight (.h5/.pt) + script pengujian",
    ],
  },
  {
    id: "ml-nlp-llm-web",
    name: "NLP, LLM & Web Deployment AI",
    category: "AI & Machine Learning",
    price: 2_200_000,
    description:
      "Sistem NLP/analisis sentimen, chatbot RAG/LLM, atau rekomendasi cerdas lengkap dengan antarmuka web Flask/FastAPI/Streamlit.",
    turnaround: "10–14 hari",
    features: [
      "Pipeline NLP / RAG + antarmuka web interaktif",
      "Evaluasi model lengkap untuk bahan laporan",
      "Demo online + pendampingan penjelasan arsitektur",
    ],
  },

  // 5. IoT & Hardware (4)
  {
    id: "iot-wiring-diagram",
    name: "Skema & Wiring Diagram IoT",
    category: "IoT & Hardware",
    price: 50_000,
    description:
      "Desain skema rangkaian pinout ESP32, ESP8266, Arduino, sensor, dan aktuator menggunakan Fritzing atau Wokwi siap rakit.",
    turnaround: "1–2 hari",
    features: [
      "Diagram koneksi pin lengkap & jelas",
      "Daftar komponen (BOM) & rekomendasi power",
      "Simulasi awal via Wokwi (bila mendukung)",
    ],
  },
  {
    id: "iot-mikrokontroler",
    name: "Coding Mikrokontroler Standar",
    category: "IoT & Hardware",
    price: 350_000,
    description:
      "Pemrograman C++/Arduino IDE atau MicroPython untuk pembacaan sensor, kalibrasi, LCD/OLED, buzzer, dan kontrol relay/servo.",
    turnaround: "3–5 hari",
    features: [
      "Kode Arduino/ESP32 bersih & dikomentari",
      "Kalibrasi pembacaan sensor + logika kontrol",
      "Panduan upload library & troubleshooting",
    ],
  },
  {
    id: "iot-cloud-dashboard",
    name: "IoT Cloud & Web Dashboard",
    category: "IoT & Hardware",
    price: 850_000,
    recommended: true,
    description:
      "Integrasi perangkat ESP32/NodeMCU ke dashboard monitoring web real-time via MQTT/HTTP REST API atau Firebase/Blynk.",
    turnaround: "5–8 hari",
    features: [
      "Grafik telemetry sensor real-time & log riwayat",
      "Tombol kontrol aktuator jarak jauh dari web",
      "Notifikasi peringatan ambang batas (Telegram/WA)",
    ],
  },
  {
    id: "iot-skripsi-terpadu",
    name: "Sistem IoT Skripsi Terpadu",
    category: "IoT & Hardware",
    price: 1_800_000,
    description:
      "Solusi IoT tugas akhir lengkap meliputi firmware mikrokontroler, backend database, web/mobile dashboard, dan pengujian latensi.",
    turnaround: "10–14 hari",
    features: [
      "Firmware + skema rangkaian + web/mobile app",
      "Pengujian QoS / akurasi sensor untuk BAB 4",
      "Pendampingan perakitan & simulasi demo sidang",
    ],
  },

  // 6. Desain UI/UX (4)
  {
    id: "uiux-fix-aset",
    name: "Fix Desain & Aset UI",
    category: "Desain UI/UX",
    price: 35_000,
    description:
      "Perapihan layout Figma, konsistensi spacing/tipografi, ekspor ikon SVG, atau penyesuaian mockup tugas desain antarmuka.",
    turnaround: "1–2 hari",
    features: [
      "Perbaikan alignment, warna & kontras teks",
      "File Figma rapi dengan Auto Layout",
      "Ekspor aset PNG/SVG siap pakai coding",
    ],
  },
  {
    id: "uiux-1-3-screen",
    name: "Desain 1–3 Screen Figma",
    category: "Desain UI/UX",
    price: 100_000,
    description:
      "Perancangan 1 sampai 3 halaman antarmuka web atau mobile di Figma lengkap dengan komponen rapi dan palet warna modern.",
    turnaround: "2–3 hari",
    features: [
      "High-fidelity UI 1–3 layar utama",
      "Auto Layout responsif & style guide mini",
      "Link file Figma edit penuh milik Anda",
    ],
  },
  {
    id: "uiux-full-prototype",
    name: "Full App UI/UX & Prototyping",
    category: "Desain UI/UX",
    price: 350_000,
    recommended: true,
    description:
      "Desain alur lengkap aplikasi (8–15 screen) di Figma lengkap dengan wireframe, high-fidelity UI, dan clickable prototype.",
    turnaround: "4–6 hari",
    features: [
      "User flow, wireframe & UI high-fidelity",
      "Interactive clickable prototype siap demo",
      "Gratis 2x revisi desain sebelum finalisasi",
    ],
  },
  {
    id: "uiux-design-system",
    name: "Design System & UX Research",
    category: "Desain UI/UX",
    price: 500_000,
    description:
      "Paket riset UX (persona, user journey, SUS/heuristic) ditambah Design System Figma komprehensif untuk tugas akhir IMK/UI-UX.",
    turnaround: "5–8 hari",
    features: [
      "Dokumen UX research + skenario usability test",
      "Component library, token warna & tipografi",
      "Prototype siap uji responden & bahan BAB 3/4",
    ],
  },

  // 7. Coding & Tugas IT (3)
  {
    id: "tugas-quick-bug-fix",
    name: "Quick Bug Fix & Error",
    category: "Coding & Tugas IT",
    price: 10_000,
    description:
      "Bantuan super cepat mengatasi syntax error, runtime exception, atau bug logika pada tugas coding Python, Java, C++, PHP, atau JS.",
    turnaround: "1–12 jam",
    features: [
      "Identifikasi & perbaikan baris kode error",
      "Penjelasan singkat agar paham saat ditanya",
      "Cocok untuk deadline mepet",
    ],
  },
  {
    id: "tugas-praktikum-mingguan",
    name: "Tugas Praktikum Modul Mingguan",
    category: "Coding & Tugas IT",
    price: 50_000,
    recommended: true,
    description:
      "Pengerjaan tugas praktikum lab mingguan (Algoritma, Struktur Data, PBO, Basis Data, Pemrograman Web) lengkap dengan output screenshot.",
    turnaround: "1–2 hari",
    features: [
      "Kode bersih sesuai instruksi modul dosen",
      "Komentar penjelasan di tiap fungsi penting",
      "Screenshot hasil eksekusi & file laporan singkat",
    ],
  },
  {
    id: "tugas-besar-semester",
    name: "Tugas Besar & Proyek Semester",
    category: "Coding & Tugas IT",
    price: 300_000,
    description:
      "Pembuatan proyek Tugas Besar (Tubes) mata kuliah secara utuh, dari perancangan hingga program berjalan mulus saat demo.",
    turnaround: "3–6 hari",
    features: [
      "Implementasi seluruh fitur spesifikasi Tubes",
      "README cara menjalankan & struktur kode rapi",
      "Sesi tanya-jawab persiapan presentasi kelompok",
    ],
  },

  // 8. Database & Backend (3)
  {
    id: "db-optimasi-erd",
    name: "Optimasi Query & Desain ERD",
    category: "Database & Backend",
    price: 50_000,
    description:
      "Normalisasi tabel (1NF–3NF), pembuatan Entity Relationship Diagram (ERD), serta perbaikan query SQL kompleks (JOIN, trigger, view).",
    turnaround: "1–2 hari",
    features: [
      "File diagram ERD + skema DDL SQL siap import",
      "Optimasi query lambat & relasi foreign key",
      "Dummy seed data untuk pengujian",
    ],
  },
  {
    id: "be-rest-api-standar",
    name: "RESTful API Backend Standar",
    category: "Database & Backend",
    price: 350_000,
    recommended: true,
    description:
      "Pengembangan backend REST API (Express/NestJS/Laravel/FastAPI) lengkap dengan autentikasi JWT, validasi request, dan koleksi Postman.",
    turnaround: "3–6 hari",
    features: [
      "Endpoint CRUD terstruktur + auth middleware",
      "Dokumentasi Postman / Swagger siap uji",
      "Integrasi database MySQL atau PostgreSQL",
    ],
  },
  {
    id: "be-scalable-security",
    name: "Backend Skalabel & Keamanan API",
    category: "Database & Backend",
    price: 1_200_000,
    description:
      "Arsitektur backend produksi dengan RBAC, rate limiting, queue/background job, caching, serta unit/integration testing.",
    turnaround: "7–12 hari",
    features: [
      "Role-based access control & validasi ketat",
      "Automated API testing + Docker Compose",
      "Dokumentasi arsitektur & deployment guide",
    ],
  },

  // 9. Diagram & Sistem (3)
  {
    id: "diagram-uml-lengkap",
    name: "UML Diagram Lengkap",
    category: "Diagram & Sistem",
    price: 50_000,
    description:
      "Pembuatan Use Case, Activity Diagram, Sequence Diagram, dan Class Diagram yang konsisten dengan alur aplikasi Anda.",
    turnaround: "1–2 hari",
    features: [
      "Konsistensi antar aktor, proses & class",
      "Ekspor resolusi tinggi PNG/SVG + file editable",
      "Revisi penyesuaian notasi dosen",
    ],
  },
  {
    id: "diagram-flowmap-dfd",
    name: "Flowmap & DFD Level 0–2",
    category: "Diagram & Sistem",
    price: 10_000,
    recommended: true,
    description:
      "Perancangan Flowmap sistem berjalan/usulan, Context Diagram, dan Data Flow Diagram (DFD) Level 0 hingga Level 2 yang presisi.",
    turnaround: "1–2 hari",
    features: [
      "Notasi standar (Yourdon / Gane & Sarson)",
      "Sinkron dengan proses bisnis & tabel data",
      "File gambar HD siap tempel ke Word/LaTeX",
    ],
  },
  {
    id: "diagram-dokumen-srs-sad",
    name: "Dokumen Rekayasa Sistem (SRS/SAD)",
    category: "Diagram & Sistem",
    price: 150_000,
    description:
      "Penyusunan dokumen Software Requirements Specification (SRS) atau Software Architecture Document (SAD) standar IEEE untuk RPL.",
    turnaround: "2–4 hari",
    features: [
      "Kebutuhan fungsional, non-fungsional & use case",
      "Diagram arsitektur + tabel traceability",
      "Format Word (.docx) & PDF siap kumpul",
    ],
  },

  // 10. Setup Domain & Hosting (3)
  {
    id: "hosting-domain-ssl",
    name: "Setup Domain & SSL Gratis",
    category: "Setup Domain & Hosting",
    price: 25_000,
    description:
      "Konfigurasi DNS record (A, CNAME, MX), penghubungan custom domain ke Vercel/Netlify/hosting, dan aktivasi sertifikat SSL HTTPS.",
    turnaround: "1–6 jam",
    features: [
      "Setting DNS Cloudflare / registrar domain",
      "Aktivasi HTTPS / SSL otomatis tanpa warning",
      "Verifikasi domain aktif di desktop & mobile",
    ],
  },
  {
    id: "hosting-deploy-cpanel",
    name: "Deploy Website ke cPanel / Hosting",
    category: "Setup Domain & Hosting",
    price: 50_000,
    recommended: true,
    description:
      "Upload source code PHP/Laravel/CodeIgniter/HTML ke shared hosting cPanel, import database MySQL, dan konfigurasi environment.",
    turnaround: "2–12 jam",
    features: [
      "Konfigurasi .env, .htaccess & versi PHP",
      "Import database & perbaikan path storage/asset",
      "Uji seluruh fitur berjalan online tanpa error 500",
    ],
  },
  {
    id: "hosting-cloud-vps",
    name: "Setup Cloud VPS & Deploy Server",
    category: "Setup Domain & Hosting",
    price: 200_000,
    description:
      "Provisioning VPS Ubuntu, setup Nginx reverse proxy, PM2/Docker, PostgreSQL/MySQL, firewall UFW, dan SSL Certbot siap online.",
    turnaround: "1–2 hari",
    features: [
      "Setup Nginx, PM2/Docker & auto-restart service",
      "Konfigurasi database server & firewall dasar",
      "Panduan akses SSH & update deploy ulang",
    ],
  },

  // 11. Paket Umum (4)
  {
    id: "umum-starter-fix",
    name: "Starter Fix",
    category: "Paket Umum",
    price: 10_000,
    description:
      "Paket hemat untuk bantuan perbaikan error cepat, debugging tugas mendadak, atau penyesuaian kecil pada kode dan diagram.",
    turnaround: "1–12 jam",
    features: [
      "Penanganan cepat satu masalah spesifik",
      "Konsultasi ringan via WhatsApp",
      "Cocok untuk fix error sebelum deadline",
    ],
  },
  {
    id: "umum-joki-ui-ux",
    name: "Joki UI UX",
    category: "Paket Umum",
    price: 35_000,
    description:
      "Paket ringkas perapihan tampilan antarmuka web, mobile, atau file Figma agar terlihat profesional saat dinilai dosen/penguji.",
    turnaround: "1–2 hari",
    features: [
      "Perbaikan layout CSS/Tailwind atau Figma",
      "Penyesuaian tipografi, warna & responsivitas",
      "Siap screenshot untuk laporan",
    ],
  },
  {
    id: "umum-joki-dari-0",
    name: "Joki dari 0",
    category: "Paket Umum",
    price: 500_000,
    recommended: true,
    description:
      "Bangun proyek IT Anda dari nol sampai jadi: mulai dari perancangan database, backend, antarmuka frontend, hingga siap demo.",
    turnaround: "5–10 hari",
    features: [
      "Dibangun utuh dari brief & kebutuhan Anda",
      "Source code rapi + panduan cara menjalankan",
      "Gratis revisi sesuai kesepakatan awal",
    ],
  },
  {
    id: "umum-sistem-kompleks",
    name: "Joki Sistem Kompleks",
    category: "Paket Umum",
    price: 2_000_000,
    description:
      "Pengerjaan sistem terintegrasi lintas platform (Web + Mobile / IoT / AI Machine Learning) dengan dokumentasi teknis lengkap.",
    turnaround: "14–21 hari",
    features: [
      "Integrasi multi-layanan & algoritma khusus",
      "Dokumentasi arsitektur, API & skenario uji",
      "Sesi mentoring privat sampai mahir presentasi",
    ],
  },
];

export function getJokiPackagesByCategories(
  categories: string[],
): PricingPackage[] {
  const categorySet = new Set(categories);
  return JOKI_PACKAGES.filter((pkg) => categorySet.has(pkg.category));
}
