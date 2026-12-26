"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Bintang, Bulat } from "@/components/hiasan";
import { profil } from "@/content/beranda";

// Jalan sebelum halaman digambar: sekali per sesi browser. Tanpa JavaScript, tirai tetap selesai sendiri.
const sekali = `try{if(sessionStorage.getItem("pembuka"))document.documentElement.classList.add("tanpa-pembuka");else if(location.pathname==="/")sessionStorage.setItem("pembuka","1")}catch(e){}`;

const lewati = () => document.documentElement.classList.add("tanpa-pembuka");

// Tirai pembuka beranda: hanya saat situs pertama kali dibuka di "/", bisa dilewati dengan ketuk atau tombol apa pun.
// Geraknya murni CSS (lihat globals.css), jadi tidak pernah tersangkut kalau JavaScript lambat.
export function Pembuka() {
  const path = usePathname();
  const [tampil, setTampil] = useState(path === "/");
  // pindah halaman: buang tirainya, supaya tidak terulang saat kembali ke beranda
  if (tampil && path !== "/") setTampil(false);
  useEffect(() => {
    window.addEventListener("keydown", lewati, { once: true });
    return () => window.removeEventListener("keydown", lewati);
  }, []);
  if (!tampil) return null;

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: sekali }} />
      <div aria-hidden="true" onPointerDown={lewati} className="pembuka fixed inset-0 z-50">
        <div className="tirai bg-kuning [--telat:1s]" />
        <div className="tirai flex flex-col items-center justify-center bg-tinta px-5 text-center text-white [--telat:0.85s]">
          <div className="relative">
            <Bintang className="letus static! size-24! text-kuning [--telat:0s] md:size-32!" />
            <Bintang className="letus -top-2 -right-10 text-merah [--telat:0.15s]" />
            <Bintang className="letus bottom-0 -left-10 text-hijau [--telat:0.2s]" />
            <Bulat className="letus -top-4 -left-6 bg-white [--telat:0.25s]" />
          </div>
          <p className="timbul mt-6 font-judul text-4xl leading-[1.1] uppercase [--telat:0.15s] md:text-7xl">{profil.nama}</p>
          <p className="timbul mt-2 text-sm font-bold tracking-[0.3em] text-kuning uppercase [--telat:0.25s]">Personal Portfolio</p>
        </div>
      </div>
    </>
  );
}
