# Media Interaktif Museum Gumuk Pasir

Aplikasi web ini menyediakan tiga kegiatan untuk pengunjung lantai 2 Museum Gumuk Pasir. Pengunjung dapat menjawab kuis, menggambar peta sederhana, dan membandingkan foto udara dari tahun ke tahun. Semua kegiatan dirancang untuk TV layar sentuh satu titik yang digunakan bergantian atau dengan pendampingan edukator.

Target instalasi adalah mini PC Intel Celeron dengan RAM 8 GB dan Linux Mint. Staf dapat memperbarui konten dari komputer lain di jaringan lokal museum. Kuis dan simulasi masih menggunakan materi contoh. Galeri menampilkan 10 foto udara dari tahun 1976 hingga 2022.

## Fitur

| Halaman | Rute | Cara menggunakan |
| --- | --- | --- |
| Menu utama | `/` | Pilih kegiatan atau aktifkan layar penuh. |
| [Kuis](fitur/KUIS.md) | `/kuis/` | Jawab soal acak tanpa batas waktu, baca penjelasan, lalu lihat skor. Jika bank soal mencukupi, sesi berikutnya memakai soal yang berbeda. |
| [Simulasi Pembuatan Peta](fitur/SIMULASI-PEMBUATAN-PETA.md) | `/simulasi-pembuatan-peta/` | Ketuk sedikitnya tiga titik untuk menggambar area. Pilih pertanian (hijau), permukiman (biru), atau zona lain (merah). Tambahkan area atau selesaikan peta untuk melihat legenda. |
| [Peta Gumuk Pasir](fitur/PETA-GUMUK-PASIR.md) | `/peta-gumuk-pasir/` | Foto berganti setiap 8 detik. Ketuk tahun untuk melompat ke foto tertentu, jeda tayangan, atau gunakan tombol sebelumnya dan berikutnya. |
| Dashboard staf | `/admin/` | Kelola soal, referensi simulasi, dan foto udara. Periksa draf sebelum menerbitkan perubahan. |

## Menjalankan aplikasi

### Persiapan pertama

1. Siapkan Node.js 22.19 atau lebih baru beserta npm. Periksa instalasi dengan `node -v` dan `npm -v`.
2. Buka terminal di folder yang berisi `package.json` dan `server.mjs`.
3. **Siapkan folder `foto udara gumuk pasir/` di direktori utama proyek sebelum build.** Folder sumber ini dikecualikan dari Git. Jika menggunakan hasil kloning repositori, salin folder tersebut dari arsip museum. Build memerlukan sedikitnya satu foto bernomor dengan tahun pada nama berkas.
4. Jalankan perintah berikut secara berurutan di terminal Linux Mint atau Windows PowerShell. Instalasi dependensi pertama memerlukan koneksi internet.

```sh
npm ci
npm run build
npm start
```

Saat build, Sharp menyiapkan foto udara dan Astro menghasilkan halaman di `dist/`. Server Fastify kemudian menyajikan halaman dan layanan konten lokal. Biarkan terminal berjalan selama aplikasi digunakan.

