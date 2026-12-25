import Link from "next/link";
import { Foto } from "@/components/foto";
import { Bintang, Titik } from "@/components/hiasan";
import { Hubungi } from "@/components/hubungi";
import { Ledakan } from "@/components/ledakan";
import { profil } from "@/content/beranda";

// Posisi akhir bintang, dalam persen lebar (x) dan tinggi (y) kotak.
// `tengah`: disembunyikan di HP karena menimpa tulisan.
const percikan = [
  { x: 7, y: 16, ukuran: "h-8 w-8", warna: "text-kuning" },
  { x: 17, y: 52, ukuran: "h-5 w-5", warna: "text-white", tengah: true },
  { x: 9, y: 80, ukuran: "h-7 w-7", warna: "text-merah", tengah: true },
  { x: 25, y: 14, ukuran: "h-5 w-5", warna: "text-hijau" },
  { x: 22, y: 88, ukuran: "h-4 w-4", warna: "text-kuning" },
  { x: 67, y: 9, ukuran: "h-5 w-5", warna: "text-white" },
  { x: 79, y: 27, ukuran: "h-9 w-9", warna: "text-merah", tengah: true },
  { x: 92, y: 12, ukuran: "h-6 w-6", warna: "text-kuning" },
  { x: 86, y: 57, ukuran: "h-5 w-5", warna: "text-hijau", tengah: true },
  { x: 91, y: 82, ukuran: "h-8 w-8", warna: "text-kuning" },
  { x: 79, y: 90, ukuran: "h-4 w-4", warna: "text-white" },
];

const tombol =
  "inline-flex min-h-12 items-center rounded-full px-7 font-bold transition-[scale] duration-300 hover:scale-105 focus-visible:outline-white motion-reduce:transition-none";

export function Penutup() {
  return (
    <footer className="relative mx-auto max-w-6xl px-5 py-16 md:px-10">
      <Titik className="top-8 right-2 md:right-4" />
      <Ledakan className="relative overflow-hidden rounded-2xl bg-tinta">
        <Foto berkas="penutup.webp" alt="" className="foto-penutup absolute inset-0 opacity-45" />

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 [container-type:size]">
          {/* cipratan: dua cincin melebar dari tengah */}
          <span className="cincin border-kuning" />
          <span className="cincin border-white [animation-delay:150ms]" />
          {percikan.map((p, i) => (
            <span
              key={i}
              className="percik absolute"
              style={{ "--x": `${p.x}cqw`, "--y": `${p.y}cqh`, "--urut": i } as React.CSSProperties}
            >
              <Bintang className={`-translate-x-1/2 -translate-y-1/2 ${p.ukuran} ${p.warna} ${p.tengah ? "max-md:hidden" : ""}`} />
            </span>
          ))}
        </div>

        <div className="relative px-4 py-16 text-center">
          <p className="judul-penutup font-judul text-[clamp(3rem,11vw,8rem)] leading-none text-kuning uppercase">
            Let’s
            <br />
            collaborate!
          </p>
          <p className="mx-auto mt-5 max-w-[42ch] text-white">Punya ide kegiatan atau proyek? Ayo kerjakan bareng.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-4 transition-[margin] duration-500 ease-out has-[[aria-expanded=false]]:-mb-4 motion-reduce:transition-none">
            <Hubungi email={profil.email} tombol={tombol} />
            <Link href="/karya" className={`${tombol} border-2 border-white text-white`}>
              Lihat karya saya
            </Link>
          </div>
        </div>
      </Ledakan>
    </footer>
  );
}
