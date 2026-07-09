# FRONTEND_RULES.md

> Frontend Engineering Rules for Portfolio Website

---

# PURPOSE

Dokumen ini berisi aturan implementasi frontend yang WAJIB diikuti oleh seluruh AI Agent maupun developer ketika melakukan perubahan pada website portfolio.

Dokumen ini **bukan** berisi filosofi desain.

Filosofi desain utama tetap berada pada:

```
.agents/skills/frontend-design/SKILL.md
```

Apabila terjadi konflik antara dokumen ini dengan SKILL.md, maka **SKILL.md menjadi sumber kebenaran utama**.

---

# SOURCE OF TRUTH

Urutan prioritas implementasi frontend adalah:

1. SKILL.md
2. FRONTEND_RULES.md
3. Existing Design System
4. Existing Component Library
5. Existing Source Code

---

# GENERAL PRINCIPLES

Setiap perubahan frontend harus memenuhi prinsip berikut:

- Clean Code
- Reusable Component
- Consistent Design
- Maintainability
- Scalability
- Accessibility
- Responsive First
- Design System First

Hindari:

- Duplicate Code
- Duplicate Styling
- Hardcoded Value
- Hardcoded Color
- Inline Styling yang tidak diperlukan
- Technical Debt

---

# ANIMATION RULES

## Animation Library

Gunakan **HANYA**:

- Framer Motion

Dilarang menggunakan:

- GSAP
- AOS
- Animate.css
- Anime.js
- atau library animasi lainnya

---

## Scroll Animation

Gunakan pola berikut:

```tsx
initial
whileInView
viewport={{ once: true }}
```

Contoh:

```tsx
<motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
>
```

---

## Hover Animation

Gunakan:

```tsx
whileHover
```

---

## Tap Animation

Gunakan:

```tsx
whileTap
```

---

## Motion Reference

Sebelum membuat animasi baru, gunakan implementasi berikut sebagai referensi utama:

- CompetitionsSection
- ProjectsSection

Pastikan gaya animasi baru tetap konsisten.

---

# COLOR & THEME RULES

## DILARANG

Jangan pernah menggunakan:

```tsx
bg-[#111]

text-[#f4f7f6]

border-[#ddd]
```

atau warna HEX lainnya.

Hindari juga:

- rgb(...)
- rgba(...)
- hsl(...)
- arbitrary color Tailwind

kecuali benar-benar dibutuhkan dan telah disetujui.

---

## SOURCE OF TRUTH

Seluruh warna berasal dari:

```
src/app/globals.css
```

---

## Gunakan Semantic Color

Selalu gunakan:

```
bg-background
bg-card
bg-primary
bg-secondary

text-foreground
text-muted-foreground
text-primary

border-border
```

Jangan menambahkan warna baru tanpa persetujuan.

---

# RESPONSIVE RULES

Gunakan Fluid Typography.

Hindari:

```tsx
text-4xl md:text-6xl lg:text-7xl
```

Gunakan:

```tsx
text-[clamp(minimum,preferred,maximum)]
```

Contoh:

```tsx
text-[clamp(2.5rem,5vw,4.5rem)]
```

Pastikan layout optimal pada:

- Mobile
- Tablet
- Laptop
- Desktop
- Ultra Wide

---

# COMPONENT RULES

Jangan membuat UI dari nol apabila komponen serupa sudah tersedia.

Gunakan reusable component yang sudah ada.

---

## Container

Seluruh section baru WAJIB menggunakan:

```tsx
<Container>
```

---

## Section Heading

Gunakan:

```tsx
<SectionHeader
    eyebrow=""
    title=""
/>
```

Jangan membuat heading baru dengan style berbeda.

---

## Button

Gunakan:

```
src/components/ui/button.tsx
```

---

## Badge

Gunakan:

```
src/components/ui/badge.tsx
```

---

## Card

Gunakan Card yang telah distandarisasi.

Jangan membuat Card baru apabila style yang dibutuhkan sudah tersedia.

---

## Reusable Principle

Jika sebuah UI akan digunakan lebih dari satu kali:

Jangan copy-paste.

Buat reusable component.

---

# TYPOGRAPHY RULES

Ikuti filosofi pada:

```
SKILL.md
```

Secara umum:

Heading:

- font-serif
- font-normal

Body:

- font-sans
- leading-relaxed

Jangan mencampur gaya typography tanpa alasan.

---

# SPACING RULES

Whitespace merupakan bagian dari desain.

Pastikan:

- margin konsisten
- padding konsisten
- section spacing konsisten
- grid konsisten

Hindari layout yang terlalu rapat.

---

# DESIGN SYSTEM

Sebelum membuat:

- Button
- Card
- Badge
- Dialog
- Input
- Section

Pastikan belum tersedia.

Jika sudah ada:

Gunakan component tersebut.

Jangan membuat implementasi baru.

---

# IMPLEMENTATION CHECKLIST

Sebelum menyatakan implementasi selesai, pastikan:

