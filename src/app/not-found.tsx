import Link from "next/link";

export default function TidakDitemukan() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-24 md:px-10">
      <h1 className="font-judul text-5xl uppercase">Halaman tidak ditemukan</h1>
      <p className="mt-4">Alamatnya mungkin salah ketik atau sudah pindah.</p>
      <Link href="/" className="mt-6 inline-flex min-h-11 items-center underline underline-offset-4">
        Kembali ke beranda
      </Link>
    </div>
  );
}
