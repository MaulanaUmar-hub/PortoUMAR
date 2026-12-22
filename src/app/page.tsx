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
        <section tabIndex={-1} className={`hero outline-none ${bagian} grid items-end gap-10 pt-6 md:grid-cols-[7fr_5fr] md:pt-10 md:pb-16`}>
          <div tabIndex={0} className="pemicu relative self-center outline-offset-8 before:absolute before:-inset-8">
            <h1 className="naik relative origin-left [--urut:1] transition-[scale] duration-500 ease-out motion-reduce:transition-none aktif:scale-[1.04] font-judul text-[clamp(4rem,19vw,10rem)] leading-[0.98] uppercase md:text-[clamp(6rem,12vw,10rem)]">
              Personal Portfolio
            </h1>
            <div className="naik relative mt-6 inline-block [--urut:2]">
              {/* alas kuning di belakang nama, bergeser keluar seperti lengkung di foto */}
              <span aria-hidden="true" className="absolute inset-0 rounded-lg bg-kuning transition-[translate,rotate,border-radius] duration-500 ease-out motion-reduce:transition-none aktif:translate-x-3 aktif:translate-y-3 aktif:-rotate-2 aktif:rounded-[2rem]" />
              <p className="relative rounded-lg bg-tinta px-8 py-3 text-lg tracking-widest text-white uppercase transition-[scale,border-radius] duration-500 ease-out motion-reduce:transition-none aktif:scale-105 aktif:rounded-[2rem]">
                {profil.nama}
              </p>
              <Bintang className="top-1/2 -right-12 -mt-3.5 scale-0 text-merah transition-[rotate,scale] duration-500 ease-out motion-reduce:transition-none aktif:scale-125 aktif:rotate-90" />
            </div>
          </div>
          {/* before: memperluas area kursor, jadi efek mulai saat kursor mendekat */}
          <div tabIndex={-1} className="naik pemicu outline-none relative mx-auto w-full max-w-sm [--urut:3] before:absolute before:-inset-10">
            <Titik className="top-6 -left-10 transition-[translate] duration-500 ease-out motion-reduce:transition-none aktif:-translate-x-3 aktif:-translate-y-3" />
            <Titik className="-right-8 bottom-0 transition-[translate] duration-500 ease-out motion-reduce:transition-none aktif:translate-x-3 aktif:translate-y-3" />
            <Bintang className="-top-2 right-0 text-merah transition-[rotate,scale] duration-500 ease-out motion-reduce:transition-none aktif:scale-150 aktif:rotate-90" />
            <Bintang className="bottom-10 -left-8 text-hijau transition-[rotate,scale] duration-500 ease-out motion-reduce:transition-none aktif:scale-150 aktif:-rotate-90" />
            <Bulat className="top-0 left-4 bg-kuning transition-[translate,scale] duration-500 ease-out motion-reduce:transition-none aktif:-translate-y-4 aktif:scale-150" />
            {/* lengkung kuning membulat penuh dan melebar */}
            <div className="absolute inset-x-0 top-8 bottom-0 rounded-t-[12rem] rounded-b-none bg-kuning transition-[border-radius,scale] duration-500 ease-out motion-reduce:transition-none aktif:scale-105 aktif:rounded-[4rem] aktif:rounded-t-[12rem]" />
            {/* turun selisih perbesaran lengkung, supaya alas foto tetap menempel */}
            <div className="relative origin-bottom transition-[scale,translate] duration-500 ease-out motion-reduce:transition-none aktif:translate-y-[calc(2.5%-0.8px)] aktif:scale-[1.07]">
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
