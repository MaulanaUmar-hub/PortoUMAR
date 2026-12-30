import { Daftar } from "@/components/daftar";
import { Foto } from "@/components/foto";
import { Hero } from "@/components/hero";
import { Organisasi } from "@/components/organisasi";
import { semuaUnggahan } from "@/content/unggahan";

const bagian = "relative mx-auto max-w-6xl px-5 py-12 md:px-10";

export default function Beranda() {
  return (
    <>
        <Hero
          potret={<Foto berkas="potret-himasi-2.webp" alt="Potret Umar berjaket Sistem Informasi" utuh utama posisi="50% 100%" className="aspect-[9/10]" />}
          potretKecil={<Foto berkas="potret-himasi-2.webp" alt="" posisi="50% 20%" className="size-24 rounded-full bg-kuning" />}
        />

        <section className={`${bagian} max-md:pt-4`}>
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
