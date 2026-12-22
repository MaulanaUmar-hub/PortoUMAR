import { semuaUnggahan, type Unggahan } from "./unggahan";

export type Kategori = {
  slug: Unggahan["kategori"];
  nama: string;
  grup: { slug: string; nama: string }[];
};

export const kategori: Kategori[] = [
  {
    slug: "organisasi",
    nama: "Organisasi",
    grup: [
      { slug: "pkbi", nama: "PKBI Jambi" },
      { slug: "fornas", nama: "Forum Remaja Nasional" },
      { slug: "himasi", nama: "HIMASI" },
      { slug: "genbi", nama: "GenBI" },
    ],
  },
  // Tambahkan lomba dan tempat magang di sini; submenunya muncul otomatis.
  { slug: "kompetisi", nama: "Kompetisi", grup: [{ slug: "jambi-spark", nama: "Jambi SPARK" }] },
  {
    slug: "pengalaman",
    nama: "Pengalaman",
    grup: [
      { slug: "ciptareka", nama: "Ciptareka.ID" },
      { slug: "jiraik", nama: "CV. Jiraik Mandiri" },
    ],
  },
  {
    slug: "karya",
    nama: "Karya",
    grup: [
      { slug: "tugas-kuliah", nama: "Tugas kuliah" },
      { slug: "artikel-himasi", nama: "Artikel HIMASI" },
      { slug: "proyek-pribadi", nama: "Proyek pribadi" },
    ],
  },
];

export const unggahanDi = (k: string, g?: string) =>
  semuaUnggahan.filter((u) => u.kategori === k && (!g || u.grup === g));

export const namaGrup = (u: Unggahan) =>
  kategori.find((k) => k.slug === u.kategori)?.grup.find((g) => g.slug === u.grup)?.nama ?? u.grup;
