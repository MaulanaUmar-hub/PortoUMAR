import Link from "next/link";
import { Foto } from "@/components/foto";
import { organisasi } from "@/content/organisasi";

export function Organisasi() {
  return (
    <ul className="mt-8 flex flex-wrap items-end gap-x-10 gap-y-8">
      {organisasi.map((o) => (
        <li key={o.nama} className="w-36">
          <Link href={o.href} className="group block">
            {o.logo ? (
              <span className="block h-24 rounded-lg bg-white p-2">
                <Foto berkas={o.logo} alt="" utuh className="h-full" />
              </span>
            ) : (
              <span aria-hidden="true" className="flex h-24 items-center justify-center rounded-lg bg-white font-judul text-3xl">
                HIMASI
              </span>
            )}
            <span className="mt-2 block text-center text-sm font-bold underline-offset-4 group-hover:underline">{o.nama}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
