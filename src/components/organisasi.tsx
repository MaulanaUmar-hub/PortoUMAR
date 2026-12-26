import Link from "next/link";
import { Foto } from "@/components/foto";
import { organisasi } from "@/content/organisasi";

export function Organisasi() {
  return (
    <ul className="mt-8 grid grid-cols-2 items-start gap-x-4 gap-y-6 sm:grid-cols-3 sm:gap-y-8 lg:grid-cols-5">
      {organisasi.map((o, i) => (
        <li key={o.nama} className="muncul max-sm:last:odd:col-span-2 max-sm:last:odd:w-[calc(50%-0.5rem)] max-sm:last:odd:justify-self-center" style={{ "--urut": i } as React.CSSProperties}>
          <Link href={o.href} className="group block">
            <span className="flex h-24 items-center sm:h-28 justify-center rounded-lg bg-white px-4">
              {o.logo ? (
                <Foto berkas={o.logo} alt="" utuh className="h-16 w-full" />
              ) : (
                <span aria-hidden="true" className="font-judul text-3xl">
                  HIMASI
                </span>
              )}
            </span>
            <span className="mt-3 block text-balance text-center text-sm font-bold underline-offset-4 group-hover:underline">{o.nama}</span>
            {o.induk && <span className="block text-center text-xs">di bawah {o.induk}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}
