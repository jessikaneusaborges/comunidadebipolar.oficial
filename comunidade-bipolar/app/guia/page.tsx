import type { Metadata } from "next";
import Link from "next/link";
import HelpStrip from "@/components/guide/HelpStrip";
import { ArrowRight, ThemeIcon } from "@/components/Icons";
import { chapters, childrenOf, diaryChapter, disclaimer, references } from "@/lib/guide";

export const metadata: Metadata = {
  title: "Entenda o transtorno bipolar — Guia educativo",
  description:
    "Guia educativo baseado em evidências sobre transtorno bipolar: tipos, mania, hipomania, depressão, características mistas, diagnóstico, tratamento, sinais de alerta e diário de humor.",
  alternates: { canonical: "/guia/" },
};

const areas = [
  { href: "/biblioteca/", t: "Biblioteca de livros", d: "Recomendações, autores e links oficiais." },
  { href: "/guia/o-que-e/", t: "Guia sobre bipolaridade", d: "Tipos, episódios, diagnóstico e tratamento." },
  { href: "/guia/diario-de-humor/", t: "Autoconhecimento", d: "Diário de humor, sono e rotina." },
  { href: "/guia/vivendo-com-bipolaridade/", t: "Vida e relacionamentos", d: "Família, trabalho, convivência e apoio." },
];

export default function GuiaIndex() {
  return (
    <>
      <section className="border-b border-line/70 bg-sand-200">
        <div className="mx-auto max-w-[1280px] px-6 py-14 sm:px-8 sm:py-20 lg:px-12">
          <p className="label">Guia educativo</p>
          <h1 className="mt-4 max-w-3xl font-display text-[44px] font-medium leading-[1.02] text-ink sm:text-[64px]">Entenda o transtorno bipolar</h1>
          <span className="rule mt-6" />
          <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-ink-soft">
            Informação, conhecimento e acolhimento para compreender melhor o transtorno bipolar e os desafios de viver com ele.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/guia/o-que-e/" className="btn-wine">Começar pelo capítulo 1</Link>
            <Link href="/guia/sinais-de-alerta/" className="btn-line">Sinais de alerta</Link>
          </div>
        </div>
      </section>

      <div className="border-b border-line/70 bg-sand-100">
        <p className="mx-auto max-w-[1280px] px-6 py-5 text-[13.5px] leading-relaxed text-ink-soft sm:px-8 lg:px-12">
          <span className="text-ink">Aviso: </span>
          {disclaimer} Este guia não diagnostica ninguém: ele ajuda a reconhecer sinais, entender o que está acontecendo e saber quando
          procurar um(a) psiquiatra.
        </p>
      </div>

      <section className="bg-sand-50" aria-labelledby="capitulos">
        <div className="mx-auto max-w-[1280px] px-6 py-16 sm:px-8 lg:px-12 lg:py-20">
          <p className="label">Sumário</p>
          <h2 id="capitulos" className="mt-3 font-display text-[36px] font-medium text-ink sm:text-[44px]">Nove capítulos, no seu ritmo</h2>
          <span className="rule mt-5" />
          <ol className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {[...chapters, { ...diaryChapter, icon: "relatos" as const }].map((c) => {
              const kids = "slug" in c ? childrenOf(c.slug) : [];
              return (
                <li key={c.slug}>
                  <Link href={`/guia/${c.slug}/`} className="group flex h-full flex-col bg-sand-50 p-7 transition-colors hover:bg-sand-100">
                    <div className="flex items-center justify-between">
                      <span className="label">Capítulo {c.chapter}</span>
                      <ThemeIcon id={c.icon} className="h-7 w-7 text-wine" />
                    </div>
                    <span className="mt-5 font-display text-[26px] leading-tight text-ink">{c.menuTitle}</span>
                    <span className="mt-3 text-[14px] leading-relaxed text-ink-soft">{c.lead}</span>
                    {kids.length > 0 && (
                      <span className="mt-4 text-[12.5px] italic text-ink-mute">{kids.map((k) => k.menuTitle).join(" · ")}</span>
                    )}
                    <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[11px] uppercase tracking-[0.18em] text-wine-dark">
                      Ler capítulo <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="bg-sand-200" aria-labelledby="areas">
        <div className="mx-auto max-w-[1280px] px-6 py-16 sm:px-8 lg:px-12">
          <h2 id="areas" className="text-center font-display text-[34px] font-medium text-ink sm:text-[40px]">Conhecimento e acolhimento, juntos</h2>
          <span className="rule mx-auto mt-5" />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {areas.map((a) => (
              <li key={a.t}>
                <Link href={a.href} className="block h-full border-t border-ink/25 pt-5 hover:border-wine">
                  <span className="font-display text-[23px] text-ink">{a.t}</span>
                  <span className="mt-2 block text-[14px] leading-relaxed text-ink-soft">{a.d}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-sand-50" aria-labelledby="fontes">
        <div className="mx-auto max-w-[900px] px-6 py-16 sm:px-8">
          <p className="label">Base científica</p>
          <h2 id="fontes" className="mt-3 font-display text-[32px] font-medium text-ink">De onde vem este conteúdo</h2>
          <span className="rule mt-5" />
          <p className="mt-5 text-[15.5px] leading-relaxed text-ink-soft">
            O guia foi escrito a partir de diretrizes oficiais e publicações científicas. Cada capítulo lista, ao final, as fontes usadas.
          </p>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {Object.values(references).map((r) => (
              <li key={r.url} className="py-4">
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-[14.5px] text-ink underline decoration-line underline-offset-4 hover:decoration-wine">
                  {r.label}
                </a>
                <span className="mt-1 block text-[13px] text-ink-mute">{r.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <HelpStrip />
    </>
  );
}
