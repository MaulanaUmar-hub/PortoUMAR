"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Bintang, Bulat, Titik } from "@/components/hiasan";
import { profil, ringkasan } from "@/content/beranda";

const urut = (n: number) => ({ "--urut": n }) as React.CSSProperties;
// lapisan selebar kotak foto, supaya tiap elemen bisa terseret bergiliran
const lapis = "geser geser-foto pointer-events-none absolute inset-0";

export function Hero({ potret, potretKecil }: { potret: React.ReactNode; potretKecil: React.ReactNode }) {
  const [terbuka, setTerbuka] = useState(false);
  const bagian = useRef<HTMLElement>(null);
  const nama = useRef<HTMLButtonElement>(null);
  const judul = useRef<HTMLHeadingElement>(null);
  const pernahDibuka = useRef(false);

  // fokus mengikuti isi yang sedang tampil
  useEffect(() => {
    if (terbuka) {
      pernahDibuka.current = true;
      judul.current?.focus({ preventScroll: true });
      bagian.current?.scrollIntoView({ block: "start", behavior: "smooth" });
    } else if (pernahDibuka.current) {
      nama.current?.focus({ preventScroll: true });
    }
  }, [terbuka]);

  return (
    <section
      ref={bagian}
      tabIndex={-1}
      onKeyDown={(e) => e.key === "Escape" && setTerbuka(false)}
      className={`hero ${terbuka ? "terbuka" : ""} @container relative mx-auto grid max-w-6xl overflow-x-clip px-5 pt-3 pb-6 outline-none md:px-10 md:pt-10 md:pb-16`}
    >
      {/* dua lapisan di sel yang sama: tampilan awal dan ringkasan */}
      <div className="col-start-1 row-start-1 grid content-start items-end md:content-stretch md:grid-cols-[7fr_5fr] md:gap-10">
        <div inert={terbuka} className="pemicu relative self-center before:absolute before:-inset-8 max-md:z-10 max-md:before:hidden">
          <div className="geser" style={urut(0)}>
            <h1 className="naik relative origin-left [--urut:1] transition-[scale] duration-500 ease-out motion-reduce:transition-none aktif:scale-[1.04] font-judul text-[clamp(4rem,19vw,10rem)] leading-[0.98] uppercase md:text-[clamp(6rem,12vw,10rem)]">
              {/* baris dipatah setelah nama depan supaya "A.F" tidak tertinggal sendirian */}
              {profil.nama.split(" ")[0]}
              <br />
              {profil.nama.split(" ").slice(1).join(" ")}
            </h1>
          </div>
          <div className="geser relative" style={urut(1)}>
            <div className="naik relative mt-4 inline-block [--urut:2] md:mt-6">
              {/* alas kuning di belakang nama, bergeser keluar seperti lengkung di foto */}
              <span aria-hidden="true" className="absolute inset-0 rounded-lg bg-kuning transition-[translate,rotate,border-radius] duration-500 ease-out motion-reduce:transition-none aktif:translate-x-3 aktif:translate-y-3 aktif:-rotate-2 aktif:rounded-[2rem]" />
              <button
                ref={nama}
                type="button"
                aria-expanded={terbuka}
                onClick={() => setTerbuka(true)}
                className="relative cursor-pointer rounded-lg bg-tinta px-8 py-3 text-lg tracking-widest text-white uppercase transition-[scale,border-radius] duration-500 ease-out motion-reduce:transition-none aktif:scale-105 aktif:rounded-[2rem]"
              >
                Ayo kenalan!
              </button>
              <Bintang className="top-1/2 -right-12 -mt-3.5 scale-0 text-merah transition-[rotate,scale] duration-500 ease-out motion-reduce:transition-none aktif:scale-125 aktif:rotate-90" />
            </div>
            <noscript>
              <Link href="/tentang" className="font-bold underline">Kenali aku di halaman Tentang</Link>
            </noscript>
          </div>
        </div>

        {/* before: memperluas area kursor, jadi efek mulai saat kursor mendekat.
            Di HP dimatikan: di susunan satu kolom area itu menutupi tombol "Ayo kenalan!". */}
        <div tabIndex={-1} className="naik pemicu relative mx-auto -mt-3 w-full max-w-sm md:mt-0 outline-none [--urut:3] before:absolute before:-inset-10 max-md:before:hidden">
          <div className={lapis} style={urut(4)}>
            <Titik className="top-6 -left-10 transition-[translate] duration-500 ease-out motion-reduce:transition-none aktif:-translate-x-3 aktif:-translate-y-3" />
            <Titik className="-right-8 bottom-0 transition-[translate] duration-500 ease-out motion-reduce:transition-none aktif:translate-x-3 aktif:translate-y-3" />
          </div>
          {/* lengkung kuning membulat penuh dan melebar */}
          <div className={lapis} style={urut(2)}>
            <div className="absolute inset-x-0 top-8 bottom-0 rounded-t-[12rem] rounded-b-none bg-kuning transition-[border-radius,scale] duration-500 ease-out motion-reduce:transition-none aktif:scale-105 aktif:rounded-[4rem] aktif:rounded-t-[12rem]" />
          </div>
          <div className="geser geser-foto relative" style={urut(1)}>
            {/* turun selisih perbesaran lengkung, supaya alas foto tetap menempel */}
            <div className="relative origin-bottom transition-[scale,translate] duration-500 ease-out motion-reduce:transition-none aktif:translate-y-[calc(2.5%-0.8px)] aktif:scale-[1.07]">
              {potret}
            </div>
          </div>
          <div className={lapis} style={urut(5)}>
            <Bintang className="-top-2 right-0 text-merah transition-[rotate,scale] duration-500 ease-out motion-reduce:transition-none aktif:scale-150 aktif:rotate-90" />
            <Bintang className="bottom-10 -left-8 text-hijau transition-[rotate,scale] duration-500 ease-out motion-reduce:transition-none aktif:scale-150 aktif:-rotate-90" />
            <Bulat className="top-8 left-4 md:top-0 bg-kuning transition-[translate,scale] duration-500 ease-out motion-reduce:transition-none aktif:-translate-y-4 aktif:scale-150" />
          </div>
        </div>
      </div>

      <div
        inert={!terbuka}
        className={`ringkas col-start-1 row-start-1 w-full self-center justify-self-end lg:w-[54%] ${
          // saat tertutup, di layar kecil ringkasan keluar dari alur supaya tidak menyisakan ruang kosong di bawah foto
          terbuka ? "" : "pointer-events-none max-lg:absolute max-lg:inset-x-5 max-lg:top-3 max-lg:w-auto md:max-lg:inset-x-10"
        }`}
      >
        <div className="lg:hidden" style={urut(0)}>{potretKecil}</div>
        <h2 ref={judul} tabIndex={-1} style={urut(1)} className="mt-4 font-judul text-5xl leading-[1.05] uppercase outline-none md:text-6xl lg:mt-0">
          {ringkasan.sapaan}
        </h2>
        <p style={urut(2)} className="mt-4 text-lg">{ringkasan.isi}</p>
        <p className="mt-4 flex flex-wrap items-center gap-4" style={urut(3)}>
          <Link href="/tentang" className="inline-flex min-h-12 items-center rounded-full bg-tinta px-7 font-bold text-white">
            Selengkapnya tentang aku
          </Link>
          <button type="button" onClick={() => setTerbuka(false)} className="min-h-12 cursor-pointer rounded-full border-2 border-tinta bg-white px-7 font-bold">
            Kembali
          </button>
        </p>
      </div>
    </section>
  );
}
