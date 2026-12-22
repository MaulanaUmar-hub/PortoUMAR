import { Foto } from "@/components/foto";
import { Titik } from "@/components/hiasan";
import { profil } from "@/content/beranda";

export function Penutup() {
  return (
    <footer className="relative mx-auto max-w-6xl px-5 py-16 md:px-10">
      <Titik className="top-8 right-2 md:right-4" />
      <div className="relative overflow-hidden rounded-2xl bg-tinta">
        <Foto berkas="penutup.webp" alt="" className="absolute inset-0 opacity-45" />
        <p className="relative px-4 py-16 text-center font-judul text-[clamp(3rem,11vw,8rem)] leading-none text-kuning uppercase">
          Let’s
          <br />
          collaborate!
        </p>
      </div>
      <p className="mt-4 font-bold">
        <a href={profil.github} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
          GitHub MaulanaUmar-hub
        </a>
      </p>
    </footer>
  );
}