- Buka [menu pengunjung](http://127.0.0.1:4380/) di browser mini PC.
- Buka [dashboard staf](http://127.0.0.1:4380/admin/) dan masukkan kunci yang tersimpan di `data/admin.key`. Server membuat kunci tersebut jika berkasnya belum ada.

### Penggunaan harian

| Kebutuhan | Langkah |
| --- | --- |
| Menjalankan aplikasi yang sudah dibangun | Jalankan `npm start` dari direktori proyek. |
| Menghentikan server | Tekan **Ctrl+C** di terminal server. |
| Mengubah isi lewat dashboard | Terbitkan perubahan. Pengunjung mendapat konten terbaru saat membuka sesi berikutnya. |
| Mengubah kode tampilan atau koleksi foto sumber | Hentikan server, jalankan `npm run build`, lalu `npm start` dan muat ulang browser. |
| Mengubah kode server | Mulai ulang server. Jika dependensi berubah, jalankan `npm ci` sebelum build ulang. |

### Akses dari komputer staf

Server secara bawaan memakai `127.0.0.1` dan port `4380`. Untuk mengizinkan akses dari komputer lain, hentikan server lokal lalu jalankan salah satu perintah berikut pada mini PC di jaringan museum.

**Linux Mint**

```sh
HOST=0.0.0.0 npm start
```

**Windows PowerShell**

```powershell
$env:HOST = '0.0.0.0'
npm start
```

Cari alamat IP lokal mini PC dengan `hostname -I` di Linux Mint atau `ipconfig` di Windows. Misalnya, jika alamatnya `192.168.1.50`, buka `http://192.168.1.50:4380/admin/` dari komputer staf. Gunakan alamat mini PC yang sebenarnya dan pastikan jaringan mengizinkan akses ke port tersebut. Port dapat diubah melalui variabel lingkungan `PORT`.

## Mengelola konten

Di dashboard, pilih **Bank soal**, **Referensi simulasi**, atau **Slideshow peta**. Tambahkan materi baru atau buka entri yang sudah ada.

1. Isi materi dan unggah gambar jika diperlukan. Dashboard menerima JPG, PNG, dan WebP hingga **100 MB per berkas**. Server menyimpan gambar sebagai WebP dengan ukuran maksimal 2880 × 2160 piksel sambil mempertahankan proporsinya.
2. Untuk simulasi, tandai sudut panduan batas pada citra. Pilih referensi aktif secara manual atau gunakan mode otomatis yang memilih referensi terbit dengan tahun terbaru.
3. Gunakan **Simpan Draf** dan **Pratinjau**. Centang **Sertakan dalam publikasi** untuk materi yang siap ditampilkan.
4. Periksa pilihan di ketiga menu sebelum menekan **Terbitkan Semua**. Tombol ini menerbitkan seluruh perubahan yang dipilih. Setiap menu memerlukan setidaknya satu materi aktif.

### Menambah koleksi foto udara dari folder

Simpan foto asli di `foto udara gumuk pasir/`. Gunakan nomor urut di depan dan satu tahun unik untuk setiap foto, misalnya `1. GU1976.png`, `2. GU1992.jpg`, dan `10. GU2022.jpg`. Nomor menentukan urutan tayang dan tahun menjadi label pada garis waktu.

Jalankan build ulang dan mulai kembali server. Skrip [prepare-photos.mjs](prepare-photos.mjs) membuat salinan WebP dan daftar foto di `public/aerial/`. Server menyinkronkan koleksi saat mulai. Foto baru dari folder otomatis masuk ke tayangan. Foto tambahan yang diunggah lewat dashboard muncul setelah koleksi bernomor.

## Struktur proyek dan penyimpanan

| Lokasi | Fungsi |
| --- | --- |
| `src/pages/` | Rute halaman Astro. |
| `src/` | Komponen Svelte untuk menu, kuis, simulasi, galeri, dan dashboard serta CSS aplikasi. |
| [server.mjs](server.mjs) | Server Node.js dan Fastify untuk autentikasi, unggahan, draf, dan publikasi. |
| [seed.mjs](seed.mjs) | Data awal saat server membuat berkas konten untuk pertama kali. |
| `data/content.json` | Data draf dan terbit yang disimpan secara lokal tanpa database. |
| `data/uploads/` | Gambar WebP yang diunggah staf dan disajikan melalui `/media/`. |
| `data/admin.key` | Kunci akses dashboard staf. Simpan secara privat. |
| `public/` | Aset statis, termasuk ilustrasi menu dan salinan foto udara. |
| `dist/` | Hasil build yang disajikan oleh server. |

### Pencadangan dan pemindahan

Hentikan server sebelum menyalin data. Cadangkan **folder `data/` beserta seluruh isinya** agar referensi konten, gambar unggahan, dan kunci staf tetap cocok. Simpan juga folder foto udara asli, aset di `public/`, kode sumber, dan berkas konfigurasi proyek. Hindari memasukkan kunci staf ke repositori.

Saat memindahkan aplikasi ke komputer baru, pulihkan folder tersebut ke lokasi yang sama relatif terhadap direktori proyek, lalu ikuti langkah persiapan pertama. Folder `node_modules/` dan `dist/` dapat dibuat ulang.

Lihat [ringkasan proyek](RINGKASAN-PROYEK.md) untuk konteks pengembangan, kebutuhan perangkat, dan skenario pengujian di museum.
