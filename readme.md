## Identitas
Nama: I Nengah Dwi Putra Witarsana
NIM: F1D022049

## Deskripsi Tugas

Tugas ini bertujuan untuk mempelajari dan mengimplementasikan metode array JavaScript (map, filter, reduce, find, some, dan every) menggunakan daftar buku yang telah dibaca. Setiap metode diterapkan untuk memproses array books yang berisi judul-judul buku, dengan tujuan spesifik untuk menganalisis atau memanipulasi data buku, seperti mengubah format, menyaring, menghitung, atau memvalidasi. Implementasi ini membantu memahami cara kerja masing-masing metode dan kegunaannya dalam pengolahan data.

## Implementasi

* map()

    Mengubah setiap judul buku menjadi huruf kapital dan menambahkan status "COMPLETED" untuk membuat daftar buku dengan format terstandarisasi, berguna untuk laporan atau tampilan yang konsisten.

![alt text](ss/image1.png)


* filter()

    Menyaring buku-buku yang berada di indeks 5 atau lebih (bagian akhir daftar) untuk dianggap sebagai rekomendasi, misalnya untuk dibagikan kepada teman atau ditinjau lebih lanjut.

![alt text](ss/image2.png)


* reduce()

    Menghitung total jumlah kata dari semua judul buku untuk memberikan gambaran tentang kompleksitas atau panjang judul dalam daftar, berguna untuk analisis statistik sederhana.

![alt text](ss/image3.png)


* find()

    Mencari buku pertama yang judulnya dimulai dengan "The" untuk mengidentifikasi buku dengan gaya penamaan umum dalam literatur berbahasa Inggris, seperti untuk analisis tematik.

![alt text](ss/image4.png)


* some()

    Memeriksa apakah ada buku dengan judul kurang dari 15 karakter untuk mengetahui keberadaan judul pendek yang mungkin lebih mudah diingat atau menarik perhatian.

![alt text](ss/image5.png)


* every()

    Memvalidasi apakah semua buku memiliki judul dengan setidaknya 3 kata untuk memastikan bahwa semua judul cukup deskriptif, membantu dalam pengecekan konsistensi data.

![alt text](ss/image6.png)


## Kesimpulan

Metode array JavaScript (map, filter, reduce, find, some, dan every) memiliki peran dan kegunaan yang berbeda dalam pengolahan data. map sangat berguna untuk mentransformasi setiap elemen array, seperti mengubah format judul buku menjadi huruf kapital dan menambahkan status. filter efektif untuk menyaring elemen berdasarkan kriteria tertentu, seperti memilih buku di indeks tertentu untuk rekomendasi. reduce cocok untuk mengakumulasi data menjadi satu nilai, seperti menghitung total kata dalam judul. find ideal untuk mencari elemen pertama yang memenuhi kondisi, seperti menemukan buku dengan pola penamaan spesifik. some membantu memeriksa keberadaan setidaknya satu elemen yang sesuai kriteria, seperti judul pendek, tanpa memproses seluruh array setelah menemukan kecocokan. every memastikan semua elemen memenuhi standar, berguna untuk validasi konsistensi seperti panjang judul. Setiap metode memiliki keunggulan dalam efisiensi dan kegunaan tergantung pada kebutuhan, misalnya transformasi, penyaringan, agregasi, atau validasi data. Pemahaman ini memungkinkan pengolahan data yang lebih terstruktur dan efisien dalam pengembangan aplikasi.