✓ Mengikuti SKILL.md

✓ Mengikuti FRONTEND_RULES.md

✓ Menggunakan Framer Motion

✓ Tidak menggunakan GSAP

✓ Tidak menggunakan warna HEX

✓ Menggunakan Design Tokens

✓ Menggunakan semantic color

✓ Menggunakan reusable component

✓ Menggunakan Container

✓ Menggunakan SectionHeader

✓ Menggunakan Button bawaan

✓ Menggunakan Badge bawaan

✓ Typography konsisten

✓ Responsive

✓ Tidak menambah duplicate code

✓ Tidak menambah duplicate styling

✓ Tidak menambah Technical Debt

---

# WHEN IN DOUBT

Jika ragu terhadap:

- desain
- animasi
- typography
- spacing
- layout
- component

WAJIB membaca kembali:

```
.agents/skills/frontend-design/SKILL.md
```

Jangan membuat asumsi sendiri.

---

# BEFORE WRITING CODE

Sebelum membuat file baru:

1. Cari apakah komponen serupa sudah ada.
2. Gunakan kembali jika memungkinkan.
3. Jika perlu membuat komponen baru, jelaskan mengapa komponen yang ada tidak dapat digunakan.
4. Pastikan komponen baru mengikuti Design System.

Jangan membuat komponen baru tanpa alasan yang jelas.

1. Patokan Animasi: Gunakan Hanya Framer Motion atua GSAP 🎥
Jadi, jika Anda ingin menambahkan animasi baru (seperti teks muncul, gambar bergeser, dll), wajib menggunakan komponen <motion.div> dari framer-motion. Tapi jika menggunakan GSAP pastikan tidak terjadi konflik atau berantakan

Untuk efek Scroll (muncul saat di-scroll): Gunakan prop initial, whileInView, dan viewport={{ once: true }}.
Untuk efek Klik/Sentuh (Tactile): Gunakan prop whileHover dan whileTap.
Panduan Kode: Anda bisa melihat CompetitionsSection atau ProjectsSection sebagai referensi (blueprint) cara menggunakan Framer Motion yang bersih.
2. Patokan Warna & Tema: Dilarang Keras Menggunakan Warna HEX 🎨
Jangan pernah lagi mengetik kode warna hardcode seperti bg-[#111] atau text-[#f4f7f6].

Sumber Kebenaran (Source of Truth): Semua warna sudah diatur di src/app/globals.css.
Cara Penggunaan: Gunakan warna semantik Tailwind seperti bg-background, bg-card, text-foreground, text-muted-foreground, atau text-primary. Dengan begitu, jika suatu saat Anda ingin membuat Dark Mode, aplikasinya akan berubah secara otomatis!
3. Patokan Tata Letak & Ukuran (Responsive): Gunakan Fluid Typography 📐
Hindari menggunakan pengaturan ukuran yang kaku berganti-ganti seperti text-4xl md:text-6xl lg:text-7xl.

Solusi: Gunakan rumus text-[clamp(ukuran_terkecil, ukuran_fleksibel_vw, ukuran_terbesar)].
Contoh: text-[clamp(2.5rem,5vw,4.5rem)]. Ini akan menjamin teks menyusut dan membesar secara mulus bagaikan cairan di segala layar, mulai dari layar HP terkecil hingga Smart TV raksasa.
4. Patokan Struktur Komponen: Manfaatkan Reusable UI 🧩
Jika Anda ingin membuat seksi halaman baru, jangan mendesain semuanya dari nol.

Bungkus (Container): Selalu bungkus halaman Anda dengan komponen <Container>.
Judul (Heading): Gunakan komponen <SectionHeader eyebrow="Judul Kecil" title="Judul Utama" />.
Elemen Kecil: Gunakan <Badge> dan <Button> dari folder src/components/ui/ agar bentuknya konsisten di seluruh web.
5. Patokan Filosofi Desain: Dokumen Frontend Design Skill 📖
Setiap kali merasa ragu mengenai arah estetika, baca kembali berkas rahasia: .agents/skills/frontend-design/SKILL.md. Di sana tertulis filosofi dasar portfolio Anda: "Editorial Brutalism". Ingat aturannya:

Judul Besar & Elegan: Selalu gunakan font-serif (DM Serif Display) dengan ketebalan standar (font-normal) agar karakternya tajam.
Teks Deskripsi: Selalu gunakan font-sans (Manrope) dengan leading-relaxed (jarak baris lapang) agar mudah dibaca.
Kerapian: Ruang kosong (whitespace / margin) yang lebar adalah kemewahan, jangan buat komponen terlalu berdempetan.

# FINAL GOAL

Setiap perubahan frontend harus membuat website semakin:

- Konsisten
- Modern
- Premium
- Elegan
- Mudah dipelihara
- Mudah dikembangkan
- Mengikuti Design System
- Bebas dari Technical Debt

Perubahan tidak boleh mengurangi kualitas visual maupun kualitas engineering project.