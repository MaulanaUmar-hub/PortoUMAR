export type Gambar = { berkas: string; alt: string; lebar: number; tinggi: number };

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
    gambar: [
      { berkas: "k4-poster.webp", alt: "Poster siaran Jaga Malam bersama relawan PKBI Jambi", lebar: 861, tinggi: 1040 },
      { berkas: "k4-siaran.webp", alt: "Tayangan langsung studio Jaga Malam RRI Pro2", lebar: 1000, tinggi: 564 },
    ],
  },
  {
    slug: "website-kawan-cerito",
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
      "Saya mengelola program pengembangan kapasitas remaja, merancang pelatihan keterampilan digital, mengelola data kegiatan, berkoordinasi lintas tim, dan mengelola media sosial.",
    ],
    gambar: [],
  },
  {
    slug: "munas-pkbi-xviii",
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
      { berkas: "munas-delegasi.webp", alt: "Delegasi berbusana daerah di depan mural Munas XVIII PKBI", lebar: 1400, tinggi: 1045 },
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
      { berkas: "akademi-materi.webp", alt: "Sesi materi tentang kebijakan PKBI", lebar: 1400, tinggi: 1050 },
      { berkas: "akademi-diskusi.webp", alt: "Diskusi kelompok peserta dengan kertas catatan", lebar: 908, tinggi: 1400 },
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
    isi: ["Mengikuti dan lulus pelatihan yang diselenggarakan RAJA Youth Center PKBI Daerah Jambi."],
    gambar: [],
  },
  {
    slug: "ketua-bidang-riset-himasi",
    judul: "Ketua Bidang Riset HIMASI",
    kategori: "organisasi",
    grup: "himasi",
    urut: "2026-01",
    tanggal: "Januari 2026 sampai sekarang",
    pencapaian: "Ketua Bidang Riset, HIMASI Universitas Jambi",
    isi: ["Mengelola program Study Club, menulis artikel untuk situs HIMASI, mengadakan pelatihan TI, dan memetakan kebutuhan kompetensi anggota."],
    gambar: [],
  },
  {
    slug: "peserta-terbaik-study-club",
    judul: "Peserta terbaik peringkat 2 Study Club HIMASI",
    kategori: "organisasi",
    grup: "himasi",
    urut: "2025-08",
    tanggal: "Agustus 2025",
    pencapaian: "Peserta Terbaik Peringkat 2, Study Club HIMASI",
    isi: ["Meraih peringkat 2 peserta terbaik pada Study Club yang diselenggarakan HIMASI Universitas Jambi."],
    gambar: [],
  },
  {
    slug: "magang-ciptareka",
    judul: "Magang di Ciptareka.ID",
    kategori: "pengalaman",
    grup: "ciptareka",
    urut: "2026-01",
    tanggal: "Januari 2026",
    isi: ["Mengembangkan sistem rekam medis elektronik berbasis web dan aplikasi usaha laundry. Saya ikut menganalisis kebutuhan, mengembangkan fitur, dan mengujinya dengan CodeIgniter."],
    gambar: [],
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
    judul: "Prototipe website Desa Mendalo Indah",
    kategori: "karya",
    grup: "tugas-kuliah",
    urut: "2025-06",
    tanggal: "2025",
    isi: ["Proyek mata kuliah Analisis dan Perancangan Sistem Informasi dengan metode Waterfall. Peran saya: analisis kebutuhan, sitemap, wireframe, dan pengembangan antarmuka."],
    gambar: [],
  },
  {
    slug: "ketua-pelaksana-study-club",
    judul: "Ketua pelaksana Study Club HIMASI",
    kategori: "organisasi",
    grup: "himasi",
    urut: "2026-08-10",
    tanggal: "10–18 Agustus 2026",
    pencapaian: "Ketua pelaksana Study Club HIMASI Universitas Jambi",
    isi: ["Menjadi ketua pelaksana program Study Club yang diselenggarakan Himpunan Mahasiswa Sistem Informasi (HIMASI) Universitas Jambi."],
    gambar: [
      { berkas: "studyclub-1.webp", alt: "Penyerahan bingkisan pada graduation Study Club", lebar: 788, tinggi: 1400 },
      { berkas: "studyclub-2.webp", alt: "Penyerahan bingkisan kepada peserta Study Club", lebar: 788, tinggi: 1400 },
      { berkas: "studyclub-3.webp", alt: "Foto penyerahan bingkisan di akhir Study Club", lebar: 788, tinggi: 1400 },
    ],
  },
  {
    slug: "anggota-genbi",
    judul: "Anggota GenBI Provinsi Jambi",
    kategori: "organisasi",
    grup: "genbi",
    urut: "2026-11",
    isi: ["Bergabung bersama teman-teman GenBI Provinsi Jambi."],
    gambar: [
      { berkas: "genbi.webp", alt: "Swafoto Umar dan tiga teman berseragam biru GenBI", lebar: 1400, tinggi: 933 },
    ],
  },
  {
    slug: "pengujian-website-biologi",
    judul: "Pengujian website Prodi Biologi FST UNJA",
    kategori: "karya",
    grup: "tugas-kuliah",
    urut: "2026-12",
    isi: [
      "Proyek akhir mata kuliah Pengujian Perangkat Lunak, dikerjakan tim lima orang. Kami menguji fungsionalitas dan performa website dengan pengujian manual, Katalon Studio, dan Apache JMeter.",
    ],
    gambar: [],
  },
];

export const semuaUnggahan = [...daftar].sort((a, b) => b.urut.localeCompare(a.urut));
