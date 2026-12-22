# Little Things — Private Space ♡

Website sederhana berbasis HTML/CSS/JS statis yang di-deploy lewat GitHub Pages:
https://muhamadirpannnn.github.io/MyPoet/

## Alur Halaman

1. **`index.html`** — Menu awal masuk dengan tampilan ala kata sandi 8 angka (keypad & keyboard). Saat angka yang benar dimasukkan, halaman otomatis terbuka dengan animasi menuju menu pilihan 3 ruang tanpa tombol "Open".
2. **`nostalgia.html`** — *Chapter 01: Ruang Nostalgia* (kenangan lama & musik latar).
3. **`ruang-comingsoon.html`** — *Chapter 02: Ruang Cerita* (halaman coming soon).
4. **`ruang-kesehatan.html`** — *Chapter 03: Ruang Bertumbuh* (catatan ringan seputar kesehatan).

## Struktur Folder

```text
MyPoet/
├── index.html              ← Menu awal (PIN otomatis) + beranda 3 ruang
├── nostalgia.html          ← Ruang Nostalgia
├── ruang-comingsoon.html   ← Ruang Cerita (coming soon)
├── ruang-kesehatan.html    ← Ruang Bertumbuh
├── ruang1.html             ← File lama (tidak terhubung dari menu utama)
├── style.css               ← Stylesheet lama (tidak dipakai halaman aktif)
├── assets/
│   └── images/             ← Foto, video, dan audio
└── README.md
```

## Cara Mengubah Kode Masuk

Buka `index.html`, lalu ubah baris ini di dalam tag `<script>`:

```js
const SECRET_CODE = '12052026';
```

> Catatan: kode ini dibuat untuk pengalaman masuk yang lebih seru (bukan sistem keamanan/verifikasi ketat).
