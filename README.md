# BelajarPas

Kuis gaya belajar untuk siswa SMA dan mahasiswa. Delapan pertanyaan, hasil visual, auditori, atau kinestetik, plus empat tips singkat.

Proyek demo untuk tes AI Product & Web Developer. Bukan produk komersial.

## Halaman

- `index.html` — landing page
- `kuis.html` — aplikasi kuis
- `assets/style.css` — seluruh tampilan
- `assets/quiz.js` — alur kuis, penilaian, formulir, hasil
- `screenshots/` — tangkapan layar desktop dan ponsel

## Menjalankan

Tanpa build step. Buka `index.html` langsung, atau jalankan server statis:

```sh
python -m http.server 4173
```

Lalu buka `http://127.0.0.1:4173/`.

## Cara kerja

1. Pengguna menjawab delapan pertanyaan. Setiap pilihan menambah skor satu gaya.
2. Persentase dihitung dari jumlah jawaban, dibulatkan dengan metode sisa terbesar supaya totalnya 100%.
3. Kalau dua gaya berjarak satu poin atau kurang, hasil menampilkan gaya pendamping beserta dua tips tambahan.
4. Nama dan email divalidasi di browser, lalu hanya dipakai untuk menyapa pengguna di halaman hasil. Tidak ada server, tidak ada basis data, tidak ada pengiriman email.
5. Tombol "Salin hasil" menyalin ringkasan ke papan klip. Kalau browser menolak, teks disalin lewat fallback `execCommand`.

## Catatan teknis

- HTML, CSS, dan JavaScript tanpa dependensi.
- Responsif dari lebar 360 px. Navigasi dan kartu menyesuaikan di bawah 680 px.
- Fokus keyboard terlihat. Tombol 1, 2, dan 3 memilih jawaban, panah kiri kembali.
- `prefers-reduced-motion` mematikan animasi.
- Tanpa cookie dan tanpa penyimpanan data pribadi.

## Lisensi

Kode demo ini boleh dipakai untuk belajar. Teks dan desain dibuat untuk keperluan tes.
