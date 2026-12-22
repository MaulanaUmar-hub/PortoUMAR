import type { Metadata } from "next";
import Link from "next/link";
import { Bintang, Titik } from "@/components/hiasan";
import { semuaUnggahan } from "@/content/unggahan";

export const metadata: Metadata = { title: "Pencapaian" };

export default function Pencapaian() {
  const daftar = semuaUnggahan.filter((u) => u.pencapaian);
  return (
    <section className="relative mx-auto max-w-4xl px-5 py-10 md:px-10">
      <Titik className="top-0 right-0" />
      <Bintang className="top-24 right-4 text-merah" />
      <h1 className="font-judul text-5xl uppercase md:text-7xl">Pencapaian</h1>
      <ul className="mt-8">
        {daftar.map((u) => (
          <li key={u.slug} className="border-t-2 border-tinta py-5">
            <h2 className="text-xl font-bold">
              <Link href={`/unggahan/${u.slug}`} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                {u.pencapaian}
              </Link>
            </h2>
            {u.tanggal && <p>{u.tanggal}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
