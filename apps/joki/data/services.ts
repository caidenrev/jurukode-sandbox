import type {
  FaqItem,
  ProblemSolutionPair,
  ServiceMetricItem,
} from "@jurukode/ui";

export type JokiServiceKey =
  | "web"
  | "aplikasi"
  | "iot"
  | "skripsi"
  | "ml"
  | "tugas"
  | "coding"
  | "uiux"
  | "diagram"
  | "database"
  | "hosting";

export interface JokiServiceDefinition {
  key: JokiServiceKey;
  slug: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  heroTitleTop: string;
  heroTitleHighlight: string;
  heroSubtitle: string;
  heroImage: {
    src: string;
    alt: string;
  };
  minPrice: number;
  maxPrice: number;
  pricingCategories: string[];
  metrics: ServiceMetricItem[];
  deliverables: string[];
  problemSolutions: ProblemSolutionPair[];
  faqs: FaqItem[];
}

export const JOKI_SERVICES: Record<JokiServiceKey, JokiServiceDefinition> = {
  web: {
    key: "web",
    slug: "/joki-web",
    name: "Joki Website & Web App Mahasiswa",
    seoTitle: "Joki Pembuatan Website Tugas Kuliah & Skripsi Mulai Rp 10.000",
    seoDescription:
      "Jasa joki website dan web app fullstack (Laravel, Next.js, React, PHP, Tailwind) untuk tugas kuliah, proyek semester, hingga sistem informasi skripsi.",
    keywords: [
      "joki website",
      "joki web app",
      "jasa buat website skripsi",
      "joki laravel nextjs",
    ],
    heroTitleTop: "Joki Website & Web App",
    heroTitleHighlight: "Rapi & Siap Presentasi.",
    heroSubtitle:
      "Dari fix bug CSS/PHP hingga pembuatan web app CRUD fullstack dan sistem informasi skripsi berbasis Next.js atau Laravel. Lengkap dengan database SQL dan panduan jalan.",
    heroImage: {
      src: "/images/service-web-1.svg",
      alt: "Antarmuka aplikasi web CRUD dan dashboard skripsi JuruKode Joki",
    },
    minPrice: 10_000,
    maxPrice: 1_300_000,
    pricingCategories: ["Website & Web App"],
    metrics: [
      {
        label: "Paket Hemat Mulai",
        value: "Rp 10rb",
        description: "Fix bug cepat hingga sistem skripsi web kompleks.",
      },
      {
        label: "Stack Fleksibel",
        value: "10+ Stack",
        description: "Next.js, React, Laravel, CodeIgniter, Express, PHP Native.",
      },
      {
        label: "Briefing Kode",
        value: "Gratis",
        description: "Penjelasan struktur folder & alur CRUD agar siap demo.",
      },
    ],
    deliverables: [
      "Full source code bersih, modular, dan bebas error console",
      "Desain responsif Tailwind CSS / Bootstrap nyaman di laptop & HP",
      "File skema database SQL + dummy data siap import",
      "File README panduan instalasi lokal (XAMPP / Node.js)",
      "Revisi penyesuaian fitur & sesi tanya-jawab via WhatsApp",
    ],
    problemSolutions: [
      {
        problem:
          "Deadline pengumpulan tugas web tinggal hitungan hari tapi masih banyak bug di halaman login & CRUD.",
        solution:
          "Kami diagnosa error secara cepat mulai Rp 10.000 atau bangun ulang modul CRUD dengan arsitektur bersih dan langsung bisa dijalankan.",
      },
      {
        problem:
          "Takut tidak paham alur kode saat dosen penguji meminta demo dan perubahan kecil di ruang sidang.",
        solution:
          "Setiap proyek disertai komentar kode penting dan sesi penjelasan singkat melalui WhatsApp sehingga Anda benar-benar menguasai sistemnya.",
      },
    ],
    faqs: [
      {
        question: "Framework apa saja yang bisa dikerjakan untuk joki website?",
        answer:
          "Kami mengerjakan HTML/CSS/JS native, PHP native, Laravel, CodeIgniter, React, Next.js, Vue, hingga backend Node.js atau FastAPI sesuai ketentuan mata kuliah atau dosen pembimbing.",
      },
      {
        question: "Apakah termasuk database dan data dummy untuk demo?",
        answer:
          "Ya. Paket Web App CRUD dan Sistem Web Kompleks sudah termasuk file `.sql` atau migration script lengkap dengan akun login demo dan data awal.",
      },
      {
        question: "Apakah bisa dibantu sampai online di hosting atau Vercel?",
        answer:
          "Tentu. Anda dapat langsung menggabungkan dengan layanan Setup Domain & Hosting mulai Rp 25.000 agar aplikasi bisa diakses dari mana saja saat presentasi.",
      },
    ],
  },

  aplikasi: {
    key: "aplikasi",
    slug: "/joki-aplikasi",
    name: "Joki Aplikasi Mobile Android & Flutter",
    seoTitle: "Joki Aplikasi Mobile Android, Flutter, Kotlin & REST API",
    seoDescription:
      "Jasa joki pembuatan aplikasi mobile Android/iOS menggunakan Flutter, Kotlin, atau React Native lengkap dengan backend REST API dan file APK siap demo.",
    keywords: [
      "joki aplikasi mobile",
      "joki flutter",
      "joki android kotlin",
      "jasa buat aplikasi skripsi",
    ],
    heroTitleTop: "Joki Aplikasi Mobile",
    heroTitleHighlight: "Android & Cross-Platform.",
    heroSubtitle:
      "Butuh bantuan fix error Gradle, aplikasi tugas kuliah dengan Firebase, atau aplikasi mobile skripsi lengkap dengan REST API? Kami siapkan source code bersih dan APK siap install.",
    heroImage: {
      src: "/images/service-mobile-1.svg",
      alt: "Tampilan aplikasi mobile Android Flutter JuruKode Joki",
    },
    minPrice: 50_000,
    maxPrice: 2_200_000,
    pricingCategories: ["Aplikasi Mobile"],
    metrics: [
      {
        label: "Build Error Fix",
        value: "Rp 50rb",
        description: "Selesaikan konflik Gradle, SDK, atau crash halaman.",
      },
      {
        label: "Output Siap Uji",
        value: "APK + Repo",
        description: "Diserahkan lengkap dengan source code & installer APK.",
      },
      {
        label: "Fitur Hardware",
        value: "GPS & QR",
        description: "Mendukung kamera, barcode scanner, maps, dan notifikasi.",
      },
    ],
    deliverables: [
      "Source code Flutter, React Native, atau Android Kotlin terstruktur",
      "Integrasi backend REST API / Firebase Auth & Firestore",
      "File APK release/debug siap diinstall di HP Android saat demo",
      "Dokumentasi endpoint Postman & skema database (paket Full API)",
      "Panduan build & troubleshooting emulator Android Studio",
    ],
    problemSolutions: [
      {
        problem:
          "Aplikasi gagal build di Android Studio karena konflik versi Gradle, Flutter SDK, atau package usang.",
        solution:
          "Tim mobile kami merapikan konfigurasi `build.gradle`, `pubspec.yaml`, serta permission manifest hingga APK berhasil terpasang mulus.",
      },
      {
        problem:
          "Kesulitan menghubungkan aplikasi mobile dengan database backend atau fitur lokasi GPS & kamera.",
        solution:
          "Kami rancang REST API yang sinkron dengan aplikasi mobile beserta state management yang stabil saat presentasi.",
      },
    ],
    faqs: [
      {
        question: "Apakah paket Full Mobile App sudah termasuk backend API?",
        answer:
          "Ya, paket Full Mobile App + REST API sudah mencakup backend API (Laravel/Express/FastAPI) serta database sehingga aplikasi langsung bisa menyimpan dan membaca data online.",
      },
      {
        question: "Bagaimana jika saya butuh aplikasi untuk iOS juga?",
        answer:
          "Dengan Flutter atau React Native, basis kode bersifat cross-platform sehingga siap dikompilasi untuk Android maupun iOS.",
      },
      {
        question: "Apakah dibantu jika saat dijalankan di laptop saya ada error?",
        answer:
          "Ya, kami pandu setup environment Flutter/Android SDK atau bantu remote troubleshooting via WhatsApp sampai jalan.",
      },
    ],
  },

  iot: {
    key: "iot",
    slug: "/joki-iot",
    name: "Joki IoT, ESP32, Arduino & Dashboard",
    seoTitle: "Joki Project IoT ESP32, Arduino, Wiring & Cloud Dashboard",
    seoDescription:
      "Jasa joki IoT mahasiswa untuk skema wiring Fritzing/Wokwi, coding ESP32/Arduino, MQTT/Firebase, hingga web dashboard monitoring real-time.",
    keywords: [
      "joki iot",
      "joki arduino",
      "joki esp32",
      "jasa buat alat skripsi iot",
    ],
    heroTitleTop: "Joki IoT & Hardware",
    heroTitleHighlight: "Sensor Real-Time & Cloud.",
    heroSubtitle:
      "Dari skema wiring pinout, pemrograman mikrokontroler ESP32/Arduino, hingga dashboard monitoring web via MQTT atau Firebase untuk tugas dan skripsi IoT.",
    heroImage: {
      src: "/images/service-iot-1.svg",
      alt: "Skema mikrokontroler ESP32 dan dashboard monitoring sensor IoT",
    },
    minPrice: 50_000,
    maxPrice: 1_800_000,
    pricingCategories: ["IoT & Hardware"],
    metrics: [
      {
        label: "Wiring Diagram",
        value: "Rp 50rb",
        description: "Skema Fritzing/Wokwi lengkap dengan daftar pin & BOM.",
      },
      {
        label: "Protokol Cloud",
        value: "MQTT / HTTP",
        description: "Kirim telemetry sensor stabil ke dashboard web/HP.",
      },
      {
        label: "Pengujian Skripsi",
        value: "QoS & Akurasi",
        description: "Data log latensi & kalibrasi sensor siap masuk BAB 4.",
      },
    ],
    deliverables: [
      "Diagram skema rangkaian pinout komponen yang aman dan jelas",
      "Firmware C++/Arduino IDE atau MicroPython dengan komentar alur",
      "Kalibrasi pembacaan sensor dan logika kontrol aktuator/relay",
      "Web dashboard monitoring grafik real-time & log export CSV",
      "Simulasi Wokwi atau video uji coba sebelum demo dosen",
    ],
    problemSolutions: [
      {
        problem:
          "Pembacaan sensor tidak stabil atau ESP32 gagal terhubung ke Wi-Fi dan server dashboard saat diuji.",
        solution:
          "Kami terapkan filter kalibrasi nilai sensor, mekanisme auto-reconnect Wi-Fi/MQTT, dan endpoint cloud yang ringan.",
      },
      {
        problem:
          "Bingung menggabungkan hardware mikrokontroler dengan database dan tampilan web untuk kebutuhan BAB 4 skripsi.",
        solution:
          "Paket Sistem IoT Skripsi Terpadu menyatukan firmware, API penerima data, dashboard grafik, dan log tabel pengujian akurasi/delay.",
      },
    ],
    faqs: [
      {
        question: "Apakah bisa dikerjakan tanpa harus mengirim alat fisik?",
        answer:
          "Bisa. Untuk skema wiring, simulasi Wokwi, firmware, dan web dashboard bisa kami kerjakan penuh secara remote, lalu Anda tinggal upload sketch ke board ESP32/Arduino dengan panduan langkah demi langkah dari kami.",
      },
      {
        question: "Sensor dan platform cloud apa saja yang didukung?",
        answer:
          "Kami menangani DHT11/22, ultrasonik, soil moisture, MQ-series, RFID, load cell HX711, GPS, kamera ESP32-CAM, serta integrasi ke Firebase, ThingsBoard, Blynk, maupun web dashboard custom.",
      },
      {
        question: "Apakah ada bantuan kalibrasi jika nilai sensor di tempat saya berbeda?",
        answer:
          "Ya, kami sertakan parameter threshold di awal kode dan bantu penyesuaian jarak jauh via WhatsApp.",
      },
    ],
  },

  skripsi: {
    key: "skripsi",
    slug: "/skripsi",
    name: "Joki Skripsi & Tugas Akhir IT (BAB 1–5 & Program)",
    seoTitle: "Joki Skripsi IT & Tugas Akhir — BAB 1–5 + Program + Bimbingan",
    seoDescription:
      "Pendampingan lengkap skripsi & tugas akhir mahasiswa Informatika, Sistem Informasi, dan Ilmu Komputer: BAB 1 sampai BAB 5, aplikasi sistem, diagram, dan siap sidang.",
    keywords: [
      "joki skripsi it",
      "joki tugas akhir informatika",
      "jasa buat program skripsi",
      "jasa skripsi bab 1 5",
    ],
    heroTitleTop: "Joki Skripsi & TA IT",
    heroTitleHighlight: "Dari Sempro Sampai Sidang.",
    heroSubtitle:
      "Tersedia paket fleksibel per bab (BAB 1, BAB 2, BAB 3, BAB 4, BAB 5), paket Sempro BAB 1–3, hingga paket Skripsi Full lengkap dengan aplikasi dan briefing sebelum sidang.",
    heroImage: {
      src: "/images/service-skripsi-1.svg",
      alt: "Alur pengerjaan skripsi IT BAB 1 sampai 5 dan program aplikasi",
    },
    minPrice: 500_000,
    maxPrice: 3_600_000,
    pricingCategories: ["Skripsi & TA IT"],
    metrics: [
      {
        label: "Opsi Per Bab",
        value: "BAB 1–5",
        description: "Bisa pesan satuan per bab, Sempro 1–3, atau Full.",
      },
      {
        label: "Revisi Dosen",
        value: "Didampingi",
        description: "Penyesuaian dokumen & program sesuai catatan pembimbing.",
      },
      {
        label: "Briefing Sidang",
        value: "1-on-1 WA",
        description: "Penjelasan metode, rumus, dan alur demo aplikasi.",
      },
    ],
    deliverables: [
      "Naskah terstruktur sesuai template pedoman tugas akhir kampus Anda",
      "Referensi jurnal ilmiah relevan 5 tahun terakhir + sitasi rapi",
      "Diagram perancangan sistem (UML, DFD, ERD, Flowchart) konsisten",
      "Aplikasi sistem & hasil pengujian (Blackbox, UAT, atau metrik akurasi)",
      "Pendampingan pemahaman isi naskah dan alur kode hingga siap sidang",
    ],
    problemSolutions: [
      {
        problem:
          "Naskah BAB 3 dan program aplikasi sering tidak sinkron sehingga dicoret saat bimbingan.",
        solution:
          "Di JuruKode Joki, perancangan diagram BAB 3, skema database, dan modul implementasi di BAB 4 disusun satu paket oleh tim IT yang sama agar konsisten 100%.",
      },
      {
        problem:
          "Anggaran mahasiswa terbatas sehingga butuh mencicil pengerjaan per tahap bimbingan.",
        solution:
          "Anda dapat memesan satuan mulai dari BAB 1 (Rp 500.000), paket Sempro BAB 1–3 (Rp 1.200.000), hingga Skripsi Full (Rp 3.600.000) sesuai progres kampus.",
      },
    ],
    faqs: [
      {
        question: "Apakah bisa pesan hanya BAB tertentu atau programnya saja?",
        answer:
          "Bisa sekali. Kami menyediakan 8 paket khusus di kategori Skripsi & TA IT, mulai dari BAB 1, BAB 2, BAB 3, BAB 4, BAB 5 secara terpisah, paket BAB 1–3, BAB 4–5, hingga Skripsi Full.",
      },
      {
        question: "Bagaimana jika dosen pembimbing meminta revisi metode atau tampilan?",
        answer:
          "Setiap paket skripsi mencakup revisi bimbingan sesuai ruang lingkup awal. Anda cukup kirimkan catatan revisi dosen lewat WhatsApp agar tim segera memperbaruinya.",
      },
      {
        question: "Apakah kerahasiaan identitas mahasiswa dan judul dijamin?",
        answer:
          "Ya, 100% rahasia. Seluruh file naskah, dataset, dan kode hanya dibagikan ke Anda dan tidak pernah dipublikasikan dengan nama asli mahasiswa.",
      },
    ],
  },

  ml: {
    key: "ml",
    slug: "/joki-machine-learning",
    name: "Joki Machine Learning, Deep Learning & NLP",
    seoTitle: "Joki Machine Learning, CNN, Computer Vision, NLP & Streamlit",
    seoDescription:
      "Jasa joki Machine Learning dan AI untuk mahasiswa: data preprocessing, klasifikasi/regresi, CNN Computer Vision, NLP/LLM, lengkap dengan metrik evaluasi & web demo.",
    keywords: [
      "joki machine learning",
      "joki deep learning cnn",
      "joki python data science",
      "jasa olah data skripsi ai",
    ],
    heroTitleTop: "Joki Machine Learning",
    heroTitleHighlight: "& Deep Learning Siap Uji.",
    heroSubtitle:
      "Butuh preprocessing dataset, training model klasifikasi/regresi, deteksi objek YOLO/CNN, atau deployment chatbot NLP/LLM ke web Streamlit & FastAPI? Semua lengkap dengan notebook rapi.",
    heroImage: {
      src: "/images/service-ml-1.svg",
      alt: "Pipeline Machine Learning, grafik akurasi dan confusion matrix",
    },
    minPrice: 75_000,
    maxPrice: 2_200_000,
    pricingCategories: ["AI & Machine Learning"],
    metrics: [
      {
        label: "Preprocessing Mulai",
        value: "Rp 75rb",
        description: "Cleaning dataset, EDA, encoding, dan normalisasi fitur.",
      },
      {
        label: "Evaluasi Lengkap",
        value: "F1 & ROC",
        description: "Confusion matrix, kurva loss/accuracy, dan classification report.",
      },
      {
        label: "Siap Web Demo",
        value: "Streamlit / API",
        description: "Model bisa langsung diuji lewat upload gambar atau teks.",
      },
    ],
    deliverables: [
      "Notebook Google Colab / Jupyter bersih berurutan per tahap CRISP-DM",
      "Grafik visualisasi EDA, confusion matrix, dan perbandingan akurasi",
      "File model terlatih (.pkl, .h5, atau .pt) siap inference ulang",
      "Antarmuka web demo (Streamlit / Flask / FastAPI) pada paket deployment",
      "Penjelasan metrik dan parameter model untuk bahan tanya-jawab dosen",
    ],
    problemSolutions: [
      {
        problem:
          "Akurasi model sangat rendah atau mengalami overfitting saat diuji pada data validasi.",
        solution:
          "Kami perbaiki kualitas preprocessing, balancing kelas (SMOTE/augmentasi), pemilihan arsitektur, serta hyperparameter tuning hingga metrik stabil.",
      },
      {
        problem:
          "Kebingungan mengekspor model dari Google Colab menjadi aplikasi web yang bisa didemokan di sidang.",
        solution:
          "Kami bungkus model menjadi antarmuka web Streamlit atau REST API FastAPI sehingga penguji dapat mencoba prediksi langsung secara interaktif.",
      },
    ],
    faqs: [
      {
        question: "Algoritma dan library apa saja yang didukung?",
        answer:
          "Scikit-learn (Random Forest, SVM, KNN, Naive Bayes, K-Means, XGBoost), TensorFlow/Keras, PyTorch, YOLO/OpenCV, serta Hugging Face & LangChain untuk NLP/LLM.",
      },
      {
        question: "Apakah grafik hasil training bisa langsung dipakai di BAB 4?",
        answer:
          "Ya, seluruh plot grafik loss, akurasi, ROC-AUC, dan tabel confusion matrix kami ekspor dalam resolusi tinggi agar rapi dimasukkan ke laporan.",
      },
      {
        question: "Bagaimana jika saya belum memiliki dataset yang bersih?",
        answer:
          "Anda bisa mulai dari paket Data Cleaning & Preprocessing (Rp 75.000) atau konsultasikan pencarian sumber dataset publik seperti Kaggle/UCI via WhatsApp.",
      },
    ],
  },

  tugas: {
    key: "tugas",
    slug: "/joki-tugas-it",
    name: "Joki Tugas IT, Praktikum & Proyek Semester",
    seoTitle: "Joki Tugas IT & Praktikum Kuliah Mulai Rp 10.000 — Cepat & Paham",
    seoDescription:
      "Jasa joki tugas kuliah IT, praktikum mingguan, tugas besar semester, hingga perbaikan bug cepat mulai Rp 10.000 dengan kode rapi dan penjelasan.",
    keywords: [
      "joki tugas it",
      "joki praktikum kuliah",
      "joki tugas besar",
      "jasa tugas pemrograman",
    ],
    heroTitleTop: "Joki Tugas IT & Lab",
    heroTitleHighlight: "Ramah Kantong Mahasiswa.",
    heroSubtitle:
      "Tugas praktikum mingguan numpuk, proyek Tugas Besar (Tubes) mepet deadline, atau butuh bantuan cepat perbaiki error? Mulai Rp 10.000 saja, rapi dan mudah dipahami.",
    heroImage: {
      src: "/images/service-web-2.svg",
      alt: "Pengerjaan tugas praktikum pemrograman dan proyek semester IT",
    },
    minPrice: 10_000,
    maxPrice: 2_000_000,
    pricingCategories: ["Coding & Tugas IT", "Paket Umum"],
    metrics: [
      {
        label: "Harga Mulai",
        value: "Rp 10rb",
        description: "Starter Fix & Quick Bug Fix ramah uang saku mahasiswa.",
      },
      {
        label: "Estimasi Kilat",
        value: "1–24 Jam",
        description: "Prioritas pengerjaan sesuai tenggat pengumpulan LMS.",
      },
      {
        label: "Gaya Kode",
        value: "Natural",
        description: "Ditulis mengikuti level semester agar wajar saat diperiksa.",
      },
    ],
    deliverables: [
      "Source code sesuai spesifikasi soal atau modul praktikum",
      "Komentar penjelasan alur kode di fungsi-fungsi utama",
      "Screenshot hasil compile/running program siap tempel ke laporan",
      "Bantuan cara menjalankan di laptop Anda (VS Code, NetBeans, XAMPP, dll)",
      "Kerahasiaan identitas mahasiswa dan file tugas terjaga penuh",
    ],
    problemSolutions: [
      {
        problem:
          "Jadwal praktikum berbagai mata kuliah bertabrakan dengan jam magang atau kepanitiaan kampus.",
        solution:
          "Cukup kirimkan PDF modul praktikum via WhatsApp, tim kami kerjakan sesuai format output dosen beserta catatan penjelasannya.",
      },
      {
        problem:
          "Khawatir kode terlihat terlalu rumit atau tidak sesuai materi yang diajarkan di kelas.",
        solution:
          "Kami sesuaikan gaya penulisan kode dengan materi semester Anda (misal struktur data dasar, OOP, atau MVC standar) agar nyaman dipresentasikan.",
      },
    ],
    faqs: [
      {
        question: "Mata kuliah IT apa saja yang dilayani?",
        answer:
          "Algoritma & Pemrograman, Struktur Data, Pemrograman Berorientasi Objek (OOP/PBO), Basis Data, Pemrograman Web, Mobile, Jaringan/IoT, RPL, Kecerdasan Buatan, hingga Sistem Pendukung Keputusan.",
      },
      {
        question: "Apakah bisa kirim file soal dulu untuk cek harga?",
        answer:
          "Tentu. Konsultasi gratis via WhatsApp—kirimkan file soal atau deskripsi tugas Anda dan admin akan langsung memberi estimasi paket yang paling hemat.",
      },
      {
        question: "Berapa lama pengerjaan tugas praktikum mingguan?",
        answer:
          "Umumnya selesai dalam beberapa jam hingga maksimal 1–2 hari tergantung jumlah soal di modul.",
      },
    ],
  },

  coding: {
    key: "coding",
    slug: "/joki-coding",
    name: "Joki Coding Multi-Bahasa & Debugging Cepat",
    seoTitle: "Joki Coding Python, Java, C++, PHP, JS & Fix Bug Cepat",
    seoDescription:
      "Layanan joki coding profesional untuk Python, Java, C/C++, PHP, JavaScript, TypeScript, dan Go. Terima beres coding dari 0 maupun debugging error mendesak.",
    keywords: [
      "joki coding",
      "joki coding python java",
      "jasa debugging error",
      "joki tugas pemrograman",
    ],
    heroTitleTop: "Joki Coding",
    heroTitleHighlight: "Multi-Bahasa & Bebas Error.",
    heroSubtitle:
      "Butuh bantuan coding Python, Java, C++, C#, PHP, JavaScript, atau TypeScript? Mulai dari perbaikan syntax & logic bug Rp 10.000 hingga bangun fitur lengkap.",
    heroImage: {
      src: "/images/feature-bimbingan.svg",
      alt: "Kode program bersih dengan struktur fungsi dan penjelasan jelas",
    },
    minPrice: 10_000,
    maxPrice: 1_300_000,
    pricingCategories: ["Coding & Tugas IT", "Website & Web App"],
    metrics: [
      {
        label: "Quick Fix",
        value: "Rp 10rb",
        description: "Solusi instan untuk error logic, loop, pointer, atau API.",
      },
      {
        label: "Bahasa Lengkap",
        value: "8+ Bahasa",
        description: "Python, Java, C/C++, PHP, JS/TS, Dart, Kotlin, SQL.",
      },
      {
        label: "Penjelasan Alur",
        value: "Termasuk",
        description: "Disertai penjelasan singkat tiap blok kode via WhatsApp.",
      },
    ],
    deliverables: [
      "Kode program bersih bebas syntax & runtime error",
      "Struktur fungsi/class modular sesuai kaidah OOP atau prosedural",
      "Dokumentasi input-output & cara eksekusi di terminal/IDE",
      "Pendampingan debugging jika environment lokal berbeda",
      "Penjelasan cara kerja algoritma untuk persiapan kuis/responsi",
    ],
    problemSolutions: [
      {
        problem:
          "Terjebak error di satu bagian kode berjam-jam padahal waktu pengumpulan tinggal sebentar.",
        solution:
          "Kirimkan potongan kode dan pesan error ke WhatsApp kami; tim langsung melacak root cause dan memperbaikinya dalam hitungan jam.",
      },
      {
        problem:
          "Butuh implementasi algoritma spesifik seperti Dijkstra, A*, Decision Tree, SAW, atau enkripsi AES.",
        solution:
          "Tim engineer kami mengimplementasikan algoritma dari nol beserta test case contoh perhitungan agar mudah diverifikasi.",
      },
    ],
    faqs: [
      {
        question: "Apakah menerima joki coding dengan requirement khusus tanpa library instan?",
        answer:
          "Ya, jika dosen mewajibkan implementasi algoritma manual (misal sorting, linked list, atau perhitungan matriks tanpa library eksternal), kami tulis secara native.",
      },
      {
        question: "Bisa dibantu jelaskan baris kodenya sebelum responsi?",
        answer:
          "Bisa. Setiap penyerahan kode disertai ringkasan alur fungsi dan Anda bebas bertanya lewat WhatsApp bila ada bagian yang ingin dipahami ulang.",
      },
      {
        question: "Bagaimana sistem tarif untuk perbaikan bug kecil?",
        answer:
          "Untuk bug atau error ringan dimulai dari Rp 10.000 per kasus, jauh lebih hemat dibanding membangun ulang dari awal.",
      },
    ],
  },

  uiux: {
    key: "uiux",
    slug: "/joki-ui-ux",
    name: "Joki Desain UI/UX Figma & Prototype Interaktif",
    seoTitle: "Joki Desain UI/UX Figma, Wireframe, Prototype & UX Research",
    seoDescription:
      "Jasa joki desain UI/UX di Figma mulai Rp 35.000: fix layout, desain 1–3 screen, full app clickable prototype, hingga UX research & design system.",
    keywords: [
      "joki ui ux",
      "joki desain figma",
      "jasa prototype figma",
      "joki tugas imk ui ux",
    ],
    heroTitleTop: "Joki Desain UI/UX",
    heroTitleHighlight: "Figma Rapi & Clickable.",
    heroSubtitle:
      "Bikin desain aplikasi web atau mobile di Figma yang estetik, konsisten dengan Auto Layout, dan siap dipresentasikan dengan prototype interaktif untuk tugas IMK maupun lomba.",
    heroImage: {
      src: "/images/service-web-1.svg",
      alt: "Desain antarmuka UI/UX Figma modern dan component system",
    },
    minPrice: 35_000,
    maxPrice: 500_000,
    pricingCategories: ["Desain UI/UX"],
    metrics: [
      {
        label: "Fix Desain Mulai",
        value: "Rp 35rb",
        description: "Perapihan layout, tipografi, dan aset Figma eksisting.",
      },
      {
        label: "Full Prototype",
        value: "8–15 Screen",
        description: "Wireframe, high-fi UI, dan transisi klik siap demo.",
      },
      {
        label: "Hak File Figma",
        value: "100% Edit",
        description: "Link file Figma duplikat penuh + ekspor aset PNG/SVG.",
      },
    ],
    deliverables: [
      "File Figma terstruktur rapi dengan Auto Layout & named layers",
      "Palet warna, skala tipografi, dan komponen tombol/kartu konsisten",
      "Interactive clickable prototype untuk presentasi alur pengguna",
      "Dokumen UX Research (User Persona, Flow, SUS) untuk paket riset",
      "Gratis 2x revisi penyesuaian tampilan sebelum final",
    ],
    problemSolutions: [
      {
        problem:
          "Desain tugas terlihat kaku, jarak antar elemen berantakan, dan tidak punya alur prototype saat didemokan.",
        solution:
          "Kami susun ulang dengan grid modern, Auto Layout Figma, hierarki warna yang jelas, dan tautan prototype interaktif antar halaman.",
      },
      {
        problem:
          "Tugas mata kuliah IMK atau lomba UI/UX menuntut dokumen riset UX selain tampilan antarmuka.",
        solution:
          "Paket Design System & UX Research menyediakan User Persona, Empathy Map, User Flow, hingga rancangan skenario Usability Testing.",
      },
    ],
    faqs: [
      {
        question: "Apakah file Figma diserahkan sepenuhnya kepada saya?",
        answer:
          "Ya, Anda mendapat akses edit penuh pada file Figma beserta aset ikon/ilustrasi yang diekspor ke PNG/SVG.",
      },
      {
        question: "Apakah bisa desain sekaligus dibuatkan kodenya (HTML/React)?",
        answer:
          "Bisa! Anda dapat menggabungkan paket UI/UX dengan paket Joki Website agar tampilan Figma langsung diwujudkan menjadi halaman web responsif.",
      },
      {
        question: "Bagaimana jika saya butuh tambahan halaman di luar paket awal?",
        answer:
          "Penambahan screen tambahan sangat fleksibel—tinggal infokan lewat WhatsApp untuk penyesuaian biaya per layar.",
      },
    ],
  },

  diagram: {
    key: "diagram",
    slug: "/joki-diagram-sistem",
    name: "Joki Diagram UML, Flowmap, DFD & Dokumen SRS",
    seoTitle: "Joki Diagram UML, Flowmap, DFD Level 0–2 & Dokumen SRS/SAD",
    seoDescription:
      "Jasa pembuatan diagram sistem informasi (Use Case, Activity, Sequence, Class Diagram, Flowmap, DFD 0–2) dan dokumen SRS/SAD standar IEEE mulai Rp 10.000.",
    keywords: [
      "joki diagram uml",
      "joki flowmap dfd",
      "joki dokumen srs",
      "jasa buat diagram skripsi",
    ],
    heroTitleTop: "Joki Diagram Sistem",
    heroTitleHighlight: "Presisi & Sinkron BAB 3.",
    heroSubtitle:
      "Hindari coretan revisi dosen karena notasi diagram salah atau tidak konsisten dengan aplikasi. Kami buatkan Flowmap, DFD Level 0–2, UML lengkap, hingga dokumen SRS/SAD IEEE.",
    heroImage: {
      src: "/images/process-overview.svg",
      alt: "Diagram UML, Flowmap, DFD dan arsitektur sistem terstruktur",
    },
    minPrice: 10_000,
    maxPrice: 150_000,
    pricingCategories: ["Diagram & Sistem"],
    metrics: [
      {
        label: "Flowmap & DFD",
        value: "Rp 10rb",
        description: "Diagram konteks hingga DFD Level 2 dengan notasi benar.",
      },
      {
        label: "UML Lengkap",
        value: "4+ Diagram",
        description: "Use Case, Activity, Sequence, Class & State Diagram.",
      },
      {
        label: "Format Output",
        value: "HD + Editable",
        description: "PNG/SVG tajam untuk Word/LaTeX + file sumber Draw.io.",
      },
    ],
    deliverables: [
      "Diagram UML 2.5 (Use Case, Activity, Sequence, Class) saling konsisten",
      "Flowmap proses berjalan/usulan, Context Diagram & DFD Level 0–2",
      "File gambar resolusi tinggi tidak pecah saat dicetak + file `.drawio`",
      "Narasi penjelasan singkat tiap diagram agar siap ditempel ke BAB 3",
      "Dokumen SRS / SAD standar IEEE untuk tugas Rekayasa Perangkat Lunak",
    ],
    problemSolutions: [
      {
        problem:
          "Dosen pembimbing mencoret DFD dan Sequence Diagram karena nama proses, aktor, dan tabel database tidak saling cocok.",
        solution:
          "Kami menyusun seluruh diagram berdasarkan satu peta fitur dan skema database yang sama sehingga aliran data konsisten dari Context Diagram sampai Class Diagram.",
      },
      {
        problem:
          "Gambar diagram buram saat dimasukkan ke dokumen Word skripsi.",
        solution:
          "Kami ekspor dalam resolusi 300 DPI PNG dan SVG sekaligus menyertakan file `.drawio` / StarUML agar mudah diedit ulang kapan saja.",
      },
    ],
    faqs: [
      {
        question: "Tools apa yang digunakan untuk membuat diagram?",
        answer:
          "Kami menggunakan Draw.io (diagrams.net), PlantUML, atau StarUML sesuai permintaan Anda sehingga file sumbernya tetap bisa Anda buka dan sunting ulang.",
      },
      {
        question: "Bisakah menyesuaikan notasi DFD Gane & Sarson atau Yourdon-DeMarco?",
        answer:
          "Bisa. Informasikan standar notasi yang dipakai kampus Anda di chat WhatsApp sebelum pengerjaan dimulai.",
      },
      {
        question: "Apakah bisa pesan diagram dari aplikasi yang sudah saya buat?",
        answer:
          "Tentu. Cukup kirimkan screenshot atau deskripsi fitur aplikasi Anda, tim kami akan memetakan UML dan DFD yang sesuai persis dengan programnya.",
      },
    ],
  },

  database: {
    key: "database",
    slug: "/joki-database-be",
    name: "Joki Database SQL, Desain ERD & RESTful API Backend",
    seoTitle: "Joki Database MySQL/PostgreSQL, ERD & Backend REST API",
    seoDescription:
      "Jasa joki database dan backend mahasiswa: desain ERD ternormalisasi, optimasi query SQL, hingga pembuatan RESTful API Express/Laravel/FastAPI lengkap dengan Postman.",
    keywords: [
      "joki database sql",
      "joki erd normalisasi",
      "joki backend rest api",
      "jasa query mysql postgresql",
    ],
    heroTitleTop: "Joki Database & Backend",
    heroTitleHighlight: "Cepat, Rapi & Terdokumentasi.",
    heroSubtitle:
      "Mulai dari normalisasi tabel ERD dan query SQL kompleks Rp 50.000 hingga pengembangan RESTful API backend dengan autentikasi JWT dan koleksi uji Postman.",
    heroImage: {
      src: "/images/about-bento.svg",
      alt: "Skema ERD database relasional dan arsitektur RESTful API",
    },
    minPrice: 50_000,
    maxPrice: 1_200_000,
    pricingCategories: ["Database & Backend"],
    metrics: [
      {
        label: "Desain ERD & SQL",
        value: "Rp 50rb",
        description: "Normalisasi 1NF–3NF, relasi foreign key & query JOIN.",
      },
      {
        label: "REST API Standar",
        value: "Rp 350rb",
        description: "CRUD, JWT Auth, validasi input & koleksi Postman.",
      },
      {
        label: "Engine Populer",
        value: "SQL / NoSQL",
        description: "MySQL, PostgreSQL, SQLite, hingga MongoDB & Prisma.",
      },
    ],
    deliverables: [
      "Diagram ERD (Chen / Crow's Foot) dan tabel kamus data",
      "Script DDL/DML SQL lengkap dengan relasi foreign key dan dummy data",
      "Source code REST API (Node.js/Express, NestJS, Laravel, atau FastAPI)",
      "Koleksi Postman / Swagger siap uji seluruh endpoint oleh frontend/mobile",
      "Panduan import database & konfigurasi file `.env` lokal",
    ],
    problemSolutions: [
      {
        problem:
          "Struktur tabel tugas akhir masih redundan dan query laporan lambat saat menggabungkan banyak tabel.",
        solution:
          "Kami lakukan normalisasi hingga 3NF, menambahkan indeks relasi yang tepat, dan menyusun query JOIN/aggregasi yang efisien.",
      },
      {
        problem:
          "Tim frontend atau mobile butuh API yang cepat jadi dan mudah dites sebelum presentasi kelompok.",
        solution:
          "Setiap endpoint REST API kami lengkapi dengan dokumentasi Postman serta format respons JSON yang konsisten.",
      },
    ],
    faqs: [
      {
        question: "Apakah melayani tugas normalisasi database dari studi kasus bon/formulir?",
        answer:
          "Ya, kirimkan foto nota, formulir, atau studi kasus dari dosen, kami buatkan tahapan 1NF, 2NF, 3NF beserta diagram ERD dan file SQL-nya.",
      },
      {
        question: "Backend framework apa yang paling direkomendasikan untuk tugas kuliah?",
        answer:
          "Untuk proyek JS/TS kami sarankan Express atau Next.js API; untuk PHP kami gunakan Laravel; dan untuk integrasi AI/Python kami gunakan FastAPI.",
      },
      {
        question: "Apakah termasuk bantuan deploy database & backend ke server?",
        answer:
          "Bisa digabungkan dengan paket Setup Cloud VPS & Deploy Server agar API langsung bisa diakses secara publik dari HP atau laptop penguji.",
      },
    ],
  },

  hosting: {
    key: "hosting",
    slug: "/setup-domain-hosting",
    name: "Setup Domain, SSL, Deploy cPanel & Cloud VPS",
    seoTitle: "Jasa Setup Domain, SSL HTTPS, Deploy cPanel & Cloud VPS Mahasiswa",
    seoDescription:
      "Jasa deploy website dan backend proyek kuliah/skripsi ke domain, SSL HTTPS, shared hosting cPanel, hingga Cloud VPS Ubuntu Nginx/Docker mulai Rp 25.000.",
    keywords: [
      "jasa deploy website",
      "setup domain ssl",
      "deploy laravel cpanel",
      "setup vps mahasiswa",
    ],
    heroTitleTop: "Setup Domain & Hosting",
    heroTitleHighlight: "Online Bebas Error 500.",
    heroSubtitle:
      "Mau presentasi skripsi tapi aplikasi masih jalan di localhost? Kami bantu pasang custom domain, SSL HTTPS, deploy Laravel/PHP ke cPanel, hingga setup Cloud VPS mulai Rp 25.000.",
    heroImage: {
      src: "/images/why-choose-us.svg",
      alt: "Konfigurasi DNS domain, sertifikat SSL HTTPS dan deployment server",
    },
    minPrice: 25_000,
    maxPrice: 200_000,
    pricingCategories: ["Setup Domain & Hosting"],
    metrics: [
      {
        label: "Domain & SSL",
        value: "Rp 25rb",
        description: "Setting DNS + gembok HTTPS aktif dalam hitungan jam.",
      },
      {
        label: "Deploy cPanel",
        value: "Rp 50rb",
        description: "Upload script, import SQL & bereskan error `.htaccess`.",
      },
      {
        label: "Cloud VPS",
        value: "Rp 200rb",
        description: "Nginx, PM2/Docker, database server & auto-SSL Certbot.",
      },
    ],
    deliverables: [
      "Konfigurasi DNS domain (Cloudflare / registrar lokal) hingga propagasi aktif",
      "Pemasangan sertifikat SSL HTTPS otomatis (tanpa warning browser)",
      "Deployment aplikasi web/API ke cPanel, Vercel, Railway, atau Cloud VPS",
      "Import database produksi + penyesuaian `.env` & izin folder storage",
      "Uji coba langsung seluruh rute & aset gambar di URL publik",
    ],
    problemSolutions: [
      {
        problem:
          "Aplikasi jalan lancar di localhost XAMPP, tapi muncul Error 500 atau gambar tidak tampil saat diupload ke cPanel.",
        solution:
          "Kami perbaiki konfigurasi `.htaccess`, versi PHP/ekstensi, symlink storage, dan kredensial database hingga seluruh halaman tampil normal.",
      },
      {
        problem:
          "Belum paham cara setting Nginx reverse proxy dan PM2 di VPS Ubuntu untuk aplikasi Next.js atau Node.js.",
        solution:
          "Tim kami setup seluruh stack VPS Ubuntu (Nginx, Node.js/Docker, PM2, PostgreSQL, Certbot SSL) dan menyerahkan panduan cara update kode ulang.",
      },
    ],
    faqs: [
      {
        question: "Apakah harga paket sudah termasuk pembelian domain atau sewa VPS?",
        answer:
          "Harga paket adalah jasa konfigurasi & deployment. Pembelian domain atau sewa server menggunakan akun milik Anda sendiri agar kepemilikan penuh ada di tangan Anda (kami bantu pilihkan yang paling hemat jika belum punya).",
      },
      {
        question: "Berapa lama website bisa langsung diakses online?",
        answer:
          "Untuk setup domain/SSL dan deploy cPanel umumnya selesai dalam 1–12 jam tergantung kecepatan propagasi DNS registrar.",
      },
      {
        question: "Apakah bisa bantu deploy backend Python / AI atau bot ke VPS?",
        answer:
          "Ya, paket Setup Cloud VPS mendukung deploy aplikasi Node.js, Next.js, Laravel, hingga Python FastAPI/Streamlit menggunakan Docker atau systemd/PM2.",
      },
    ],
  },
};

export const JOKI_SERVICE_LIST: JokiServiceDefinition[] =
  Object.values(JOKI_SERVICES);
