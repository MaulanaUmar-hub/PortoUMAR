// Hiasan dari PDF portofolio: titik-titik, bintang empat sudut, dan bulatan.
const dasar = "pointer-events-none absolute";

export function Titik({ className }: { className: string }) {
  return <span aria-hidden="true" className={`titik ${dasar} h-24 w-24 ${className}`} />;
}

export function Bintang({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`${dasar} h-7 w-7 fill-current ${className}`}>
      <path d="M12 0c1 7.5 4.5 11 12 12-7.5 1-11 4.5-12 12-1-7.5-4.5-11-12-12C7.5 11 11 7.5 12 0Z" />
    </svg>
  );
}

export function Bulat({ className }: { className: string }) {
  return <span aria-hidden="true" className={`${dasar} h-4 w-4 rounded-full ${className}`} />;
}
