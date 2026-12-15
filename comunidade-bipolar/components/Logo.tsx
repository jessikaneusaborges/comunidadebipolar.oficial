import Link from "next/link";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="inline-flex flex-col items-start leading-none" aria-label="Comunidade Bipolar, página inicial">
      <span className={`whitespace-nowrap font-display text-[21px] font-semibold tracking-[0.12em] sm:text-[24px] ${light ? "text-sand" : "text-ink"}`}>
        COMUNIDADE <span className={light ? "text-wine-light" : "text-wine"}>BIPOLAR</span>
      </span>
      <span className={`mt-1 text-[9px] uppercase tracking-wide2 sm:text-[9.5px] ${light ? "text-sand/70" : "text-ink-soft"}`}>
        Informação · Acolhimento · Apoio
      </span>
    </Link>
  );
}
