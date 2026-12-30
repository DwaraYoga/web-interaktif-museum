# Simulasi Pembuatan Peta

[Kembali ke ringkasan proyek](../RINGKASAN-PROYEK.md) · Rute `/simulasi-pembuatan-peta/`

## Tujuan

Pengunjung mencoba digitasi dengan menggambar batas satu atau beberapa area pada citra. Area latihan mengikuti peta referensi aktif, misalnya area gumuk pasir atau kawasan lain yang dipilih staf. Hasilnya berupa peta sederhana yang memperlihatkan bagaimana kumpulan titik pada citra menjadi sebuah area digital.

## Cakupan awal untuk tur museum

Satu sesi menggunakan satu citra. Untuk tur singkat, pengunjung bisa langsung menyelesaikan area pertama. Pengunjung bisa menggambar lima area atau lebih bila waktu memungkinkan. Pilih panduan yang bisa diikuti dengan sekitar **3–5 ketukan titik**. Target awal untuk diuji adalah **sekitar satu menit untuk satu area**, dengan bantuan edukator bila diperlukan. Pengunjung menyelesaikan latihan dengan membentuk area tertutup. Hasilnya menampilkan area dan legenda tanpa skor ketepatan.

## Alur awal pengunjung

1. Saat halaman dibuka, pengunjung langsung melihat citra, panduan batas berupa garis putus-putus, dan instruksi singkat **“Ketuk beberapa titik mengikuti garis.”**
2. Pengunjung mengetuk titik-titik dengan satu jari. Aplikasi langsung menggambar garis yang menghubungkan titik-titik secara berurutan. Jika titik terakhir meleset, pengunjung dapat mengetuk **Batalkan Titik Terakhir**.
3. Setelah setidaknya tiga titik dapat membentuk area tertutup, pengunjung memilih jenis wilayah pada tombol berwarna. Aplikasi menampilkan warna pilihan di dalam area sebagai pratinjau. Pengunjung bisa mengganti warna dengan mengetuk pilihan lain.
4. Setelah memilih warna, pengunjung dapat mengetuk **+ Tambah Area** untuk menggambar bebas di bagian lain. Area sebelumnya tetap terlihat. Warna yang sama bisa dipilih berkali-kali. Sebelum menaruh titik baru, tombol **Kembali** membuka kembali area terakhir untuk diperbaiki.
5. Pengunjung mengetuk **Selesai** untuk melihat peta hasil pada citra yang sama, disertai legenda dan satu kalimat yang menjelaskan digitasi.
6. Pengunjung dapat mengetuk **Ulangi** atau **Kembali ke Menu**. Sesi berikutnya dimulai dari citra dan panduan awal. Titik dan pilihan warna dimulai ulang.

## Legenda hasil

Legenda menampilkan warna dan nama setiap jenis wilayah yang digunakan satu kali. Hijau menunjukkan pertanian, biru menunjukkan permukiman, dan merah menunjukkan zona lain.

## Peta referensi di dashboard

Untuk uji awal, gunakan dua referensi dummy terbit dengan tahun berbeda dan satu draf yang lebih baru. Beri setiap referensi citra ilustratif, nama area, dan panduan batasnya sendiri. Uji bahwa mode otomatis memilih referensi terbit terbaru dan mode manual mempertahankan pilihan staf.

Staf dapat menyiapkan beberapa referensi. Setiap referensi memiliki citra, nama referensi, tahun atau tanggal data, serta panduan batas sederhana yang sejajar dengan citra tersebut. Cara menyiapkan panduan dan format asetnya ditetapkan setelah citra pertama dipilih. Dashboard menandai satu referensi aktif dan menyediakan dua mode.

| Mode | Cara memilih referensi |
| --- | --- |
| **Otomatis (bawaan)** | Gunakan referensi terbit dengan tanggal atau tahun data terbaru. Jika sama, gunakan referensi yang terakhir diterbitkan. |
| **Manual** | Staf memilih satu referensi yang sudah terbit. Pilihan tetap aktif sampai staf menggantinya atau beralih ke mode otomatis. |

Draf belum dapat digunakan pengunjung. Perubahan referensi berlaku mulai sesi berikutnya. Pengaturan simulasi di dashboard terbatas pada peta referensi yang digunakan.

## Yang perlu dikonfirmasi dan diuji

- Contoh citra belum tersedia untuk ditinjau. Pilih satu citra dan satu area sederhana bersama pegawai museum, lalu siapkan panduan garis putus-putus yang sejajar dengan citra.
- Uji di TV layar sentuh apakah anak-anak dapat memahami instruksi, memperbaiki salah ketuk, dan mengenali area hasil. Catat waktu dari petunjuk hingga hasil dan cocokkan dengan durasi pemberhentian saat tur bersama edukator.
- Uji apakah pilihan warna terbaca di atas citra dan apakah legenda menampilkan warna pilihan dan jenis wilayah yang benar pada setiap referensi.
- Uji mode otomatis dan manual. Terbitkan referensi baru saat simulasi berjalan, lalu periksa bahwa referensi yang sedang dipakai tetap sama hingga sesi berakhir.

