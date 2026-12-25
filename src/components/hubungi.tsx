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
      <button type="button" aria-expanded={buka} aria-controls="kotak-email" onClick={() => setBuka(!buka)} className={`${tombol} bg-kuning text-tinta`}>
        Hubungi saya
      </button>
      <div id="kotak-email" hidden={!buka} className="order-last basis-full">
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
    </>
  );
}
