import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Daftar } from "@/components/daftar";
import { Bintang } from "@/components/hiasan";
import { kategori, unggahanDi } from "@/content/kategori";

export const dynamicParams = false;

export const generateStaticParams = () => kategori.map((k) => ({ kategori: k.slug }));

const cari = async (params: PageProps<"/[kategori]">["params"]) => {
  const { kategori: slug } = await params;
  return kategori.find((k) => k.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: PageProps<"/[kategori]">): Promise<Metadata> {
  return { title: (await cari(params)).nama };
}

export default async function HalamanKategori({ params }: PageProps<"/[kategori]">) {
  const k = await cari(params);
  return (
    <section className="relative mx-auto max-w-6xl px-5 py-10 md:px-10">
      <Bintang className="top-6 right-6 text-merah" />
      <h1 className="font-judul text-5xl uppercase md:text-7xl">{k.nama}</h1>
      <Daftar unggahan={unggahanDi(k.slug)} />
    </section>
  );
}
