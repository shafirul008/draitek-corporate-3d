# Draitek International — 3D Corporate Website

Scroll-driven 3D interactive website for **Draitek International Sdn Bhd**.
A central object explodes layer by layer as the visitor scrolls, revealing the technology ecosystem behind AVIT, Troqai and other platforms.

> **Draitek — A Malaysian Technology Startup, Built for the World.**

## Quick start

```bash
npm install
npm run dev      # Buka http://localhost:5173
```

## Build & preview

```bash
npm run build    # Output: dist/
npm run preview  # Preview production build secara lokal
```

## Folder structure

```
src/
  components/3d/      Canvas, model 3D, animasi lautan
  components/scroll/  Scroll timeline, bab (chapter) management
  components/layout/  Navbar, footer, logo, section utils
  sections/           Hero, Technology, Ecosystem, Vision, About, Contact
  data/               ★ Semua teks dan kandungan — edit di sini
  styles/             Tema warna Tailwind, tipografi
public/
  models/             Model 3D .glb / .gltf (akan datang)
  textures/           Tekstur dan bahan visual
  images/             Logo, imej dan aset korporat
tests/                Ujian automatik
.github/workflows/    CI — semakan dan build automatik
```

## Mengemas kini kandungan

Semua teks website disimpan dalam `src/data/`:

| Fail | Apa yang dikawal |
|------|-------------------|
| `company.ts` | Nama syarikat, slogan, hubungi, navigasi, hero, about |
| `products.ts` | Produk (AVIT, Troqai dll.) — tambah/ubah di sini |
| `technology.ts` | Lapisan teknologi (Identity, Data, Smart Systems dll.) |
| `chapters.ts` | Bab scroll (masa muncul, tajuk, nombor) |
| `vision.ts` | Bab 04 — tiang visi |

Edit fail, simpan, dan website dikemas kini secara automatik semasa `npm run dev`.

## Tema warna

Warna tema di `src/styles/index.css` (bawah `@theme`):
- **Navy:** `#030816` → `#1a3266`
- **Electric blue:** `#3ab8ff` (utama)
- **Violet:** `#7c5cff` (aksen)

## Tech stack

| Teknologi | Peranan |
|-----------|---------|
| React 19 + TypeScript | Struktur website |
| Vite 8 | Dev server & production build |
| Three.js + React Three Fiber + Drei | Grafik & scene 3D |
| GSAP ScrollTrigger | Animasi mengikut scroll |
| Tailwind CSS 4 | Reka bentuk & responsive |
| GitHub Actions | CI — lint & build |

## Deployment ke Hostinger

1. `npm run build`
2. Muat naik kandungan folder `dist/` ke `public_html` di Hostinger (File Manager atau FTP).
3. Pastikan tiada `.htaccess` yang menghalang fail `.js`.

## License

© Draitek International Sdn Bhd. All rights reserved.
