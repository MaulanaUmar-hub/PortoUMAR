import Link from "next/link";
import { Foto } from "@/components/foto";
import { organisasi } from "@/content/organisasi";

export function Organisasi() {
  return (
    <ul className="mt-8 grid grid-cols-2 items-start gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
      {organisasi.map((o, i) => (
        <li key={o.nama} className="muncul" style={{ "--urut": i } as React.CSSProperties}>
          <Link href={o.href} className="group block">
            <span className="flex h-28 items-center justify-center rounded-lg bg-white px-4">
              {o.logo ? (
                <Foto berkas={o.logo} alt="" utuh className="h-16 w-full" />
              ) : (
                <span aria-hidden="true" className="font-judul text-3xl">
                  HIMASI
                </span>
              )}
            </span>
            <span className="mt-3 block text-balance text-center text-sm font-bold underline-offset-4 group-hover:underline">{o.nama}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
