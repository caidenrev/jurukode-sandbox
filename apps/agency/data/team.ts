import type { TeamMemberItem } from "@jurukode/ui";

export const AGENCY_TEAM_MEMBERS: TeamMemberItem[] = [
  {
    id: "team-bima-pradipta",
    name: "Bima Pradipta",
    role: "Founder & Principal Solution Architect",
    division: "Architecture & Lead",
    bio: "Memimpin desain arsitektur sistem B2B, skema database PostgreSQL multi-cabang, dan penyelarasan SOP operasional klien.",
    isLead: true,
  },
  {
    id: "team-nadia-putri",
    name: "Nadia Putri Wijaya",
    role: "Head of Product & Engineering Delivery",
    division: "Delivery & Product",
    bio: "Mengawal perencanaan sprint mingguan, standar kode bersih, dan kelancaran serah terima sistem hingga pasca-rilis.",
    isLead: true,
  },
  {
    id: "team-rafi-akbar",
    name: "Rafi Akbar",
    role: "Lead Frontend & UI/UX Engineer",
    division: "Frontend & Design",
    bio: "Merancang antarmuka web modern di Figma, arsitektur Next.js berkecepatan tinggi, dan optimasi SEO teknis.",
    isLead: false,
  },
  {
    id: "team-dewi-anggraini",
    name: "Dewi Anggraini",
    role: "Senior Backend & Payment Engineer",
    division: "Backend & API",
    bio: "Mengembangkan REST API berkinerja tinggi, webhook rekonsiliasi QRIS/Virtual Account, dan integrasi sistem ERP.",
    isLead: false,
  },
  {
    id: "team-kevin-santoso",
    name: "Kevin Santoso",
    role: "AI & Automation Specialist",
    division: "AI Engineering",
    bio: "Membangun alur chatbot layanan pelanggan internal, pipeline RAG dokumen perusahaan, dan automasi proses bisnis.",
    isLead: false,
  },
  {
    id: "team-tania-kusuma",
    name: "Tania Kusuma",
    role: "QA & Cloud DevOps Engineer",
    division: "QA & DevOps",
    bio: "Menjalankan pengujian end-to-end otomatis, konfigurasi VPS Docker, serta pemantauan uptime 24/7.",
    isLead: false,
  },
];
