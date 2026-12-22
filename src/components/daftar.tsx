import Link from "next/link";
import { Foto } from "@/components/foto";
import { namaGrup } from "@/content/kategori";
import type { Unggahan } from "@/content/unggahan";

export function Keterangan({ u }: { u: Unggahan }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
      <span className="rounded-lg bg-tinta px-3 py-0.5 font-bold text-white">{namaGrup(u)}</span>
      {u.tanggal && <span className="font-bold">{u.tanggal}</span>}
    </p>
  );
}

// Satu unggahan teratas tampil besar, sisanya baris.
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
  const [utama, ...lain] = unggahan;
  const gambar = utama.gambar[0];

  return (
    <>
      <article className={`muncul relative mt-8 grid items-center gap-6 ${gambar ? "md:grid-cols-2" : ""}`}>
        {gambar && (
          <Foto berkas={gambar.berkas} alt={gambar.alt} utama posisi="50% 30%" className="aspect-[4/3] rounded-2xl" />
        )}
        <div>
          <h2 className="font-judul text-3xl leading-tight uppercase md:text-5xl">
            <Link href={`/unggahan/${utama.slug}`} className="underline-offset-4 after:absolute after:inset-0 hover:underline">
              {utama.judul}
            </Link>
          </h2>
          <div className="mt-3">
            <Keterangan u={utama} />
          </div>
          <p className="mt-4 max-w-[60ch]">{utama.isi[0]}</p>
        </div>
      </article>
      <ul className="mt-10">
        {lain.map((u) => (
          <li key={u.slug} className="muncul relative flex gap-4 border-t-2 border-tinta py-5 md:gap-8">
            <div className="w-24 shrink-0 md:w-44">
              {u.gambar[0] ? (
                <Foto berkas={u.gambar[0].berkas} alt="" posisi="50% 30%" ukuran="(min-width: 768px) 176px, 96px" className="aspect-[4/3] rounded-lg" />
              ) : (
                // tanpa foto: lengkung kuning seperti di sampul
                <span aria-hidden="true" className="block aspect-[4/3] px-[18%] pt-2">
                  <span className="block h-full rounded-t-full bg-kuning" />
                </span>
              )}
            </div>
            <div className="min-w-0">
              <h2 className="font-judul text-xl leading-tight uppercase md:text-3xl">
                <Link href={`/unggahan/${u.slug}`} className="underline-offset-4 after:absolute after:inset-0 hover:underline">
                  {u.judul}
                </Link>
              </h2>
              <div className="mt-2">
                <Keterangan u={u} />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
