"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export type ButirMenu = { href: string; nama: string; anak?: { href: string; nama: string }[] };

const tautan = "flex min-h-11 items-center underline-offset-4 hover:underline";

function Isi({ butir, path }: { butir: ButirMenu[]; path: string }) {
  const [terbuka, setTerbuka] = useState(false); // menu di HP
  const [sub, setSub] = useState<string | null>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const tekan = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const tombol = nav.current?.querySelector<HTMLButtonElement>('button[aria-expanded="true"]');
      setSub(null);
      setTerbuka(false);
      tombol?.focus();
    };
    const klik = (e: PointerEvent) => {
      if (!nav.current?.contains(e.target as Node)) setSub(null);
    };
    document.addEventListener("keydown", tekan);
    document.addEventListener("pointerdown", klik);
    return () => {
      document.removeEventListener("keydown", tekan);
      document.removeEventListener("pointerdown", klik);
    };
  }, []);

  const tutup = () => {
    setSub(null);
    setTerbuka(false);
  };
  const aktif = (href: string) => (path === href || path.startsWith(`${href}/`) ? "font-bold" : "");

  return (
    <nav ref={nav} aria-label="Utama" className="contents">
      <button
        type="button"
        aria-expanded={terbuka}
        aria-controls="menu-utama"
        onClick={() => setTerbuka(!terbuka)}
        aria-label="Menu"
        className="flex size-11 items-center justify-center rounded-lg border-2 border-tinta bg-white lg:hidden"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 fill-none stroke-current" strokeWidth="2.5" strokeLinecap="round">
          <path d={terbuka ? "M6 6l12 12M18 6L6 18" : "M4 6h16M4 12h16M4 18h16"} />
        </svg>
      </button>
      <ul
        id="menu-utama"
        className={`${terbuka ? "flex" : "hidden"} w-full flex-col lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-6`}
      >
        {butir.map((b) => (
          <li
            key={b.href}
            className="relative"
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setSub((s) => (s === b.href ? null : s));
            }}
          >
            {b.anak ? (
              <>
                <button
                  type="button"
                  aria-expanded={sub === b.href}
                  onClick={() => setSub(sub === b.href ? null : b.href)}
                  className={`flex min-h-11 items-center gap-1.5 ${aktif(b.href)}`}
                >
                  {b.nama}
                  <svg aria-hidden="true" viewBox="0 0 10 6" className="h-1.5 w-2.5 fill-current">
                    <path d="M0 0h10L5 6z" />
                  </svg>
                </button>
                <ul
                  hidden={sub !== b.href}
                  className="border-tinta pl-4 lg:absolute lg:top-full lg:right-0 lg:z-20 lg:min-w-52 lg:rounded-lg lg:border-2 lg:bg-white lg:px-4 lg:py-1"
                >
                  <li>
                    <Link href={b.href} onClick={tutup} className={tautan}>
                      Semua {b.nama.toLowerCase()}
                    </Link>
                  </li>
                  {b.anak.map((a) => (
                    <li key={a.href}>
                      <Link href={a.href} onClick={tutup} className={`${tautan} ${aktif(a.href)}`}>
                        {a.nama}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <Link
                href={b.href}
                onClick={tutup}
                aria-current={path === b.href ? "page" : undefined}
                className={`${tautan} ${b.href === "/" ? (path === "/" ? "font-bold" : "") : aktif(b.href)}`}
              >
                {b.nama}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

// key={path}: menu tertutup lagi setiap pindah halaman
export function Menu({ butir }: { butir: ButirMenu[] }) {
  const path = usePathname();
  return <Isi key={path} butir={butir} path={path} />;
}
