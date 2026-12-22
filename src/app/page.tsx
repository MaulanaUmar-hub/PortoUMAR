import { Daftar } from "@/components/daftar";
import { Foto } from "@/components/foto";
import { Bintang, Bulat, Titik } from "@/components/hiasan";
import { Organisasi } from "@/components/organisasi";
import { profil } from "@/content/beranda";
import { semuaUnggahan } from "@/content/unggahan";

const bagian = "relative mx-auto max-w-6xl px-5 py-12 md:px-10";

export default function Beranda() {
  return (
    <>
        <section className={`${bagian} grid items-end gap-10 pt-6 md:grid-cols-[7fr_5fr] md:pt-10 md:pb-16`}>
          <div className="self-center">
            <h1 className="font-judul text-[clamp(4rem,19vw,10rem)] leading-[0.98] uppercase md:text-[clamp(6rem,12vw,10rem)]">
              Personal Portfolio
            </h1>
            <p className="mt-6 inline-block rounded-lg bg-tinta px-8 py-3 text-lg tracking-widest text-white uppercase">
              {profil.nama}
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <Titik className="top-6 -left-10" />
            <Titik className="-right-8 bottom-0" />
            <Bintang className="-top-2 right-0 text-merah" />
            <Bintang className="bottom-10 -left-8 text-hijau" />
            <Bulat className="top-0 left-4 bg-kuning" />
            <div className="absolute inset-x-0 top-8 bottom-0 rounded-t-full bg-kuning" />
            <Foto berkas="potret.webp" alt="Potret Umar berjaket hitam" utuh utama posisi="50% 100%" className="aspect-[9/10]" />
          </div>
        </section>

        <section className={bagian}>
          <h2 className="font-judul text-4xl uppercase md:text-6xl">Organisasi</h2>
          <Organisasi />
        </section>

        <section className={bagian} aria-label="Unggahan terbaru">
          <p className="font-judul text-4xl uppercase md:text-6xl">Terbaru</p>
          <Daftar unggahan={semuaUnggahan} />
        </section>
    </>
  );
}
