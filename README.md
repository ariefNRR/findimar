# Findimar Ecosystem — Website (HTML, CSS, JS)

Replika tampilan situs Google Sites **Findimar** (`sites.google.com/view/findimar`) dalam bentuk kode biasa
yang bisa dibuka dan diedit di **Visual Studio Code**. Menu, banner, warna, font, dan isi tiap halaman
dibuat sama seperti aslinya.

## Cara membuka

1. Ekstrak file zip, lalu di VS Code pilih **File → Open Folder…** dan buka folder `findimar`.
2. Pasang ekstensi **Live Server** (VS Code akan menawarkannya otomatis karena ada `.vscode/extensions.json`).
3. Klik kanan `index.html` → **Open with Live Server**. Situs terbuka di `http://127.0.0.1:5500`.

> Bisa juga dobel-klik `index.html` langsung, tapi **video YouTube di halaman Materi** biasanya hanya
> mau tampil kalau dibuka lewat server (Live Server), bukan dari `file://`.

## Struktur folder

```
findimar/
├── index.html                  → Halaman Muka
├── materi.html                 → Materi (tombol Google Drive + 9 video YouTube)
├── mitra-kami.html             → Mitra Kami (kartu pilihan: Desa Genjahan / Sanggar)
├── desa-genjahan.html          → (halaman lama, tidak lagi ditautkan — menu Desa Genjahan kini ke web Apps Script)
├── sanggar-pantai-dalam.html   → Mitra Kami › Sanggar Pantai Dalam
├── ruang-kolaborasi.html       → Ruang Kolaborasi
├── assets/
│   ├── css/style.css           → semua tampilan (warna, font, header, banner, responsif)
│   ├── js/main.js              → header saat scroll, dropdown, menu HP, pencarian, tombol info
│   ├── js/search-index.js      → teks tiap halaman untuk fitur pencarian (ikon kaca pembesar)
│   ├── img/                    → banner, logo, foto tim & kegiatan
│   └── fonts/                  → Oswald & Open Sans (lokal, lisensi OFL)
└── .vscode/                    → rekomendasi ekstensi Live Server
```

## Fitur yang ditiru dari Google Sites

- Header tetap di atas: transparan di atas banner, berubah **putih** saat halaman di-scroll.
  Di halaman dengan banner gelap (Mitra Kami, Desa Genjahan, Sanggar) teks menu berwarna putih.
- Menu aktif diberi kotak hitam; **Mitra Kami** punya dropdown (Desa Genjahan, Sanggar Pantai Dalam).
- Judul banner pakai font **Oswald** dengan garis bawah hijau `#0d904f`.
- Ikon 🔍 membuka bar **Search this site** (mencari isi semua halaman).
- Tombol ⓘ di kiri bawah dan footer "Terimakasih, Sanggar Belajar Pantai Dalam Malaysia".
- Responsif: di layar kecil (≤ 1000px) menu berubah jadi tombol ☰ dengan menu samping.

## Cara mengedit

| Mau mengubah… | Edit di |
|---|---|
| Teks / isi halaman | file `.html` halaman tersebut |
| Warna hijau tema | `assets/css/style.css` → `--accent` dan `--button` di bagian `:root` |
| Gambar banner | ganti file di `assets/img/` (nama sama), atau ubah `.hero--…` di `style.css` |
| Menu navigasi | blok `<nav class="main-nav">` **dan** `<aside class="drawer">` di **setiap** file HTML |
| Hasil pencarian | `assets/js/search-index.js` (perbarui teksnya kalau isi halaman diubah) |

## Catatan

- Gambar diambil dari situs aslinya (dipotong dari tampilan di browser), jadi resolusinya mengikuti ukuran tampil.
  Kalau punya file foto aslinya, cukup timpa file dengan nama yang sama di `assets/img/`.
- Tombol Keuangan / Pemasaran / Produk menuju folder Google Drive yang sama seperti di situs asli.
- Menu ⓘ (Google Sites / Report abuse / Page details) hanya tiruan tampilan.
