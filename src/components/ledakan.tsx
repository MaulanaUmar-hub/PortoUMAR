"use client";

import { useEffect, useRef } from "react";

// Menyalakan kejutan tiap kali bagian ini masuk layar, lalu siap diulang setelah keluar.
export function Ledakan({ children, className }: { children: React.ReactNode; className: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const pengamat = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio >= 0.5) el.dataset.ledak = "";
        else if (!e.isIntersecting) delete el.dataset.ledak;
      },
      { threshold: [0, 0.5] },
    );
    pengamat.observe(el);
    return () => pengamat.disconnect();
  }, []);

  return (
    <div ref={ref} className={`ledakan ${className}`}>
      {children}
    </div>
  );
}
