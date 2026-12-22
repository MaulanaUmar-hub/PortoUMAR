import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";

type Props = {
  berkas: string;
  alt: string;
  className: string;
  posisi?: string;
  utuh?: boolean;
  // isi sisa bingkai dengan salinan foto yang diburamkan (dipakai bersama `utuh`)
  latar?: boolean;
  utama?: boolean;
  // Isi untuk gambar kecil: Next mengirim versi sesuai lebar ini, bukan berkas penuh.
  ukuran?: string;
};

export function Foto({ berkas, alt, className, posisi = "50% 50%", utuh, latar, utama, ukuran }: Props) {
  const ada = existsSync(join(process.cwd(), "public", "foto", berkas));

  return (
    <div className={`overflow-hidden ${className.includes("absolute") ? "" : "relative"} ${className}`}>
      {ada && latar && (
        <Image
          src={`/foto/${berkas}`}
          alt=""
          fill
          unoptimized={!ukuran}
          sizes={ukuran}
          loading={utama ? "eager" : "lazy"}
          className="scale-110 object-cover opacity-60 blur-xl"
        />
      )}
      {ada ? (
        // Berkas sudah diperkecil sendiri; kuota optimasi gambar Vercel hanya dipakai untuk gambar kecil.
        <Image
          src={`/foto/${berkas}`}
          alt={alt}
          fill
          unoptimized={!ukuran}
          sizes={ukuran}
          loading={utama ? "eager" : "lazy"}
          className={utuh ? "object-contain" : "object-cover"}
          style={{ objectPosition: posisi }}
        />
      ) : (
        <div className="flex h-full items-center justify-center bg-tinta p-3 text-center text-sm text-white">
          {alt}
        </div>
      )}
    </div>
  );
}
