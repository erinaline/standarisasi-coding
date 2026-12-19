# Tugas Mandiri — Pengujian dan Integrasi Kode

## Deskripsi

Project ini menerapkan pengujian unit dan integrasi berkelanjutan (Continuous Integration/CI) pada modul `ShoppingCart`. Fitur yang diuji meliputi penambahan barang, penghapusan barang, perhitungan subtotal, perhitungan total dengan diskon dan pajak, penghitungan jumlah barang, serta pengosongan keranjang.

Pengujian ditulis menggunakan pola Arrange–Act–Assert (AAA). Setiap nama test menggunakan pola `should...when...` agar tujuan pengujian mudah dipahami.

## Teknologi

- Node.js 20
- Jest 29 untuk unit testing dan coverage
- ESLint 8 untuk pemeriksaan kualitas kode
- Prettier 3 untuk konsistensi format
- GitHub Actions untuk CI otomatis

## Persyaratan

- Node.js versi 20 atau lebih baru
- npm
- Git (untuk menghubungkan project ke GitHub)

## Instalasi dan Pengujian

```bash
npm install
npm test
npm run test:coverage
npm run lint
npm run format:check
npm run coverage:check
```

Untuk memperbaiki format secara otomatis:

```bash
npm run format
```

## Aturan Keranjang Belanja

1. Nama barang wajib berupa teks dan tidak boleh kosong.
2. Harga wajib berupa angka terbatas (finite) dan tidak boleh negatif.
3. Kuantitas harus berupa bilangan bulat positif. Jika tidak diberikan, kuantitas bernilai satu.
4. Penambahan barang dengan nama yang sama akan menambah kuantitas barang yang sudah ada.
5. Barang yang tidak ditemukan tidak dapat dihapus.
6. Tarif diskon dan pajak berada pada rentang 0 sampai 1 (0%–100%).
7. Diskon diterapkan sebelum pajak. Total akhir dibulatkan ke bilangan bulat terdekat.

## Struktur Project

```text
.
├── .github/
│   └── workflows/
│       └── ci.yml
├── src/
│   └── ShoppingCart.js
├── tests/
│   └── ShoppingCart.test.js
├── .eslintrc.json
├── .gitignore
├── .prettierrc.json
├── jest.config.js
├── package.json
└── README.md
```

## Continuous Integration

Workflow GitHub Actions berjalan ketika ada push ke branch `main` atau `develop`, serta ketika ada pull request menuju `main`. Pipeline memasang dependency menggunakan `npm install`, menjalankan ESLint, memeriksa format Prettier, menjalankan test beserta coverage threshold, lalu mengunggah laporan coverage sebagai artifact.

## Hasil Pengujian

Jumlah test case, persentase coverage, dan status CI harus diisi berdasarkan hasil eksekusi aktual. Target coverage minimum pada konfigurasi Jest adalah 80% untuk statements, branches, functions, dan lines.

## Identitas

- Nama: [Isi nama lengkap]
- NIM: [Isi NIM]
- Repository GitHub: [Isi URL repository]
