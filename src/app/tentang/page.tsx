import type { Metadata } from "next";
import { Foto } from "@/components/foto";
import { Bintang, Bulat, Titik } from "@/components/hiasan";
import { Organisasi } from "@/components/organisasi";
import { hallo, journey, penutup, profil, tentang } from "@/content/beranda";
import { keahlian, pendidikan, sertifikasi } from "@/content/cv";

export const metadata: Metadata = { title: "Tentang dan kontak" };

const h2 = "font-judul text-5xl leading-[1.05] uppercase md:text-7xl";
const bagian = "relative mx-auto max-w-6xl px-5 py-12 md:px-10 md:py-20";

export default function Tentang() {
  return (
    <>
        <section id="tentang" className={`${bagian} grid items-center gap-10 md:grid-cols-[5fr_7fr]`}>
          <Bintang className="top-8 right-8 text-merah" />
          <Foto berkas="makan.webp" alt="Umar tersenyum sambil memegang sendok dan garpu" posisi="50% 40%" className="belah-ketupat mx-auto aspect-square w-full max-w-sm" />
          <div>
            <h1 className={h2}>
              {hallo.judul[0]}
              <br />
              {hallo.judul[1]}
            </h1>
            <p className="mt-4 font-judul text-2xl leading-tight uppercase">{hallo.sub}</p>
            {hallo.isi.map((p) => (
              <p key={p} className="mt-4 max-w-[60ch]">{p}</p>
            ))}
          </div>
        </section>

        <section className={`${bagian} grid items-center gap-10 md:grid-cols-2`}>
          <Bulat className="top-6 left-1/2 bg-tinta" />
          <div>
            <h2 className={h2}>{profil.nama}</h2>
            {tentang.map((p) => (
              <p key={p} className="mt-4 max-w-[60ch]">{p}</p>
            ))}
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <Titik className="-right-6 -bottom-6" />
            <Bintang className="-top-4 -right-2 text-hijau" />
            <Foto berkas="malam.webp" alt="Umar di tepi jalan pada malam hari" posisi="50% 60%" className="aspect-square rounded-full" />
          </div>
        </section>

        <section className={`${bagian} grid items-center gap-10 md:grid-cols-[7fr_5fr]`}>
          <div>
            <h2 className={h2}>My journey</h2>
            {journey.map((j) => (
              <div key={j.waktu} className="mt-6">
                <h3 className="rounded-lg bg-tinta px-5 py-4 text-center font-bold text-white uppercase">{j.waktu}</h3>
                <p className="mt-3">{j.isi}</p>
              </div>
            ))}
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <Titik className="-top-6 -right-6" />
            <Bintang className="bottom-0 -right-2 text-merah" />
            <Foto berkas="kartu.webp" alt="Kartu Relawan Remaja bertuliskan Umar" posisi="50% 62%" className="bunga aspect-square" />
          </div>
        </section>

        <section className={`${bagian} grid items-start gap-10 md:grid-cols-[5fr_7fr]`}>
          <div className="mx-auto w-full max-w-xs">
            <Foto berkas="kuliah-jaket.webp" alt="Umar berjaket Sistem Informasi Universitas Jambi" posisi="50% 35%" className="aspect-[3/4] rounded-2xl" />
          </div>
          <div>
            <h2 className={h2}>Pendidikan</h2>
            <p className="mt-4 text-xl font-bold">{pendidikan.program}, {pendidikan.kampus}</p>
            <p>{pendidikan.waktu}. IPK {pendidikan.ipk}.</p>
            <h2 className={`${h2} mt-10`}>Keahlian</h2>
            <dl className="mt-4">
              {keahlian.map((k) => (
                <div key={k.nama} className="border-t-2 border-tinta py-3">
                  <dt className="font-bold">{k.nama}</dt>
                  <dd>{k.isi}</dd>
                </div>
              ))}
            </dl>
            <h2 className={`${h2} mt-10`}>Sertifikasi</h2>
            <ul className="mt-4 list-disc pl-5">
              {sertifikasi.map((s) => (
                <li key={s} className="py-1">{s}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className={bagian}>
          <h2 className={h2}>Organisasi</h2>
          <Organisasi />
        </section>

        <section className={`${bagian} grid gap-10 md:grid-cols-[1fr_5fr]`}>
          <Bintang className="top-6 right-10 text-hijau" />
          <h2 className={`${h2} md:rotate-180 md:justify-self-center md:[writing-mode:vertical-rl]`}>Perjalanan</h2>
          <div>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {[
                ["berdua.webp", "Umar bersama seorang relawan berrompi PKBI"],
                ["minum.webp", "Umar sedang minum di meja makan"],
                ["k6-foto.webp", "Umar saat menjadi pemateri"],
                ["k3-foto.webp", "Relawan dengan spanduk kampanye"],
              ].map(([berkas, alt]) => (
                <Foto key={berkas} berkas={berkas} alt={alt} posisi="50% 40%" className="aspect-[3/4] rounded-xl" />
              ))}
            </div>
            <p className="mt-6 max-w-[65ch]">{penutup.lanjut}</p>
            <blockquote className="mt-4 max-w-[52ch] text-xl font-bold italic">“{penutup.kutipan}”</blockquote>
          </div>
        </section>
        <section id="kontak" className={bagian}>
          <h2 className={h2}>Kontak</h2>
          <p className="mt-4">
            {/* <wbr> membuat alamat panjang terpotong di "@" pada layar sempit */}
            <a href={`mailto:${profil.email}`} className="inline-block min-h-11 max-w-full py-2.5 font-bold underline underline-offset-4 [overflow-wrap:anywhere]">
              {profil.email.split("@")[0]}
              <wbr />@{profil.email.split("@")[1]}
            </a>
          </p>
          <p>
            <a href={profil.github} className="inline-flex min-h-11 items-center font-bold underline underline-offset-4">
              GitHub MaulanaUmar-hub
            </a>
          </p>
          <p>
            <a href={`https://www.instagram.com/${profil.instagram}/`} className="inline-flex min-h-11 items-center font-bold underline underline-offset-4">
              Instagram @{profil.instagram}
            </a>
          </p>
        </section>
    </>
  );
}
