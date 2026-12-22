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
            <h1 className="naik [--urut:1] font-judul text-[clamp(4rem,19vw,10rem)] leading-[0.98] uppercase md:text-[clamp(6rem,12vw,10rem)]">
              Personal Portfolio
            </h1>
            <p className="naik [--urut:2] mt-6 inline-block rounded-lg bg-tinta px-8 py-3 text-lg tracking-widest text-white uppercase">
              {profil.nama}
            </p>
          </div>
          {/* before: memperluas area kursor, jadi efek mulai saat kursor mendekat */}
          <div className="naik group/foto relative mx-auto w-full max-w-sm [--urut:3] before:absolute before:-inset-10">
            <Titik className="top-6 -left-10 transition-[translate] duration-500 ease-out motion-reduce:transition-none group-hover/foto:-translate-x-3 group-hover/foto:-translate-y-3" />
            <Titik className="-right-8 bottom-0 transition-[translate] duration-500 ease-out motion-reduce:transition-none group-hover/foto:translate-x-3 group-hover/foto:translate-y-3" />
            <Bintang className="-top-2 right-0 text-merah transition-[rotate,scale] duration-500 ease-out motion-reduce:transition-none group-hover/foto:scale-150 group-hover/foto:rotate-90" />
            <Bintang className="bottom-10 -left-8 text-hijau transition-[rotate,scale] duration-500 ease-out motion-reduce:transition-none group-hover/foto:scale-150 group-hover/foto:-rotate-90" />
            <Bulat className="top-0 left-4 bg-kuning transition-[translate,scale] duration-500 ease-out motion-reduce:transition-none group-hover/foto:-translate-y-4 group-hover/foto:scale-150" />
            {/* lengkung kuning membulat penuh dan melebar */}
            <div className="absolute inset-x-0 top-8 bottom-0 rounded-t-[12rem] rounded-b-none bg-kuning transition-[border-radius,scale,rotate] duration-500 ease-out motion-reduce:transition-none group-hover/foto:scale-105 group-hover/foto:-rotate-3 group-hover/foto:rounded-[4rem] group-hover/foto:rounded-t-[12rem]" />
            <div className="relative origin-bottom transition-[scale] duration-500 ease-out motion-reduce:transition-none group-hover/foto:scale-[1.07]">
              <Foto berkas="potret.webp" alt="Potret Umar berjaket hitam" utuh utama posisi="50% 100%" className="aspect-[9/10]" />
            </div>
          </div>
        </section>

        <section className={bagian}>
          <h2 className="muncul font-judul text-4xl uppercase md:text-6xl">Organisasi</h2>
          <Organisasi />
        </section>

        <section className={bagian} aria-label="Unggahan terbaru">
          <p className="muncul font-judul text-4xl uppercase md:text-6xl">Terbaru</p>
          <Daftar unggahan={semuaUnggahan} />
        </section>
    </>
  );
}
