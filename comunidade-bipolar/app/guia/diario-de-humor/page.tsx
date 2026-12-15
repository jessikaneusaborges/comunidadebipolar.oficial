import type { Metadata } from "next";
import Link from "next/link";
import GuideShell from "@/components/guide/GuideShell";
import { diaryChapter } from "@/lib/guide";

export const metadata: Metadata = {
  title: "Diário de humor — acompanhe seu humor",
  description: "Por que registrar humor, sono e energia ajuda no tratamento do transtorno bipolar, e como usar o medidor de humor anônimo.",
  alternates: { canonical: "/guia/diario-de-humor/" },
};

export default function Diario() {
  return (
    <GuideShell
      slug={diaryChapter.slug}
      chapter={diaryChapter.chapter}
      title={diaryChapter.title}
      lead={diaryChapter.lead}
      icon="relatos"
      refs={diaryChapter.refs}
      books={diaryChapter.books}
    >
      <div className="space-y-5 text-[16px] leading-[1.85] text-ink-soft">
        <p>
          Manter um diário de humor — também chamado de gráfico de vida — é uma das recomendações de autocuidado para quem vive com transtorno
          bipolar. Ele ajuda você e o profissional que acompanha você a enxergar padrões: como o sono se relaciona com a energia, quando surgem
          mudanças e o que acontecia em cada período.
        </p>
        <p>
          Na Comunidade Bipolar, o diário fica no <span className="text-ink">Medidor de humor</span>: você registra em menos de um minuto, vê
          seus gráficos de humor, sono e energia e, se quiser, leva um relatório para a consulta.{" "}
          <span className="text-ink">É anônimo, não gera diagnósticos nem previsões e não substitui a avaliação profissional.</span>
        </p>
      </div>
      <div className="mt-8 rounded-[16px] bg-sand-200 p-6 sm:p-8">
        <h2 className="font-display text-[30px] font-medium text-ink">Comece agora</h2>
        <ul className="mt-4 space-y-2 text-[15px] text-ink-soft">
          <li>1. Registre como você está</li>
          <li>2. Veja seus gráficos</li>
          <li>3. Leve ao médico, se quiser</li>
        </ul>
        <Link href="/medidor-de-humor/" className="btn-wine mt-6">Abrir o medidor de humor →</Link>
      </div>
    </GuideShell>
  );
}
