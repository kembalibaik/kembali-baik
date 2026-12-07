# Website Kembali Baik

Website komunitas statis menggunakan HTML, CSS, dan JavaScript. Tidak memerlukan framework, database, atau biaya hosting untuk dipasang di GitHub Pages.

## Sebelum dipublikasikan

1. Buka `js/script.js`.
2. Ganti `628XXXXXXXXXX` pada `WHATSAPP_NUMBER` dengan nomor WhatsApp resmi pengelola (format internasional, angka saja; contoh Indonesia diawali `62`).
3. Perbarui deskripsi program, agenda, kontak, dan informasi komunitas agar sesuai kondisi sebenarnya.
4. Tambahkan kebijakan privasi/kontak pengelola yang sesuai sebelum mengumpulkan data anggota.

## Publikasikan gratis di GitHub Pages

1. Masuk ke GitHub dan buat repository baru bernama `kembali-baik`.
2. Unggah **isi folder ini** (pastikan `index.html` berada di root repository, bukan di dalam subfolder tambahan).
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/(root)`, lalu klik **Save**.
6. Tunggu proses deployment selesai. Alamat situs biasanya `https://USERNAME.github.io/kembali-baik/`.

## Cara kerja formulir

Formulir memvalidasi kolom wajib dan membuka WhatsApp dengan pesan pendaftaran yang sudah diisi. GitHub Pages hanya menyajikan file statis; formulir ini **tidak menyimpan data ke database**. Jika ingin menyimpan pendaftaran otomatis, integrasikan layanan formulir/backend dan siapkan pemberitahuan privasi serta persetujuan yang sesuai.

## Struktur

- `index.html` — struktur dan konten halaman
- `css/style.css` — tampilan responsif
- `js/script.js` — navigasi dan formulir WhatsApp
- `assets/` — tempat menyimpan aset gambar/logo tambahan
