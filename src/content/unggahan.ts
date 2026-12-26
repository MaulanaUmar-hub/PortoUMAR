export type Gambar = { berkas: string; alt: string; lebar: number; tinggi: number; keterangan?: string };

export type Unggahan = {
  slug: string;
  judul: string;
  kategori: "organisasi" | "kompetisi" | "pengalaman" | "karya";
  grup: string;
  // hanya untuk mengurutkan; yang ditampilkan adalah `tanggal`
  urut: string;
  tanggal?: string;
  // diisi kalau unggahan ini masuk halaman Pencapaian
  pencapaian?: string;
  isi: string[];
  gambar: Gambar[];
  // tulisan asli di situs lain
  tautan?: string;
  repo?: string;
  // gambar 4:3 khusus kartu, bila gambar pertama tidak pas dipotong (mis. tangkapan layar)
  kartu?: string;
  // slug unggahan lain yang ditampilkan sebagai tautan
  terkait?: string[];
};

// Tambah unggahan di sini; menu, beranda, dan Pencapaian menyesuaikan sendiri.
const daftar: Unggahan[] = [
  {
    slug: "smpn-07-kota-jambi",
    judul: "Pemateri perilaku berisiko remaja di SMPN 07 Kota Jambi",
    kategori: "organisasi",
    grup: "pkbi",
    urut: "2025-05-09",
    tanggal: "9 Mei 2025",
    isi: [
      "Kegiatan pertama saya yang langsung terjun ke lapangan adalah menjadi pemateri untuk siswa SMPN 07 Kota Jambi mengenai perilaku berisiko remaja. Kegiatan tersebut dihadiri 30 siswa kelas 8. Saya bekerja sama dengan tim, dan remaja yang hadir menyukai cara penyampaian edukasi yang interaktif.",
      "Saat itu saya cukup gugup karena itu pengalaman pertama saya menjadi pemateri di khalayak umum. Tetapi itu justru memacu semangat saya untuk menjadi lebih baik lagi.",
    ],
    kartu: "kartu-k1-foto.webp",
    gambar: [
      { berkas: "k1-foto.webp", alt: "Umar berbicara di depan siswa SMPN 07", lebar: 956, tinggi: 1600 },
      { berkas: "k1-poster.webp", alt: "Poster Radukasi di SMPN 07 Kota Jambi, 9 Mei 2025", lebar: 920, tinggi: 1600 },
    ],
    pencapaian: "Penghargaan atas pelaksanaan rencana tindak lanjut Grand Design Remaja Berdaya di SMPN 7 Kota Jambi",
  },
  {
    slug: "hari-anak-pkbm-sedayu",
    judul: "Edukasi HKSR saat hari anak di PKBM Sedayu",
    kategori: "organisasi",
    grup: "pkbi",
    urut: "2025-07-23",
    tanggal: "23 Juli 2025",
    isi: [
      "Saya diberi amanah mengikuti perayaan hari anak di PKBM Sedayu, Desa Pompa Air, Kecamatan Bajubang, yang berdampingan dengan masyarakat Suku Anak Dalam. Saya turut membantu mengedukasi peserta pendidikan Paket C di sana.",
      "Saya belajar bahwa praktik pernikahan dini di sana masih sangat tinggi dan cenderung dianggap normal. Dengan pemahaman inklusif, saya melihat mereka sebagai manusia yang membutuhkan pertolongan berupa edukasi HKSR, tanpa menghakimi.",
    ],
    kartu: "kartu-k2-rame.webp",
    gambar: [
      { berkas: "k2-rame.webp", alt: "Foto bersama pada perayaan Hari Anak di PKBM Sedayu", lebar: 803, tinggi: 920 },
      { berkas: "k2-foto.webp", alt: "Tiga foto relawan di PKBM Sedayu", lebar: 916, tinggi: 1599 },
    ],
  },
  {
    slug: "international-youth-day",
    judul: "Kolaborasi International Youth Day",
    kategori: "organisasi",
    grup: "pkbi",
    urut: "2025-09-07",
    tanggal: "7 September 2025",
    isi: [
      "Pada kegiatan ini saya berperan di balik layar. Saya dan tim membawakan edukasi dan layanan kesehatan reproduksi bertepatan dengan International Youth Day. Kami mengundang banyak organisasi dan sekolah untuk edukasi mengenai Female Genital Mutilation, ular tangga OKY, dan cek kesehatan.",
      "Saya sangat senang karena antusiasme audiens tinggi dan teman-teman RAJA Youth maksimal dalam menjalankan tugasnya.",
    ],
    kartu: "kartu-k3-foto.webp",
    gambar: [
      { berkas: "k3-foto.webp", alt: "Tiga relawan memegang spanduk kampanye bertanda tangan", lebar: 956, tinggi: 1600 },
      { berkas: "k3-poster.webp", alt: "Poster International Youth Day 2025", lebar: 1000, tinggi: 1221 },
    ],
  },
  {
    slug: "jaga-malam-rri",
    judul: "Pembicara siaran Jaga Malam di RRI Pro2 Jambi",
    kategori: "organisasi",
    grup: "pkbi",
    urut: "2026-05-13",
    tanggal: "13 Mei 2026",
    pencapaian: "Pembicara siaran “Jaga Malam” RRI Pro2 Jambi",
    isi: [
      "Saya diundang menjadi pembicara di siaran “Jaga Malam” RRI Pro2 Provinsi Jambi untuk membahas jeratan judi online, pornografi, dan predator online yang mengintai remaja.",
      "Ini pertama kalinya saya menjadi pembicara di siaran radio. Awalnya saya sedikit canggung, tetapi dengan arahan dari host saya mendapatkan percaya diri kembali dan menutup sesi dengan senyum lebar.",
    ],
    kartu: "kartu-k4-poster.webp",
    gambar: [
      { berkas: "k4-poster.webp", alt: "Poster siaran Jaga Malam bersama relawan PKBI Jambi", lebar: 861, tinggi: 1040 },
      { berkas: "k4-siaran.webp", alt: "Tayangan langsung studio Jaga Malam RRI Pro2", lebar: 1000, tinggi: 564 },
    ],
  },
  {
    slug: "audit-ti-unh",
    judul: "Evaluasi dan Audit Tata Kelola TI Universitas Nurdin Hamzah (COBIT 2019)",
    kategori: "karya",
    grup: "tugas-kuliah",
    urut: "2026-12-13",
    tanggal: "Juni–Desember 2026",
    isi: [
      "Proyek dua mata kuliah, dikerjakan dalam tim empat orang. Di Tata Kelola Teknologi Informasi kami menganalisis Design Factor COBIT 2019 untuk menentukan objektif prioritas, lalu melanjutkannya di Evaluasi dan Audit Teknologi Informasi.",
      "Pada tahap audit saya menjadi ketua tim: berkomunikasi dengan mitra, mengoordinasikan pengumpulan kuesioner, merumuskan temuan, dan menyepakati target capability level.",
      "Hasilnya diolah menjadi pengukuran capability level, analisis kesenjangan, dan rekomendasi, lalu laporan akhirnya diserahkan ke Universitas Nurdin Hamzah.",
    ],
    gambar: [
      { berkas: "audit-tim.webp", alt: "Foto bersama tim evaluasi di ruang komputer", lebar: 1280, tinggi: 720 },
      { berkas: "audit-dokumen.webp", alt: "Pertemuan membahas dokumen audit", lebar: 1600, tinggi: 1200 },
      { berkas: "audit-diskusi.webp", alt: "Diskusi tim bersama mitra", lebar: 1600, tinggi: 900 },
      { berkas: "audit-wawancara.webp", alt: "Wawancara dalam kegiatan evaluasi TI", lebar: 1600, tinggi: 900 },
    ],
  },
  {
    slug: "pmb-online-unh",
    kartu: "kartu-pmb.webp",
    judul: "PMB Online Universitas Nurdin Hamzah (studi kasus)",
    kategori: "karya",
    grup: "tugas-kuliah",
    urut: "2026-12-16",
    tanggal: "November–Desember 2026",
    isi: [
      "Proyek mata kuliah Arsitektur Sistem Perusahaan: studi kasus simulasi untuk penerimaan mahasiswa baru Universitas Nurdin Hamzah. Ini bukan situs PMB resmi universitas tersebut.",
      "Dikerjakan tim lima orang (Kelompok 2). Peran saya CEO / Project Lead: menyusun visi, team charter, backlog, rencana proyek dan daftar risiko, roadmap, serta log perubahan.",
      "Hasilnya rancangan arsitektur enterprise dengan TOGAF ADM dan prototipe web berbasis Laravel dan MySQL: pendaftaran dan unggah berkas, verifikasi, bukti pembayaran, pengumuman, serta ekspor data ke sistem akademik.",
      "Validasi: skor SUS rata-rata 80,0 dari 5 pengguna proksi, dan 9 dari 10 kasus uji fungsional lulus.",
    ],
    gambar: [
      { berkas: "pmb-unh.webp", alt: "Beranda prototipe PMB Online Universitas Nurdin Hamzah", lebar: 1350, tinggi: 655, keterangan: "Tampilan prototipe (tugas kuliah, bukan situs resmi)." },
    ],
    tautan: "https://web-pmb-production.up.railway.app/",
    repo: "https://github.com/MaulanaUmar-hub/WEB-PMB-ONLINE",
  },
  {
    slug: "website-fams-bakery",
    kartu: "kartu-fams.webp",
    judul: "Website UMKM Fams Bakery",
    kategori: "karya",
    grup: "tugas-kuliah",
    urut: "2026-06-11",
    tanggal: "Mei–Juni 2026",
    isi: [
      "Proyek tim untuk mata kuliah Technopreneurship serta Komunikasi Bisnis dan Teknik: website untuk Fams Bakery, UMKM kue brownies di area Mendalo, Jambi.",
      "Isinya katalog menu, cara pemesanan lewat WhatsApp, galeri dan testimoni pelanggan, video produk, cerita usaha, artikel, pertanyaan umum, serta peta lokasi.",
      "Dibuat dengan HTML, CSS, dan sedikit JavaScript, tampilannya menyesuaikan layar ponsel, dan dipublikasikan di Vercel.",
    ],
    gambar: [
      { berkas: "fams-bakery.webp", alt: "Halaman utama website Fams Bakery", lebar: 1280, tinggi: 800 },
    ],
    tautan: "https://fams-bakery.vercel.app/",
    repo: "https://github.com/MaulanaUmar-hub/Fams-Bakery",
  },
  {
    slug: "website-kawan-cerito",
    kartu: "kartu-cerito.webp",
    judul: "Website telekonseling Kawan Cerito",
    kategori: "karya",
    grup: "tugas-kuliah",
    urut: "2026-06",
    isi: [
      "Berbarengan dengan proyek mata kuliah, saya mengangkat salah satu layanan RAJA Youth Center, yaitu “Kawan Cerito”, layanan telekonseling untuk remaja di area Kota Jambi. Dengan pengetahuan IT, saya mengintegrasikan teknologi website ke layanan tersebut.",
      "Tujuan saya membuat website Kawan Cerito adalah agar layanan ini punya proses yang lebih efisien dan jelas, sehingga memudahkan orang yang membutuhkan telekonseling.",
    ],
    gambar: [
      { berkas: "k5-web.webp", alt: "Halaman depan website Kawan Cerito", lebar: 1000, tinggi: 503 },
      { berkas: "k5-foto.webp", alt: "Tim mengerjakan proyek bersama dengan laptop", lebar: 1000, tinggi: 562 },
    ],
  },
  {
    slug: "edukasi-yayasan-pafito",
    judul: "Pemateri pubertas untuk Yayasan Pafito Bhakti Nusantara",
    kategori: "organisasi",
    grup: "pkbi",
    urut: "2026-07-08",
    tanggal: "8 Juli 2026",
    isi: [
      "PKBI Jambi kedatangan tamu dari Yayasan Pafito Bhakti Nusantara, dan saya ditunjuk sebagai pemateri edukasi pubertas dan kesehatan seksual dan reproduksi pada remaja. Setelah beberapa kegiatan yang saya lewati, saya akhirnya dapat lancar memberikan edukasi kepada relawan yayasan.",
    ],
    kartu: "kartu-k6-foto.webp",
    gambar: [
      { berkas: "k6-foto.webp", alt: "Umar memaparkan materi di samping layar proyektor", lebar: 1000, tinggi: 1333 },
      { berkas: "k6-poster.webp", alt: "Poster edukasi dan layanan bersama Yayasan Pafito", lebar: 880, tinggi: 1144 },
    ],
  },
  {
    slug: "onboarding-batch-2",
    judul: "Pemateri dan fasilitator onboarding Batch ke-2",
    kategori: "organisasi",
    grup: "pkbi",
    urut: "2026-04",
    isi: [
      "Setelah setahun penuh menjadi relawan RAJA Youth, saya diberi kesempatan menjadi pemateri dan fasilitator pada onboarding Batch ke-2, pelatihan untuk calon kader relawan remaja RAJA Youth PKBI Jambi.",
      "Saya membawakan materi HKSR, komunikasi asertif dan efektif, serta berpikir logis. Kegiatan ini menandai bahwa saya ikut andil mencetak generasi baru RAJA Youth yang inklusif dan sadar akan isu sosial di sekitar mereka.",
    ],
    gambar: [
      { berkas: "k7-foto.webp", alt: "Foto bersama peserta onboarding di Nutrihub Jambi", lebar: 1600, tinggi: 1200 },
      { berkas: "k7-fasilitasi.webp", alt: "Umar memfasilitasi sesi bersama peserta", lebar: 1000, tinggi: 1333 },
    ],
  },
  // Di bawah ini dari berkas lain milik pemilik situs, bukan dari PDF. Perlu diperiksa sebelum terbit.
  {
    slug: "ketua-community-development",
    judul: "Kepala Divisi Community Development RAJA Youth Center",
    kategori: "organisasi",
    grup: "pkbi",
    urut: "2026-03",
    tanggal: "Desember 2024 sampai sekarang",
    pencapaian: "Kepala Divisi Community Development, RAJA Youth Center PKBI Jambi",
    isi: [
      "Community Development adalah divisi yang berfokus pada pengembangan kapasitas remaja dan komunitas, agar mereka punya pengetahuan serta keterampilan dan bisa ikut terlibat aktif di lingkungannya.",
      "Di divisi ini saya mengelola program pengembangan kapasitas remaja, merancang pelatihan keterampilan digital, mengelola data kegiatan, berkoordinasi lintas tim, dan mengelola media sosial.",
    ],
    kartu: "kartu-community-development.webp",
    gambar: [
      { berkas: "community-development.webp", alt: "Umar bersama Ahmad Faiz, wakil kepala divisi Community Development", lebar: 901, tinggi: 1600, keterangan: "Saya bersama Ahmad Faiz, Wakil Kepala Divisi Community Development." },
    ],
  },
  {
    slug: "munas-pkbi-xviii",
    kartu: "kartu-fornas-advokasi.webp",
    judul: "Utusan Jambi di Musyawarah Nasional XVIII PKBI",
    kategori: "organisasi",
    grup: "pkbi",
    urut: "2026-11-11",
    tanggal: "11–15 November 2026",
    isi: [
      "Mewakili Jambi sebagai utusan daerah pada Musyawarah Nasional XVIII PKBI di Jakarta.",
      "Tema Munas: Transformasi PKBI Menuju Organisasi yang Kuat, Inklusif, dan Berkelanjutan.",
    ],
    gambar: [
      { berkas: "munas-bersama-1.webp", alt: "Foto bersama peserta di depan mural PKBI pada Musyawarah Nasional XVIII", lebar: 1084, tinggi: 746 },
      { berkas: "munas-bersama-2.webp", alt: "Peserta Musyawarah Nasional XVIII PKBI berfoto di depan mural", lebar: 1081, tinggi: 741 },
      { berkas: "munas-peserta.webp", alt: "Umar sebagai peserta dari Jambi di ruang Musyawarah Nasional XVIII PKBI, Jakarta", lebar: 901, tinggi: 1600 },
    ],
  },
  {
    slug: "anggota-divisi-advokasi-komunikasi-fornas",
    judul: "Anggota Divisi Advokasi dan Komunikasi Forum Remaja Nasional PKBI",
    kategori: "organisasi",
    grup: "fornas",
    urut: "2026-11-01",
    isi: [
      "Saya menjadi anggota Divisi Advokasi dan Komunikasi di Forum Remaja Nasional PKBI.",
      "Terpisah dari itu, menjelang Musyawarah Nasional XVIII saya masuk Tim Penyusunan Draft Deklarasi Remaja sebagai perwakilan Jambi.",
    ],
    kartu: "munas-kartu.webp",
    gambar: [
      { berkas: "munas-bersama-1.webp", alt: "Umar berfoto bersama di depan mural PKBI pada Musyawarah Nasional XVIII", lebar: 1084, tinggi: 746, keterangan: "Saya (belakang, berkacamata) di Musyawarah Nasional XVIII PKBI, Jakarta." },
      { berkas: "munas-peserta.webp", alt: "Umar di ruang Musyawarah Nasional XVIII PKBI, Jakarta", lebar: 901, tinggi: 1600, keterangan: "Saya di Musyawarah Nasional XVIII PKBI, Jakarta." },
    ],
  },
  {
    slug: "akademi-kebijakan-remaja",
    judul: "Akademi Kebijakan Remaja menjelang Munas",
    kategori: "organisasi",
    grup: "fornas",
    urut: "2026-11-08",
    tanggal: "8–9 November 2026",
    isi: [
      "Mengikuti Akademi Kebijakan Remaja, program Forum Remaja Nasional PKBI sebelum Musyawarah Nasional XVIII.",
      "Akademi ini membekali remaja agar mampu berkontribusi secara bermakna pada Musyawarah Nasional dan sidang pengambilan keputusan di perkumpulan.",
    ],
    gambar: [
      { berkas: "akademi-pembukaan.webp", alt: "Sambutan pembukaan Akademi Kebijakan Remaja", lebar: 1400, tinggi: 788 },
      { berkas: "akademi-tema.webp", alt: "Sesi Akademi Kebijakan Remaja di depan layar bertema kegiatan", lebar: 1600, tinggi: 900 },
      { berkas: "akademi-materi.webp", alt: "Sesi materi tentang kebijakan PKBI", lebar: 1400, tinggi: 1050 },
      { berkas: "akademi-perlindungan.webp", alt: "Materi kebijakan pencegahan dan perlindungan dari kekerasan dan eksploitasi seksual", lebar: 1600, tinggi: 900 },
      { berkas: "akademi-forum.webp", alt: "Peserta duduk melingkar mengikuti sesi Akademi Kebijakan Remaja", lebar: 1600, tinggi: 900 },
      { berkas: "akademi-pendapat.webp", alt: "Seorang peserta menyampaikan pendapat dalam sesi diskusi", lebar: 1600, tinggi: 900 },
      { berkas: "akademi-diskusi.webp", alt: "Diskusi kelompok peserta dengan kertas catatan", lebar: 908, tinggi: 1400 },
      { berkas: "akademi-kelompok.webp", alt: "Peserta berdiri di depan ruangan dalam salah satu sesi", lebar: 903, tinggi: 1600 },
    ],
  },
  {
    slug: "mc-webinar-hiv-perempuan",
    judul: "MC webinar HIV dan Perempuan",
    kategori: "organisasi",
    grup: "pkbi",
    urut: "2025-12-23",
    tanggal: "23 Desember 2025",
    isi: ["Menjadi pembawa acara webinar HUT PKBI ke-68 bertema “HIV & Perempuan” yang diselenggarakan PKBI Daerah Jambi."],
    gambar: [],
  },
  {
    slug: "mc-webinar-puasa-tenang",
    judul: "MC webinar Puasa Tenang Tanpa Cemas",
    kategori: "organisasi",
    grup: "pkbi",
    urut: "2026-03-13",
    tanggal: "13 Maret 2026",
    isi: ["Menjadi pembawa acara webinar “Puasa Tenang Tanpa Cemas: Kupas Tuntas Haid, Hamil dan Kesehatan Reproduksi” yang diselenggarakan PKBI Daerah Jambi."],
    gambar: [],
  },
  {
    slug: "pelatihan-grand-design",
    judul: "Pelatihan Grand Design Remaja Berdaya Batch 1",
    kategori: "organisasi",
    grup: "pkbi",
    urut: "2025-04-13",
    tanggal: "15 Maret–13 April 2025",
    pencapaian: "Lulus Pelatihan Grand Design Remaja Berdaya Batch 1",
    isi: [
      "Mengikuti dan lulus pelatihan yang diselenggarakan RAJA Youth Center PKBI Daerah Jambi.",
      "Dokumentasi di bawah berasal dari unggahan Instagram @rajayouthcenter pada 19 Maret 2025, tentang hari kedua Implementasi Grand Design Remaja PKBI Daerah Jambi (Youth Capacity Building) dengan seruan “Membangun Gerakan Remaja yang Inklusif”.",
    ],
    kartu: "kartu-grand-design-hari2.webp",
    gambar: [
      { berkas: "grand-design-hari2.webp", alt: "Poster Youth Capacity Building, Implementasi Grand Design Remaja, dengan foto bersama peserta", lebar: 1220, tinggi: 1383, keterangan: "Sumber: Instagram @rajayouthcenter, 19 Maret 2025." },
    ],
  },
  {
    slug: "ketua-bidang-riset-himasi",
    judul: "Ketua Bidang Riset HIMASI",
    kategori: "organisasi",
    grup: "himasi",
    urut: "2026-01",
    tanggal: "Januari 2026 sampai sekarang",
    pencapaian: "Ketua Bidang Riset, HIMASI Universitas Jambi",
    isi: [
      "Sebagai Ketua Bidang Riset, saya bertanggung jawab atas dua program kerja: Study Club HIMASI Batch 6 dan Artikel Riset dan Teknologi di website HIMASI.",
      "Selain itu, saya mengadakan pelatihan TI dan memetakan kebutuhan kompetensi anggota.",
    ],
    kartu: "kartu-himasi-kabid-riset.webp",
    gambar: [
      { berkas: "himasi-kabid-riset.webp", alt: "Umar berjaket HIMASI dengan tanda pengenal Ketua Bidang Riset", lebar: 901, tinggi: 1600 },
    ],
    terkait: [
      "ketua-pelaksana-study-club",
      "artikel-ai-skena-game",
      "artikel-study-club-batch-6",
      "artikel-mythos",
      "artikel-kelangkaan-ram",
    ],
  },
  {
    slug: "juara-kedua-study-club",
    judul: "Juara Kedua Study Club HIMASI Batch 5 bidang Pemrograman Web",
    kategori: "organisasi",
    grup: "himasi",
    urut: "2025-08-11",
    tanggal: "11–15 Agustus 2025",
    pencapaian: "Juara Kedua Study Club HIMASI Batch 5, bidang Pemrograman Web",
    isi: [
      "Saya mengikuti Study Club HIMASI Batch 5 di kelas Pemrograman Web dan meraih Juara Kedua.",
      "Materi kelas ini mencakup HTML, CSS, JavaScript, perancangan basis data, dan CRUD pada website sederhana. Tautan di bawah adalah liputan kegiatannya di situs HIMASI, ditulis oleh Agnela Amisha Dewi.",
    ],
    kartu: "kartu-studyclub5-serah.webp",
    gambar: [
      { berkas: "studyclub5-serah.webp", alt: "Umar menerima sertifikat peserta Study Club HIMASI", lebar: 900, tinggi: 1600 },
      { berkas: "studyclub5-sertifikat.webp", alt: "Sertifikat Juara Kedua Study Club bidang Pemrograman Web atas nama Maulana Umar Al-Faroq", lebar: 1400, tinggi: 677 },
    ],
    tautan: "https://himasi.unja.ac.id/2025/08/24/study-club-batch-5-mobile-application-development-pemrograman-web-dasar/",
  },
  {
    slug: "magang-ciptareka",
    judul: "Magang di Ciptareka.ID",
    kategori: "pengalaman",
    grup: "ciptareka",
    urut: "2026-01",
    tanggal: "Januari 2026",
    isi: ["Mengembangkan sistem rekam medis elektronik berbasis web dan aplikasi usaha laundry. Saya ikut menganalisis kebutuhan, mengembangkan fitur, dan mengujinya dengan CodeIgniter."],
    kartu: "kartu-magang-tim.webp",
    gambar: [
      { berkas: "magang-ciptareka.webp", alt: "Umar berfoto bersama di depan papan nama Ciptareka.ID", lebar: 720, tinggi: 1280 },
    ],
  },
  {
    slug: "akuntan-paruh-waktu",
    judul: "Akuntan paruh waktu di CV. Jiraik Mandiri",
    kategori: "pengalaman",
    grup: "jiraik",
    urut: "2025-08",
    tanggal: "Agustus 2025 sampai sekarang",
    isi: ["Mencatat pembukuan, menyusun laporan, dan menjaga konsistensi data."],
    gambar: [],
  },
  {
    slug: "website-desa-mendalo-indah",
    judul: "Prototipe website BUMDes Desa Mendalo Indah",
    kategori: "karya",
    grup: "tugas-kuliah",
    urut: "2025-06",
    tanggal: "2025",
    isi: [
      "Proyek mata kuliah Analisis dan Perancangan Sistem Informasi dengan metode Waterfall. Peran saya: analisis kebutuhan, sitemap, wireframe, dan pengembangan antarmuka.",
      "Hasilnya prototipe Figma untuk BUMDes Mahesa Jaya di Desa Mendalo Indah, Muaro Jambi: beranda dengan unit usaha (laundry, pulsa, dan hasil panen), testimoni, dan galeri, halaman struktur pengurus, serta halaman login.",
    ],
    kartu: "kartu-bumdes.webp",
    gambar: [
      { berkas: "bumdes-beranda.webp", alt: "Beranda prototipe website BUMDes Mahesa Jaya", lebar: 1280, tinggi: 800 },
      { berkas: "bumdes-unit.webp", alt: "Bagian unit usaha: laundry, pulsa, dan hasil panen", lebar: 1280, tinggi: 600 },
      { berkas: "bumdes-login.webp", alt: "Halaman login prototipe", lebar: 1280, tinggi: 800 },
    ],
    tautan: "https://www.figma.com/proto/wpY2ednEOXZhCq5PPypWMb/web-bumdes?node-id=140-998&starting-point-node-id=140%3A998&scaling=scale-down-width",
  },
  {
    slug: "ketua-pelaksana-study-club",
    judul: "Ketua pelaksana Study Club HIMASI Batch 6",
    kategori: "organisasi",
    grup: "himasi",
    urut: "2026-08-10",
    tanggal: "10–18 Agustus 2026",
    pencapaian: "Ketua pelaksana Study Club HIMASI Universitas Jambi",
    isi: ["Menjadi ketua pelaksana program Study Club yang diselenggarakan Himpunan Mahasiswa Sistem Informasi (HIMASI) Universitas Jambi."],
    kartu: "kartu-studyclub-1.webp",
    gambar: [
      { berkas: "studyclub-1.webp", alt: "Penyerahan bingkisan pada graduation Study Club", lebar: 788, tinggi: 1400 },
      { berkas: "studyclub-2.webp", alt: "Penyerahan bingkisan kepada peserta Study Club", lebar: 788, tinggi: 1400 },
      { berkas: "studyclub-3.webp", alt: "Foto penyerahan bingkisan di akhir Study Club", lebar: 788, tinggi: 1400 },
    ],
  },
  {
    slug: "anggota-genbi",
    judul: "Anggota GenBI Komisariat UNJA",
    kategori: "organisasi",
    grup: "genbi",
    urut: "2026-11",
    isi: ["Saya anggota GenBI Wilayah Jambi, Komisariat Universitas Jambi, di Divisi Lingkungan Hidup. Di divisi ini saya menjadi ketua pelaksana program kerja GenBI EcoCraft."],
    gambar: [
      { berkas: "genbi.webp", alt: "Swafoto Umar dan tiga teman berseragam biru GenBI", lebar: 1400, tinggi: 933 },
    ],
  },
  {
    slug: "pengujian-website-biologi",
    kartu: "kartu-biologi.webp",
    judul: "Pengujian website Prodi Biologi FST UNJA",
    kategori: "karya",
    grup: "tugas-kuliah",
    urut: "2026-12",
    isi: [
      "Proyek akhir mata kuliah Pengujian Perangkat Lunak, dikerjakan bersama tim beranggotakan lima orang terhadap website biologi.fst.unja.ac.id.",
      "Pengujian manual: 55 test case fungsional pada 10 modul, antara lain beranda, navigasi menu, akademik, berita, unduh, kontak, dan footer.",
      "Pengujian otomatis: 47 test case hasil perekaman dijalankan dengan Katalon Studio, mencakup alur navigasi utama.",
      "Pengujian performa: Apache JMeter pada sembilan halaman publik dengan skenario 10, 25, dan 50 pengguna virtual, masing-masing tiga ulangan selama 120 detik, dengan kriteria average response time, P95, dan error rate.",
      "Pengujian usability: kuesioner System Usability Scale (SUS) diisi 10 responden.",
      "Pengujian dilakukan dengan izin dosen pengampu.",
    ],
    gambar: [
      { berkas: "uji-biologi-beranda.webp", alt: "Halaman beranda website Program Studi Biologi FST UNJA", lebar: 1600, tinggi: 917, keterangan: "Website yang diuji: halaman beranda Program Studi Biologi FST UNJA." },
      { berkas: "uji-biologi-jmeter.webp", alt: "Dashboard Apache JMeter untuk pengujian performa sembilan halaman", lebar: 1600, tinggi: 920, keterangan: "Dashboard Apache JMeter dari pengujian performa." },
    ],
  },
  {
    slug: "artikel-ai-skena-game",
    judul: "AI Mengubah Skena Game: Dari Tekken 6 di PC hingga Minecraft di Dunia Elden Ring, Keren Sekaligus Mengancam",
    kategori: "karya",
    grup: "artikel-himasi",
    urut: "2026-11-08",
    tanggal: "8 November 2026",
    isi: ["Artikel yang saya tulis untuk situs HIMASI Universitas Jambi. Di HIMASI, saya Penanggung Jawab program kerja Artikel Riset dan Teknologi."],
    gambar: [
      { berkas: "sampul-ai.webp", alt: "Ilustrasi proyek Tekken 6 Native PC Port", lebar: 480, tinggi: 270, keterangan: "Sampul dari artikel di situs HIMASI." },
    ],
    tautan: "https://himasi.unja.ac.id/2026/11/08/ai-mengubah-skena-game-dari-tekken-6-di-pc-hingga-minecraft-di-dunia-elden-ring-keren-sekaligus-mengancam/",
  },
  {
    slug: "artikel-study-club-batch-6",
    judul: "Study Club Batch 6 HIMASI UNJA: Perkuat Kompetensi UI/UX dan Pemrograman Web Dasar",
    kategori: "karya",
    grup: "artikel-himasi",
    urut: "2026-08-28",
    tanggal: "28 Agustus 2026",
    isi: ["Artikel yang saya tulis untuk situs HIMASI Universitas Jambi. Di HIMASI, saya Penanggung Jawab program kerja Artikel Riset dan Teknologi."],
    gambar: [
      { berkas: "sampul-sc.webp", alt: "Foto bersama peserta Study Club HIMASI Batch 6", lebar: 1400, tinggi: 1050, keterangan: "Sampul dari artikel di situs HIMASI." },
    ],
    tautan: "https://himasi.unja.ac.id/2026/08/28/study-club-batch-6-himasi-unja-perkuat-kompetensi-ui-ux-dan-pemrograman-web-dasar/",
  },
  {
    slug: "artikel-mythos",
    judul: "Mythos dan Bayang-Bayang Kesadaran: Menelaah Klaim Anthropic tentang AI yang “Berpikir” dalam Dunia Zero-Day",
    kategori: "karya",
    grup: "artikel-himasi",
    urut: "2026-05-30",
    tanggal: "30 Mei 2026",
    isi: ["Artikel yang saya tulis untuk situs HIMASI Universitas Jambi. Di HIMASI, saya Penanggung Jawab program kerja Artikel Riset dan Teknologi."],
    gambar: [
      { berkas: "sampul-mythos.webp", alt: "Ilustrasi Claude Mythos dan logo Anthropic", lebar: 1013, tinggi: 675, keterangan: "Sampul dari artikel di situs HIMASI." },
    ],
    tautan: "https://himasi.unja.ac.id/2026/05/30/mythos-dan-bayang-bayang-kesadaran-menelaah-klaim-anthropic-tentang-ai-yang-berpikir-dalam-dunia-zero-day/",
  },
  {
    slug: "artikel-kelangkaan-ram",
    judul: "Kelangkaan Stok RAM di Era AI: Penyebab, Dampak, Durasi Tren & Upaya Alternatif Produsen",
    kategori: "karya",
    grup: "artikel-himasi",
    urut: "2026-02-21",
    tanggal: "21 Februari 2026",
    isi: ["Artikel yang saya tulis untuk situs HIMASI Universitas Jambi. Di HIMASI, saya Penanggung Jawab program kerja Artikel Riset dan Teknologi."],
    gambar: [
      { berkas: "sampul-ram.webp", alt: "Ilustrasi deretan server AI", lebar: 1400, tinggi: 700, keterangan: "Sampul dari artikel di situs HIMASI." },
    ],
    tautan: "https://himasi.unja.ac.id/2026/02/21/kelangkaan-stok-ram-di-era-ai-penyebab-dampak-durasi-tren-upaya-alternatif-produsen/",
  },
  {
    slug: "lkti-jambi-spark-sevcon",
    judul: "10 Besar Finalis LKTI Jambi SPARK 2026",
    kategori: "kompetisi",
    grup: "jambi-spark",
    urut: "2026-08-18",
    tanggal: "18 Agustus 2026",
    pencapaian: "10 Besar Finalis Lomba Karya Tulis Ilmiah Jambi SPARK 2026, Bank Indonesia Provinsi Jambi",
    isi: [
      "Saya dan tim masuk 10 besar finalis lomba karya tulis ilmiah Jambi SPARK 2026 dengan karya SEVCON (Smart Event Economy).",
      "Judul karya: Perancangan SEVCON Smart Event Economy Berbasis Web sebagai Sistem Manajemen Lapak dan Pelaporan Analitik Omzet UMKM untuk Mengukur Dampak Ekonomi Event Daerah di Provinsi Jambi.",
      "SEVCON (Smart Event Economy) adalah rancangan sistem berbasis web untuk membantu menilai dampak ekonomi event daerah di Provinsi Jambi. Gagasannya berangkat dari keberhasilan event yang masih sering diukur dari ramainya pengunjung saja. Sistem ini menghubungkan pengelolaan lapak UMKM sebelum acara dengan pelaporan omzet setelah acara, sehingga penyelenggara punya data untuk mengevaluasi kegiatan.",
      "Naskah lengkap tidak dipublikasikan.",
    ],
    gambar: [
      { berkas: "sevcon-1.webp", alt: "Tim SEVCON di Kantor Perwakilan Bank Indonesia Jambi", lebar: 1400, tinggi: 788 },
      { berkas: "sevcon-2.webp", alt: "Foto bersama di Kantor Perwakilan Bank Indonesia Jambi", lebar: 788, tinggi: 1400 },
      { berkas: "sevcon-3.webp", alt: "Kolase pose Tim 7 SEVCON", lebar: 788, tinggi: 1400 },
    ],
    tautan: "https://official.genbijambi.com/prestasi/finalis-10-besar-jambi-spark-202-bank-indonesia-provinsi-jambi-maulana-umar-al-faroq",
  },
  {
    slug: "ecocraft-tpa",
    judul: "Ketua Pelaksana GenBI EcoCraft di TPA Talang Gulo",
    kategori: "organisasi",
    grup: "genbi",
    urut: "2026-11-22",
    tanggal: "22 November 2026",
    isi: [
      "Saya menjadi ketua pelaksana GenBI EcoCraft, program kerja Divisi Lingkungan Hidup GenBI Komisariat UNJA. Kegiatan ini bekerja sama dengan DLH Kota Jambi melalui TPA Talang Gulo serta Akarupa, dan diikuti 35 anggota GenBI Jambi.",
      "Peserta belajar tentang dampak sampah, membuat manik-manik dari kertas bekas, lalu melihat langsung alur pengolahan sampah di TPA.",
      "Artikel kegiatan di situs GenBI Jambi saya tulis bersama Siti Rohmah.",
    ],
    gambar: [
      { berkas: "ecocraft-tpa-1.webp", alt: "Foto bersama peserta GenBI EcoCraft di TPA Talang Gulo", lebar: 1203, tinggi: 675 },
      { berkas: "ecocraft-tpa-2.webp", alt: "Anggota GenBI menggulung kertas bekas menjadi manik-manik", lebar: 1159, tinggi: 773 },
      { berkas: "ecocraft-tpa-3.webp", alt: "Penyerahan sertifikat kepada pemateri dari Akarupa", lebar: 1159, tinggi: 651 },
      { berkas: "ecocraft-tpa-4.webp", alt: "Peserta memakai rompi dan helm saat kunjungan lapangan", lebar: 1159, tinggi: 773 },
    ],
    tautan: "https://official.genbijambi.com/news/genbi-ecocraft-mengubah-sampah-menjadi-karya-menjadikan-aksi-penuh-makna-di-tpa-talang-gulo-jambi",
  },
  {
    slug: "ecocraft-smpn7",
    judul: "Ketua Pelaksana GenBI EcoCraft di SMP Negeri 7 Kota Jambi",
    kategori: "organisasi",
    grup: "genbi",
    urut: "2026-12-03",
    tanggal: "3 Desember 2026",
    pencapaian: "Ketua Pelaksana GenBI EcoCraft, GenBI Komisariat Universitas Jambi",
    isi: [
      "Saya menjadi ketua pelaksana GenBI EcoCraft bersama 44 siswa SMP Negeri 7 Kota Jambi.",
      "Kegiatannya berisi edukasi Cinta, Bangga, Paham Rupiah dari Duta Muda CBP Rupiah dan praktik mengolah limbah kertas menjadi roncean.",
      "Artikel kegiatan di situs GenBI Jambi ditulis oleh Beno Dwi Pratama dan Putri Yani.",
    ],
    gambar: [
      { berkas: "ecocraft-smpn7-1.webp", alt: "Foto bersama panitia, pemateri, dan siswa SMP Negeri 7 Kota Jambi", lebar: 1280, tinggi: 960 },
      { berkas: "ecocraft-smpn7-2.webp", alt: "Sambutan pembukaan GenBI EcoCraft di SMP Negeri 7", lebar: 1400, tinggi: 788 },
      { berkas: "ecocraft-smpn7-3.webp", alt: "Edukasi CBP Rupiah di depan siswa", lebar: 1400, tinggi: 788 },
      { berkas: "ecocraft-smpn7-4.webp", alt: "Penyerahan sertifikat kepada pemateri CBP Rupiah", lebar: 1400, tinggi: 788 },
    ],
    tautan: "https://official.genbijambi.com/news/genbi-ecocraft-dari-sampah-jadi-karya-dari-rupiah-untuk-negeri-aksi-genbi-bersama-generasi-muda-smp-negeri-7-kota-jambi",
  },
];

export const semuaUnggahan = [...daftar].sort((a, b) => b.urut.localeCompare(a.urut));
