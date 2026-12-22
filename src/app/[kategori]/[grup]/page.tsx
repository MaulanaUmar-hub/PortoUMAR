import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Daftar } from "@/components/daftar";
import { Bintang } from "@/components/hiasan";
import { kategori, unggahanDi } from "@/content/kategori";

export const dynamicParams = false;

export const generateStaticParams = () =>
  kategori.flatMap((k) => k.grup.map((g) => ({ kategori: k.slug, grup: g.slug })));

const cari = async (params: PageProps<"/[kategori]/[grup]">["params"]) => {
  const p = await params;
  const k = kategori.find((x) => x.slug === p.kategori);
  const g = k?.grup.find((x) => x.slug === p.grup);
  return k && g ? { k, g } : notFound();
};

export async function generateMetadata({ params }: PageProps<"/[kategori]/[grup]">): Promise<Metadata> {
  return { title: (await cari(params)).g.nama };
}

export default async function HalamanGrup({ params }: PageProps<"/[kategori]/[grup]">) {
  const { k, g } = await cari(params);
  return (
    <section className="relative mx-auto max-w-6xl px-5 py-10 md:px-10">
      <Bintang className="top-6 right-6 text-hijau" />
      <h1 className="font-judul text-5xl uppercase md:text-7xl">{g.nama}</h1>
      <Daftar unggahan={unggahanDi(k.slug, g.slug)} />
    </section>
  );
}
