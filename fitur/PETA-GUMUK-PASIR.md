# Peta Gumuk Pasir

[Kembali ke ringkasan proyek](../RINGKASAN-PROYEK.md) · Rute `/peta-gumuk-pasir/`

## Tujuan

Pengunjung melihat gambar peta gumuk pasir dari tahun ke tahun dan mengamati perubahan area yang ditampilkan. Slideshow berjalan otomatis sehingga peta dapat dilihat sambil mendengarkan penjelasan edukator.

## Alur pengunjung

1. Saat menu dibuka, slideshow langsung menampilkan gambar dari tahun paling awal. Tahun peta yang sedang tampil selalu terlihat.
2. Slideshow maju secara otomatis sampai tahun terbaru, lalu kembali ke tahun awal. **8 detik per peta** adalah durasi awal untuk diuji di museum.
3. Pengunjung dapat mengetuk **Sebelumnya** atau **Berikutnya** kapan saja. Timer dimulai ulang setiap kali gambar berpindah lewat tombol agar gambar yang baru tampil mendapat waktu lihat penuh. Usulan awalnya, kedua tombol mengikuti urutan yang berulang di ujung daftar.
4. Pengunjung dapat mengetuk **Kembali ke Menu**. Saat slideshow dibuka kembali, urutan dimulai dari tahun paling awal.

## Pengelolaan dari dashboard

Slideshow memakai 10 foto udara dari folder `foto udara gumuk pasir`. Nomor di awal nama file menentukan urutan. Empat digit setelah GU menentukan tahun, misalnya `10. GU2022.jpg` untuk urutan ke-10 tahun 2022. Pengunjung dapat memilih tahun langsung di garis waktu atau menjeda dan melanjutkan slideshow.

Setelah mengubah isi folder, jalankan `npm run build` lalu mulai ulang server. Build membuat salinan WebP di `public/aerial/`. Server memasukkan foto baru ke daftar tayang saat mulai. Staf dapat mengatur publikasi dan keterangan lewat dashboard. Unggahan tambahan dari dashboard tampil setelah koleksi bernomor, diurutkan menurut tahun.

## Yang perlu dikonfirmasi dan diuji

- Bandingkan contoh gambar dari beberapa tahun. Periksa apakah cakupan, orientasi, dan skala cukup seragam agar perbedaan mudah terlihat saat gambar berganti.
- Tinjau durasi awal 8 detik dari posisi pengunjung. Periksa apakah tahun, legenda, dan perubahan utama sempat terbaca serta apakah tombol cukup jauh dari tepi layar.
- Uji tombol, timer, dan perulangan slideshow di mini PC. Ulangi pengujian sambil staf mengunggah gambar dari komputer lain di jaringan lokal.
