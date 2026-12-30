# Media Interaktif Museum Gumuk Pasir

## Gambaran proyek

Proyek ini adalah media interaktif berbasis web untuk pengunjung Museum Gumuk Pasir. Aplikasi direncanakan dipasang secara lokal dan dijalankan di browser pada mini PC dengan prosesor Intel Celeron, RAM 8 GB, dan sistem operasi Linux Mint. Aplikasi ditampilkan di TV layar sentuh yang mendukung satu titik sentuh pada satu waktu. Pengunjung dapat mengikuti kuis, mencoba membuat peta, dan melihat peta gumuk pasir dari tahun ke tahun.

## Cara menjalankan proyek

### Persiapan pertama di Windows atau Linux Mint

1. Siapkan Node.js dan npm. Gunakan Node.js 22.19 atau lebih baru. Periksa versi dengan `node -v` dan `npm -v`.
2. Buka terminal di folder proyek yang berisi `package.json`, `package-lock.json`, dan `server.mjs`. Di VS Code, pilih **Terminal → New Terminal**. Untuk berpindah ke folder proyek di komputer Windows pengembangan, jalankan `Set-Location 'D:\Pranata Komputer\Web Media Interaktif Museum'` di PowerShell.
3. Jalankan perintah berikut satu per satu. Instalasi awal memerlukan koneksi internet untuk mengunduh dependensi.

```sh
npm ci
npm run build
npm start
```

`npm ci` memasang dependensi sesuai versi yang tercatat di `package-lock.json`. `npm run build` membuat halaman aplikasi di folder `dist/`. `npm start` menjalankan server Fastify. Biarkan terminal terbuka selama aplikasi digunakan.

### Membuka aplikasi dan dashboard

