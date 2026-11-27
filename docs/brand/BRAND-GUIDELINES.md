# JuruKode & JuruKode Joki — Brand & Logo Guidelines

> Panduan ringkas penggunaan identitas visual untuk seluruh tim developer, desain, dan konten media sosial.

---

## 1. Konsep & Arsitektur Brand

- **Ide Utama (`JK Monolith`):** Monogram geometris huruf **J** dan **K** yang disatukan jarak negatif tipis dan kemiringan tepat 60°—melambangkan kepresisian perajin ahli (*Juru*) dalam merancang sistem dan kode.
- **Sistem Dual-Segment:**
  - **`JuruKode` (`jurukode.id`):** Identitas induk untuk segmen UMKM & Bisnis (*Royal Blue* `#145CF2` + *Charcoal* `#111827`). Menggunakan simbol `JK Monolith` murni.
  - **`JuruKode Joki` (`joki.jurukode.id`):** Sub-brand untuk segmen Mahasiswa & Tugas IT (*Indigo* `#4F46E5` + *Charcoal* `#111827`). Menggunakan simbol `JK Spark` (monogram `JK` dengan aksen berlian di kanan atas).
- **Varian Master:** Horizontal Lockup (utama untuk header website), Stacked Lockup, Symbol-only (avatar/icon), Small-size Symbol (`16–32 px` favicon), dan App Icon (rounded tile).
- **Folder Aset:**
  - `docs/brand/masters/` — SVG master simbol dan lockup
  - `docs/brand/jurukode/` — varian warna, monokrom, hitam/putih, PNG, serta web icon set untuk `jurukode.id`
  - `docs/brand/jurukode-joki/` — varian warna, monokrom, hitam/putih, PNG, serta web icon set untuk `joki.jurukode.id`
  - `docs/brand/presentation-board.html` & `docs/brand/slides/` — papan presentasi & mockup industri

---

## 2. Ruang Kosong (*Clear Space*)

Sisakan ruang kosong minimal **`1 × s`** di sekeliling logo pada keempat sisi, di mana **`s`** adalah **lebar batang huruf J** pada simbol. Ruang kosong ini bersifat proporsional (mengikuti skala ukuran logo), bukan jarak piksel tetap.

---

## 3. Ukuran Minimum

| Varian | Layar (Digital) | Cetak (Print) | Catatan |
|---|---|---|---|
| **Horizontal Lockup** | Lebar min. `110 px` | Lebar min. `28 mm` | Header, dokumen proposal, invoice |
| **Symbol-only** | `24 px` | `8 mm` | Avatar sosmed, watermark |
| **Small-size / Favicon** | `16 px` | `6 mm` | Gunakan `*-favicon.svg` / `favicon.ico` (cut celah lebih lebar) |

---

## 4. Palet Warna Resmi

| Peran | Nama | HEX | RGB | CMYK (Cetak) | Dipakai di |
|---|---|---|---|---|---|
| **Primary B2B** | Royal Blue | `#145CF2` | `20, 92, 242` | `92, 62, 0, 5` | `jurukode.id` (`JuruKode`) |
| **Primary Hover B2B** | Deep Royal | `#0F4CD1` | `15, 76, 209` | `93, 64, 0, 18` | Hover & aksen sekunder B2B |
| **Primary Student** | Electric Indigo | `#4F46E5` | `79, 70, 229` | `66, 69, 0, 10` | `joki.jurukode.id` (`JuruKode Joki`) |
| **Primary Hover Student** | Deep Indigo | `#4338CA` | `67, 56, 202` | `67, 72, 0, 21` | Hover & aksen sekunder Joki |
| **Ink Primary** | Charcoal Slate | `#111827` | `17, 24, 39` | `56, 38, 0, 85` | Huruf J simbol, heading, teks utama |
| **Surface Dark** | Obsidian | `#0A0B0E` | `10, 11, 14` | `29, 21, 0, 95` | Footer gelap & background presentasi |
| **Surface Light** | Cloud Gray / White | `#F3F4F6` / `#FFFFFF` | `243, 244, 246` | `1, 1, 0, 4` | Latar section bergantian |

**Pasangan Latar yang Disetujui:**
- Logo penuh warna (`#111827` + `#145CF2` / `#4F46E5`) di atas `#FFFFFF` atau `#F3F4F6`.
- Versi putih (`*-white.svg`) di atas `#145CF2`, `#4F46E5`, atau `#0A0B0E`.
- Versi hitam (`*-black.svg`) di atas cetak dokumen hitam-putih atau media satu warna.
- Di atas foto ramai, selalu gunakan versi `*-app-icon.svg` (kotak tumpul solid) atau beri latar kontras yang tenang.

---

## 5. Tipografi

- **Display & UI:** `Plus Jakarta Sans` (Regular `400`, Medium `500`, SemiBold `600`, Bold `700`) — berlisensi *SIL Open Font License (OFL)*.
- **Fallback Web:** `ui-sans-serif, system-ui, sans-serif`.
- **Aturan Cetak/Vendor:** File lockup SVG (`jurukode-horizontal.svg`, `jurukode-stacked.svg`, `jurukode-joki-horizontal.svg`) memakai tag `<text>` dengan referensi `Plus Jakarta Sans`; saat mengirim ke percetakan/konveksi, konversi teks lockup menjadi *vector outlines* terlebih dahulu.

---

## 6. Larangan (*Don'ts*)

- Jangan menarik/memipihkan proporsi simbol atau wordmark.
- Jangan mengganti warna di luar palet resmi (`#145CF2` hanya untuk B2B `JuruKode`; `#4F46E5` hanya untuk `JuruKode Joki`).
- Jangan mencampur logo atau badge `JuruKode Joki` ke halaman/materi B2B `jurukode.id`.
- Jangan memutar simbol, menambah *drop shadow*, glow, atau gradasi di luar master resmi.
- Jangan mengetik ulang kata *"JuruKode"* dengan font lain untuk dijadikan logo baru.

---

## 7. Kontak & Pemeliharaan File

- **Master & Ekspor:** Tersimpan di `docs/brand/` serta komponen live di `packages/ui/src/components/BrandLogo.tsx`.
- **Integrasi Web:** `apps/agency/app/` (`favicon.ico`, `icon.svg`, `apple-icon.png`) dan `apps/joki/app/` (`favicon.ico`, `icon.svg`, `apple-icon.png`).
