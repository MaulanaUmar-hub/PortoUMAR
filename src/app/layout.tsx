import type { Metadata } from "next";
import { Anton } from "next/font/google";
import localFont from "next/font/local";
import Link from "next/link";
import { Menu, type ButirMenu } from "@/components/menu";
import { Pembuka } from "@/components/pembuka";
import { Penutup } from "@/components/penutup";
import { hallo, profil } from "@/content/beranda";
import { kategori } from "@/content/kategori";
import "./globals.css";

const anton = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400" });

const isi = localFont({
  variable: "--font-isi",
  src: [
    { path: "../fonts/open-sauce-one-latin-400-normal.woff2", weight: "400" },
    { path: "../fonts/open-sauce-one-latin-700-normal.woff2", weight: "700" },
  ],
});

export const metadata: Metadata = {
  title: { default: `Portofolio ${profil.nama}`, template: `%s | ${profil.nama}` },
  description: hallo.sub,
};

const menu: ButirMenu[] = [
  { href: "/", nama: "Beranda" },
  ...kategori.map((k) => ({
    href: `/${k.slug}`,
    nama: k.nama,
    anak: k.grup.length ? k.grup.map((g) => ({ href: `/${k.slug}/${g.slug}`, nama: g.nama })) : undefined,
  })),
  { href: "/pencapaian", nama: "Pencapaian" },
  { href: "/tentang", nama: "Tentang & Kontak" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // ekstensi browser (mis. QuillBot) menambah atribut ke <html> sebelum React aktif
    <html lang="id" className={`${anton.variable} ${isi.variable}`} suppressHydrationWarning>
      <body>
        <Pembuka />
        <div className="overflow-x-clip">
          <header className="naik relative z-20 mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 px-5 py-3 md:px-10">
            <Link href="/" className="flex min-h-11 items-center text-sm font-bold uppercase">
              {profil.kop}
            </Link>
            <Menu butir={menu} />
          </header>
          <main>{children}</main>
          <Penutup />
        </div>
      </body>
    </html>
  );
}