- Buka [menu pengunjung](http://127.0.0.1:4380/) di browser komputer yang menjalankan server.
- Buka [dashboard staf](http://127.0.0.1:4380/admin/) dan masukkan kunci dari file lokal `data/admin.key`. Server membuat kunci ini saat pertama kali dijalankan.
- Saat pertama kali dijalankan, server juga menyiapkan konten contoh di `data/content.json`. Gambar unggahan staf tersimpan di `data/uploads/`.

### Menjalankan ulang dan memperbarui aplikasi

- Untuk menghentikan server, tekan **Ctrl+C** di terminal yang menjalankannya.
- Untuk menjalankan kembali aplikasi yang sudah dibangun, buka terminal di folder proyek dan jalankan `npm start`.
- Setelah mengubah kode tampilan, jalankan `npm run build` dan muat ulang browser. Setelah mengubah kode server, hentikan server lalu jalankan kembali. Jika dependensi berubah, jalankan `npm ci` sebelum membangun ulang.
- Perubahan konten yang diterbitkan lewat dashboard berlaku mulai sesi pengunjung berikutnya tanpa build ulang.

### Akses staf dari komputer lain di jaringan museum

Secara bawaan, server hanya menerima koneksi dari komputer yang menjalankannya. Untuk mengaktifkan akses jaringan lokal, hentikan server yang sedang berjalan, lalu gunakan perintah sesuai sistem operasi komputer server sebagai pengganti `npm start` biasa.

**Linux Mint**

```sh
HOST=0.0.0.0 npm start
```

**Windows PowerShell**

```powershell
$env:HOST = '0.0.0.0'
npm start
```

Cari alamat IPv4 jaringan lokal mini PC dengan `hostname -I` di Linux Mint atau `ipconfig` di Windows. Dari komputer staf di jaringan yang sama, buka alamat seperti `http://192.168.1.50:4380/admin/` dengan mengganti `192.168.1.50` sesuai IP mini PC. Browser pengunjung di mini PC tetap dapat memakai `http://127.0.0.1:4380/`.

## Data dummy untuk versi awal

Selama pengembangan dan pengujian, gunakan data dummy untuk kuis dan simulasi pembuatan peta, termasuk teks, media, metadata, serta contoh konten draf dan terbit. Gunakan sumber data lokal yang sama agar perubahan yang diterbitkan staf dapat diuji pada sesi pengunjung berikutnya.

Tandai materi contoh sebagai **Data simulasi** agar pengunjung uji dapat membedakannya dari materi resmi museum. Gunakan struktur data yang sama saat materi resmi tersedia agar staf dapat mengganti konten lewat dashboard. Jumlah contoh di tiap brief fitur merupakan acuan sementara untuk pengujian.

## Fitur yang sudah disepakati

| Fitur | Gambaran awal |
| --- | --- |
| [Kuis](fitur/KUIS.md) | Pengunjung menjawab soal pilihan ganda yang dipilih secara acak, membaca penjelasan tiap jawaban, lalu melihat skor akhir. |
| [Simulasi Pembuatan Peta](fitur/SIMULASI-PEMBUATAN-PETA.md) | Pengunjung membuat peta sederhana dengan mendigitasi batas area pada peta referensi aktif. |
| [Peta Gumuk Pasir](fitur/PETA-GUMUK-PASIR.md) | Slideshow peta berdasarkan urutan tahun yang tersedia, dengan pergantian otomatis dan tombol **Sebelumnya** dan **Berikutnya**. Slideshow memakai 10 foto udara tahun 1976–2022 dari folder `foto udara gumuk pasir`. |

### Simulasi Pembuatan Peta

Versi awal menggunakan satu citra dan satu atau beberapa area sederhana, misalnya gumuk pasir atau kawasan lain. Target awal untuk diuji saat tur museum adalah sekitar satu menit dari petunjuk hingga hasil, dengan bantuan edukator bila diperlukan.

1. Pengunjung mengetuk sekitar 3–5 titik mengikuti garis putus-putus pada citra. Jika salah ketuk, pengunjung dapat membatalkan titik terakhir.
2. Pengunjung memilih jenis wilayah (hijau untuk pertanian, biru untuk permukiman, merah untuk zona lain), lalu mengetuk **Selesai** atau **+ Tambah Area**. Beberapa area dapat menggunakan warna yang sama. Aplikasi menampilkan hasil pada citra yang sama, legenda berisi warna dan nama tiap jenis wilayah, serta penjelasan singkat tentang digitasi.

Contoh citra belum tersedia untuk ditinjau. Pemilihan citra, batas area, dan keterbacaan panduan untuk anak-anak perlu dibahas dengan pegawai museum.

Staf dapat menyiapkan beberapa peta referensi untuk simulasi. Setiap sesi memakai satu referensi aktif beserta panduan batas yang sesuai dengan citranya.

### Slideshow Peta Gumuk Pasir

Slideshow berjalan otomatis saat menu dibuka. Peta ditampilkan dari tahun paling awal hingga paling baru, lalu kembali ke awal. Tahun peta yang tampil selalu terlihat.

Durasi awal untuk diuji adalah **8 detik per peta**. Pengunjung dapat mengetuk **Sebelumnya** atau **Berikutnya** kapan saja. Setelah tombol diketuk, timer dimulai ulang agar peta yang baru ditampilkan mendapat durasi penuh.

## Rencana teknologi

Astro dan Svelte menjadi pilihan awal dari konsultasi sebelumnya. Astro direncanakan untuk struktur halaman dan navigasi, sementara Svelte menangani interaksi pada kuis, simulasi pembuatan peta, dan slideshow. Pertimbangan utamanya adalah menjaga aplikasi tetap ringan dan responsif. Kinerja perlu diuji pada mini PC yang akan digunakan di museum, terutama saat menjalankan simulasi dan berpindah tahun pada peta.

Seluruh fitur harus dapat dioperasikan dengan satu jari. Gunakan ketukan untuk memilih dan gerakan seret satu jari bila diperlukan. Beri jarak antara tombol dan tepi layar, lalu uji jaraknya di TV yang akan digunakan. Jika peta atau simulasi memerlukan pembesaran, sediakan tombol **+** dan **−** yang dapat diketuk.

## Routing dan sesi pengunjung

Halaman aplikasi menggunakan routing berbasis file di Astro. Astro menghasilkan halaman yang disajikan oleh layanan web di mini PC, sementara konten yang dapat diperbarui dimuat dari layanan lokal saat aplikasi berjalan. [Dokumentasi routing Astro](https://docs.astro.build/en/guides/routing/)

| Rute | Fungsi |
| --- | --- |
| `/` | Menu utama dengan pilihan Kuis, Simulasi Pembuatan Peta, dan Peta Gumuk Pasir. |
| `/kuis/` | Mulai kuis, jawab soal, lihat hasil, dan main ulang. |
| `/simulasi-pembuatan-peta/` | Baca petunjuk, gambar batas area pada citra referensi, dan lihat hasilnya sebagai peta sederhana. |
| `/peta-gumuk-pasir/` | Lihat slideshow peta dan pindah ke gambar sebelumnya atau berikutnya. |
| `/admin/` | Dashboard staf untuk menyunting, meninjau, dan menerbitkan konten dari komputer lain di jaringan lokal museum. |

Svelte menyimpan nomor soal, skor, langkah simulasi, dan posisi slideshow selama sesi pengunjung. Setiap halaman aktivitas menyediakan tombol **Kembali ke Menu** dan memulai sesi baru saat dibuka kembali.

## Pengelolaan konten

Konten yang dikelola staf dan gambar yang diunggah disimpan di mini PC. Layanan web lokal menangani penyimpanan draf, unggah gambar, dan penerbitan. Svelte memuat konten yang sudah terbit saat sesi pengunjung dimulai. Sesi yang sedang berjalan tetap menggunakan versi konten yang sudah dimuat.

| Konten | Isi dan cara pengelolaan |
| --- | --- |
| Teks pengantar dan petunjuk umum | Konten yang menyatu dengan halaman dapat tetap disertakan saat build. |
| Bank soal | Staf mengelola pertanyaan, pilihan, kunci jawaban, dan penjelasan di dashboard. |
| Materi simulasi | Staf mengelola peta referensi yang digunakan. Setiap referensi memiliki foto udara atau citra, nama referensi, tahun atau tanggal data, dan panduan batas yang sesuai. |
| Peta Gumuk Pasir | Staf mengunggah gambar peta dan mengisi tahun, sumber, serta keterangan singkat. Slideshow membaca urutan dari nomor di awal nama file dan tahun dari nama file. |
| Gambar dan audio | Aset yang dibutuhkan aplikasi disimpan secara lokal di mini PC. |

### Dashboard staf dan akses lokal

- **Akses pengunjung.** Browser di mini PC membuka aplikasi melalui `localhost`.
- **Akses staf.** Ikuti [panduan akses jaringan lokal](#akses-staf-dari-komputer-lain-di-jaringan-museum). Rencanakan alamat IP tetap agar tautan dashboard dapat disimpan sebagai bookmark.
- **Alur kerja.** Staf menyimpan draf, membuka pratinjau, lalu menerbitkan konten tanpa build ulang. Layanan memeriksa kelengkapan isi sebelum penerbitan, misalnya pilihan dan kunci jawaban untuk kuis, serta gambar, tahun, dan sumber untuk peta.
- **Cakupan awal.** Dashboard menyediakan pengelolaan kuis, slideshow Peta Gumuk Pasir, dan peta referensi simulasi. Pengaturan simulasi di dashboard terbatas pada peta referensi yang dipakai.

### Peta referensi simulasi

Dashboard menampilkan daftar referensi dan menandai satu peta yang aktif. Staf dapat memilih salah satu dari dua mode.

- **Otomatis (bawaan).** Gunakan peta terbit dengan tanggal atau tahun data paling baru. Jika beberapa peta punya tanggal atau tahun yang sama, gunakan yang terakhir diterbitkan.
- **Manual.** Staf memilih satu peta terbit sebagai referensi aktif. Pilihan itu tetap berlaku hingga staf memilih peta lain atau kembali ke mode otomatis.

Peta berstatus draf belum dapat dipakai dalam simulasi. Perubahan referensi berlaku mulai sesi pengunjung berikutnya.

### Uji kinerja pada mini PC

Siapkan gambar peta sesuai ukuran tayang sebelum diunggah dan muat gambar slideshow sesuai kebutuhan. Di perangkat museum, jalankan slideshow di TV sambil staf mengunggah beberapa gambar dari komputer lain. Periksa apakah tombol **Sebelumnya** dan **Berikutnya** tetap merespons dengan cepat dan slide berganti tanpa jeda yang mengganggu.

## Bahan konsultasi berikutnya

Pengunjung museum paling banyak berasal dari kelompok TK–SD. Museum juga menerima kunjungan dari tingkat SMP hingga perguruan tinggi. Layar interaktif berada di lantai 2. Pengunjung direncanakan menggunakan media secara bergantian, dengan kemungkinan dibimbing oleh edukator museum. Kelompok yang paling sering naik ke lantai 2 masih perlu dikonfirmasi.

### Pertanyaan

- **Simulasi Pembuatan Peta.** Citra dan area mana yang cocok dijadikan contoh? Apakah batasnya mudah dikenali anak-anak, dan bagaimana batas acuan tersebut ditentukan?
- **Peta Gumuk Pasir.** Tahun berapa saja yang datanya tersedia? Apa sumber dan format datanya? Perubahan apa yang ingin diperlihatkan kepada pengunjung?
- **Penggunaan layar di lantai 2.** Kelompok pengunjung mana yang paling sering naik ke lantai 2? Kapan edukator biasanya tersedia untuk mendampingi?
 
### Hal lain yang perlu dikonfirmasi

- Tentukan format soal dan umpan balik setelah materi kuis tersedia.
- Konfirmasi seri Intel Celeron, resolusi TV, dan orientasi layar.
- Uji akses dashboard dari komputer staf melalui jaringan lokal museum. Jika penggunaan tanpa internet dibutuhkan, uji dengan jaringan lokal tetap aktif.
- Tentukan siapa yang akan memperbarui materi dan seberapa sering konten akan berubah.

