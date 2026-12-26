import Link from "next/link";
import { Foto } from "@/components/foto";
import { namaGrup } from "@/content/kategori";
import type { Unggahan } from "@/content/unggahan";

export function Keterangan({ u }: { u: Unggahan }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
      <span className="rounded-lg bg-tinta px-3 py-0.5 font-bold text-white">{namaGrup(u)}</span>
      {/* RAJA Youth Center berada di bawah PKBI Jambi */}
      {u.grup === "pkbi" && <span className="rounded-lg border-2 border-tinta bg-white px-2.5 font-bold">RAJA Youth Center</span>}
      {u.tanggal && <span className="font-bold">{u.tanggal}</span>}
    </p>
  );
}

// Semua unggahan memakai kartu yang sama; dengan bingkai 4:3.
export function Daftar({ unggahan }: { unggahan: Unggahan[] }) {
  if (unggahan.length === 0) {
    return (
      <p className="mt-8 max-w-[50ch] rounded-2xl border-2 border-dashed border-tinta bg-white p-8">
        Belum ada unggahan di sini.{" "}
        <Link href="/" className="font-bold underline underline-offset-4">
          Lihat unggahan terbaru
        </Link>
      </p>
    );
  }
  return (
    <ul className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {unggahan.map((u, i) => (
        <li key={u.slug} className="muncul relative flex min-w-0 flex-col">
          {u.gambar[0] ? (
            <Foto
              berkas={u.kartu ?? u.gambar[0].berkas}
              alt=""
              // foto mendatar mengisi bingkai; foto atau poster tegak tampil utuh
              utuh={!u.kartu && u.gambar[0].lebar < u.gambar[0].tinggi * 1.2}
              utama={i === 0}
              ukuran="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
              className="aspect-[4/3] rounded-lg bg-garis"
            />
          ) : (
            // tanpa foto: lengkung kuning seperti di sampul
            <span aria-hidden="true" className="block aspect-[4/3] rounded-lg bg-garis px-[30%] pt-[14%]">
              <span className="block h-full rounded-t-full bg-kuning" />
            </span>
          )}
          <h2 className="mt-4 font-judul text-2xl leading-tight uppercase">
            <Link href={`/unggahan/${u.slug}`} className="underline-offset-4 after:absolute after:inset-0 hover:underline">
              {u.judul}
            </Link>
          </h2>
          <div className="mt-2">
            <Keterangan u={u} />
          </div>
          <p className="mt-3 line-clamp-3 text-sm">{u.isi[0]}</p>
        </li>
      ))}
    </ul>
  );
}
