// Logotipo provisório em SVG. Para usar o logo oficial: coloque o arquivo em public/brand/logo.svg
// (ou .png) e defina OFFICIAL_LOGO abaixo, ex.: "/brand/logo.svg".
const OFFICIAL_LOGO: string | null = null;

export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="23" fill="#1b6b43" stroke="#f2b84b" strokeWidth="2" />
      <path d="M24 40C11 37 8 22 14 11c12 1 22 8 19 21-1 4-5 8-9 8z" fill="#f2b84b" />
      <path d="M24 40c-1-9-3-16-8-24" fill="none" stroke="#0b3b27" strokeWidth="2" strokeLinecap="round" />
      <path d="M22 30c4-1 8-4 10-8" fill="none" stroke="#0b3b27" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="33" cy="12" r="3.2" fill="#fff" />
    </svg>
  );
}

export default function Logo({ className = "" }: { className?: string }) {
  if (OFFICIAL_LOGO) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={OFFICIAL_LOGO} alt="Guardiões da Amazônia" className={`h-10 w-auto ${className}`} />;
  }
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark />
      <span className="flex flex-col leading-none" aria-label="Guardiões da Amazônia">
        <span className="font-display text-xl font-extrabold tracking-tight text-white">Guardiões</span>
        <span className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-sun">da Amazônia</span>
      </span>
    </span>
  );
}
