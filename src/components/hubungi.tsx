"use client";

import { useState } from "react";

// Tombol "Hubungi saya": memunculkan alamat email di tempat, lalu pengunjung
// memilih Gmail (web), aplikasi email, atau menyalin alamatnya.
export function Hubungi({ email, tombol }: { email: string; tombol: string }) {
  const [buka, setBuka] = useState(false);
  const [tersalin, setTersalin] = useState(false);
  const [nama, domain] = email.split("@");
  const pilihan = "inline-flex min-h-11 items-center rounded-full border-2 border-tinta px-5 font-bold";

  return (
    <>
      <button
        type="button"
        aria-expanded={buka}
        aria-controls="kotak-email"
        onClick={() => setBuka(!buka)}
        className={`${tombol} border-2 transition-[scale,color,background-color,border-color] focus-visible:outline-white ${
          buka ? "border-white bg-transparent text-white" : "border-transparent bg-kuning text-tinta"
        }`}
      >
        Hubungi saya
      </button>
      {/* Tinggi 0fr → 1fr membuat kotak membuka mulus; `invisible` mengeluarkannya dari urutan Tab saat tertutup. */}
      <div
        id="kotak-email"
        className={`order-last grid basis-full transition-[grid-template-rows,opacity,visibility] duration-500 ease-out motion-reduce:transition-none ${
          buka ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className={`transition-[translate,scale] duration-500 ease-out motion-reduce:transition-none ${buka ? "translate-y-0 scale-100" : "-translate-y-3 scale-95"}`}>
            <div className="mx-auto max-w-md rounded-2xl bg-white p-4 text-tinta">
              <p className="text-lg font-bold select-all [overflow-wrap:anywhere]">
                {nama}
                <wbr />@{domain}
              </p>
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`} target="_blank" rel="noopener noreferrer" className={`${pilihan} bg-tinta text-white`}>
                  Buka Gmail
                </a>
                <a href={`mailto:${email}`} className={pilihan}>
                  Aplikasi Mail
                </a>
                <button type="button" onClick={() => navigator.clipboard.writeText(email).then(() => setTersalin(true))} className={pilihan}>
                  {tersalin ? "Tersalin" : "Salin"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
