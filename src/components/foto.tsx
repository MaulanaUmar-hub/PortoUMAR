import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";

type Props = {
  berkas: string;
  alt: string;
  className: string;
  posisi?: string;
  utuh?: boolean;
  utama?: boolean;
};

export function Foto({ berkas, alt, className, posisi = "50% 50%", utuh, utama }: Props) {
  const ada = existsSync(join(process.cwd(), "public", "foto", berkas));

  return (
    <div className={`overflow-hidden ${className.includes("absolute") ? "" : "relative"} ${className}`}>
      {ada ? (
        // Berkas sudah diperkecil sendiri, jadi kuota optimasi gambar Vercel tidak terpakai.
        <Image
          src={`/foto/${berkas}`}
          alt={alt}
          fill
          unoptimized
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
