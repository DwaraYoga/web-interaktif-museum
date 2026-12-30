# Kuis

[Kembali ke ringkasan proyek](../RINGKASAN-PROYEK.md) · Rute `/kuis/`

## Tujuan

Pengunjung menguji pemahaman tentang materi Museum Gumuk Pasir dan mendapat penjelasan singkat dari setiap pertanyaan. Instruksi dan pilihan jawaban perlu mudah dibaca pengunjung TK–SD, baik saat bermain sendiri maupun dibimbing edukator.

## Tampilan dan alur pengunjung

Kuis tampil seperti kartu soal besar di TV, dengan satu soal per layar. Pengunjung mengerjakan soal tanpa timer per soal agar edukator sempat membacakan pertanyaan atau menjelaskan jawabannya. Durasi sesi diatur lewat jumlah soal.

1. **Mulai.** Tampilkan judul **Kuis Gumuk Pasir**, satu kalimat petunjuk, dan tombol **Mulai Kuis**.
2. **Soal.** Tampilkan posisi soal, misalnya **Soal 1 dari 5**, di atas pertanyaan berukuran besar. Letakkan pilihan jawaban pada tombol lebar. Gunakan foto atau ilustrasi jika membantu memahami soal. Untuk pilihan berupa gambar, tampilkan berdampingan jika ruang cukup untuk membandingkan dan mengetuknya dengan nyaman.
3. **Umpan balik.** Setelah satu pilihan diketuk, tampilkan **Benar!** atau **Jawaban yang tepat adalah …**, diikuti satu kalimat penjelasan. Gunakan teks dan ikon bersama warna untuk menunjukkan hasil. Letakkan tombol **Soal Berikutnya** di posisi yang konsisten. Pada soal terakhir, gunakan tombol **Lihat Hasil** di posisi yang sama.
4. **Hasil.** Tampilkan jumlah jawaban benar dan total soal, misalnya **Kamu menjawab 4 dari 5 soal dengan benar**. Sediakan **Main Lagi** untuk memulai sesi baru dan **Kembali ke Menu** untuk mengakhiri sesi. Tombol **Kembali ke Menu** juga tersedia selama aktivitas.

Gunakan latar warna pasir terang, teks gelap, dan satu warna aksen untuk tombol utama. Beri jarak antar pilihan dan sisakan ruang antara tombol dan tepi TV agar nyaman diketuk dengan satu jari.

Setiap sesi mengambil soal dari bank soal terbit saat pengunjung mengetuk **Mulai Kuis** atau **Main Lagi**. Daftar soal dan urutannya tetap sampai sesi berakhir. Perubahan bank soal oleh staf berlaku pada sesi baru. Jawaban dan skor direset ketika pengunjung memulai sesi baru.

## Bank soal dan pemilihan acak

Untuk uji awal, gunakan 15 soal dummy terbit dan 5 soal per sesi. Sertakan pertanyaan, pilihan jawaban, kunci, penjelasan singkat, dan contoh soal bergambar. Tambahkan satu draf untuk menguji pratinjau dan penerbitan dari dashboard.

- Siapkan bank soal yang lebih besar daripada jumlah soal per sesi. Sebagai contoh, jika satu sesi berisi 5 soal, siapkan minimal 10 soal terbit agar dua sesi berturut-turut bisa memakai set soal yang berbeda seluruhnya. Jumlah final ditetapkan setelah materi tersedia.
- Saat sesi baru dimulai, aplikasi mengacak dan memilih soal tanpa pengulangan dalam sesi. Soal yang terpilih pada sesi sebelumnya dikecualikan selama soal terbit lainnya masih cukup.
- Jika soal di luar sesi sebelumnya kurang, gunakan semuanya terlebih dahulu, lalu isi slot yang tersisa secara acak dari soal yang masih terbit pada sesi sebelumnya. Jika total bank soal lebih kecil daripada target per sesi, tampilkan sebanyak yang tersedia, satu kali per soal.
- Browser di mini PC mengingat daftar soal yang terpilih pada sesi terakhir. Aturan pergantian soal berlaku baik saat pengunjung mengetuk **Main Lagi** maupun setelah kembali ke menu dan membuka kuis lagi.

## Pengelolaan dari dashboard

Staf dapat menambah dan menyunting pertanyaan, pilihan jawaban, kunci, dan penjelasan. Alurnya adalah simpan draf, periksa pratinjau, lalu terbitkan melalui `/admin/`. Untuk format pilihan ganda yang diusulkan, penerbitan memeriksa bahwa soal memiliki pertanyaan, pilihan, dan satu kunci yang cocok dengan salah satu pilihan.

## Yang perlu dikonfirmasi dan diuji

- Materi kuis menyusul. Gunakan dua atau tiga soal contoh untuk menyepakati topik, tingkat kesulitan, dan bentuk penjelasan dengan pegawai museum.
- Tentukan jumlah soal per sesi, target jumlah soal terbit, dan apakah format pilihan ganda dengan umpan balik langsung cocok untuk pengunjung.
- Uji keterbacaan teks dan gambar dari posisi pengunjung, ketepatan skor, serta penghitungan satu jawaban per soal saat layar diketuk berulang.
- Uji tombol di TV layar sentuh serta pastikan main ulang dan kembali ke menu memulai sesi berikutnya dari awal.
- Uji beberapa sesi berturut-turut. Jika bank soal cukup, pastikan tidak ada soal yang sama pada dua sesi berurutan. Jika bank soal terbatas, pastikan soal lama hanya dipakai untuk mengisi kekurangan dan setiap soal tetap muncul paling banyak sekali dalam satu sesi.
