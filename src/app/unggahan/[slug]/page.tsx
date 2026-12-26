import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Keterangan } from "@/components/daftar";
import { Foto } from "@/components/foto";
import { Bintang, Bulat } from "@/components/hiasan";
import { namaGrup } from "@/content/kategori";
import { semuaUnggahan } from "@/content/unggahan";

export const dynamicParams = false;

export const generateStaticParams = () => semuaUnggahan.map((u) => ({ slug: u.slug }));

const cari = async (params: PageProps<"/unggahan/[slug]">["params"]) => {
  const { slug } = await params;
  return semuaUnggahan.find((u) => u.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: PageProps<"/unggahan/[slug]">): Promise<Metadata> {
  const u = await cari(params);
  return { title: u.judul, description: u.isi[0] };
}

export default async function HalamanUnggahan({ params }: PageProps<"/unggahan/[slug]">) {
  const u = await cari(params);
  // Gambar yang memakai dua kolom: sangat lebar (sertifikat) atau tidak punya pasangan di barisnya.
  const lebarSekali = u.gambar.map((g) => g.lebar / g.tinggi > 1.9);
  const penuh = [...lebarSekali];
  for (let i = 0; i < penuh.length; i++) {
    if (penuh[i]) continue;
    if (i + 1 < penuh.length && !lebarSekali[i + 1]) i++;
    else penuh[i] = true;
  }
  return (
    <article className="relative mx-auto max-w-4xl px-5 py-10 md:px-10">
      <Bintang className="top-2 right-4 text-merah" />
      <Bulat className="top-40 right-1 bg-kuning" />
      <h1 className="font-judul text-4xl leading-tight uppercase md:text-6xl">{u.judul}</h1>
      <div className="mt-4">
        <Keterangan u={u} />
      </div>
      {u.isi.map((p) => (
        <p key={p} className="mt-5 max-w-[65ch]">{p}</p>
      ))}
      {u.tautan && (
        <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href={u.tautan} className="inline-flex min-h-12 items-center rounded-full bg-tinta px-7 font-bold text-white">
            {u.tautan.includes("genbi") ? "Lihat di situs GenBI" : u.tautan.includes("himasi") ? "Baca artikel asli" : u.tautan.includes("railway") || u.tautan.includes("figma.com") ? "Buka prototipenya" : "Buka websitenya"}
          </a>
          {u.repo && (
            <a href={u.repo} className="inline-flex min-h-11 items-center font-bold underline underline-offset-4">
              Lihat kode di GitHub
            </a>
          )}
        </p>
      )}
      {/* ponsel satu kolom; di layar lebar gambar yang lebih dari satu disusun dua kolom */}
      <div className={`mt-8 grid items-center gap-4 ${u.gambar.length > 1 ? "sm:grid-cols-2" : ""}`}>
        {u.gambar.map((g, i) => {
          // tinggi dibatasi agar satu gambar utuh muat di layar; gambar berketerangan tidak melebihi ukuran aslinya
          const lebar = `calc(min(${u.gambar.length > 1 ? "22rem" : "28rem"}, 70vh) * ${g.lebar / g.tinggi})`;
          const maxWidth = g.keterangan ? `min(${lebar}, ${g.lebar}px)` : lebar;
          return (
            <figure key={g.berkas} className={`mx-auto w-full ${penuh[i] && u.gambar.length > 1 ? "sm:col-span-2" : ""}`} style={{ maxWidth }}>
              <div style={{ aspectRatio: `${g.lebar} / ${g.tinggi}` }}>
                <Foto berkas={g.berkas} alt={g.alt} className="h-full w-full rounded-2xl" />
              </div>
              {g.keterangan && <figcaption className="mt-2 text-sm">{g.keterangan}</figcaption>}
            </figure>
          );
        })}
      </div>
      {u.terkait && (
        <section className="mt-10">
          <h2 className="font-judul text-2xl uppercase">Program dan artikel terkait</h2>
          <ul className="mt-3 divide-y divide-tinta/20">
            {semuaUnggahan
              .filter((t) => u.terkait?.includes(t.slug))
              .map((t) => (
                <li key={t.slug}>
                  <Link href={`/unggahan/${t.slug}`} className="block py-3 font-bold underline underline-offset-4">
                    {t.judul}
                  </Link>
                  <span className="block pb-3 text-sm">{t.tanggal}</span>
                </li>
              ))}
          </ul>
        </section>
      )}
      <p className="mt-8">
        <Link href={`/${u.kategori}/${u.grup}`} className="inline-flex min-h-11 items-center font-bold underline underline-offset-4">
          Lihat semua dari {namaGrup(u)}
        </Link>
      </p>
    </article>
  );
}
