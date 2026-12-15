import type { Metadata } from "next";
import MoodMeter from "@/components/MoodMeter";
import HelpStrip from "@/components/guide/HelpStrip";
import { disclaimer } from "@/lib/guide";

export const metadata: Metadata = {
  title: "Meu humor — medidor anônimo",
  description:
    "Registre seu humor em menos de um minuto, veja seus gráficos de humor, sono e energia e, se quiser, leve um relatório ao seu médico. Anônimo e sem cadastro.",
  alternates: { canonical: "/medidor-de-humor/" },
};

export default function Medidor() {
  return (
    <>
      <section className="no-print border-b border-line/70 bg-sand-200">
        <div className="mx-auto max-w-[1280px] px-6 py-12 sm:px-8 sm:py-14 lg:px-12">
          <p className="label">Meu humor</p>
          <span className="rule mt-3" />
          <h1 className="mt-5 max-w-3xl font-display text-[44px] font-medium leading-[1.02] text-ink sm:text-[60px]">
            Medidor de <em className="italic text-wine">humor</em>
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-ink-soft">
            Três passos simples: registre como você está, acompanhe seus gráficos e, se quiser, leve o relatório para o seu médico.
            Tudo é anônimo.
          </p>
        </div>
      </section>
      <div className="bg-sand-50">
        <div className="mx-auto max-w-[1280px] px-6 py-10 sm:px-8 lg:px-12 lg:py-14">
          <div id="medidor-root" data-mount="medidor">
            <MoodMeter />
          </div>
          <p className="no-print mt-10 rounded-[10px] border border-line bg-sand-100 px-5 py-4 text-[13px] leading-relaxed text-ink-soft">
            <span className="text-ink">Aviso: </span>
            {disclaimer}
          </p>
        </div>
      </div>
      <div className="no-print">
        <HelpStrip compact />
      </div>
    </>
  );
}
