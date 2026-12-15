import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import { BookIcon, HeartIcon, LeafIcon } from "@/components/Icons";
import LineAvatar from "@/components/LineAvatar";
import { affiliateNotice, healthNotice, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sobre a comunidade",
  description: "Por que a Comunidade Bipolar existe: informação confiável, ferramentas gratuitas e acolhimento para quem vive com transtorno bipolar.",
  alternates: { canonical: "/sobre/" },
};

const pillars = [
  { icon: BookIcon, title: "Informação", text: "Conteúdo baseado em diretrizes oficiais e publicações científicas, com fontes em cada capítulo." },
  { icon: HeartIcon, title: "Acolhimento", text: "Linguagem respeitosa, sem estigma e sem sensacionalismo. Bipolaridade não é adjetivo." },
  { icon: LeafIcon, title: "Privacidade", text: "Ferramentas anônimas, sem cadastro. Seus registros ficam no seu aparelho." },
];

export default function Sobre() {
  return (
    <>
      <PageIntro
        eyebrow="Sobre a comunidade"
        title="Ninguém deveria atravessar isso sozinho"
        text="A Comunidade Bipolar nasceu para reunir, em um só lugar, informação confiável, ferramentas e pessoas que ajudam a viver melhor com o transtorno bipolar."
      />
      <div className="prose-el mx-auto max-w-[720px] px-6 pt-8">
        <p>
          Quem recebe um diagnóstico de transtorno bipolar — ou vê alguém querido recebê-lo — costuma ter muitas perguntas ao mesmo tempo. Nas
          redes sociais, as respostas aparecem rápidas e fragmentadas. Aqui, queremos oferecer tempo, contexto e cuidado.
        </p>
        <h2>O que a comunidade oferece</h2>
        <ul>
          <li>Um guia educativo em nove capítulos, baseado em evidências científicas.</li>
          <li>Um medidor de humor anônimo, com gráficos e relatório para levar ao médico.</li>
          <li>Orientação para encontrar profissionais e serviços de saúde, com registro verificado.</li>
          <li>Espaço para compartilhar histórias, lidas com cuidado antes de qualquer publicação.</li>
          <li>Indicações de livros para quem quer se aprofundar.</li>
        </ul>
        <h2>Um lembrete importante</h2>
        <p>
          {healthNotice} Se estiver em sofrimento, procure ajuda: o <strong>CVV</strong> atende gratuitamente pelo <strong>188</strong>, 24 horas
          por dia, e o <strong>SAMU</strong> pelo <strong>192</strong>.
        </p>
        <h2>Transparência</h2>
        <p>
          A comunidade é gratuita. Na aba Livros, alguns links são de afiliado: {affiliateNotice.charAt(0).toLowerCase() + affiliateNotice.slice(1)}{" "}
          Saiba mais no <Link href="/aviso-de-afiliados/">aviso de afiliados</Link>.
        </p>
      </div>


      <section className="mt-16 bg-[#2E2A47] text-white" aria-labelledby="criadora">
        <div className="mx-auto grid max-w-[1100px] items-center gap-8 px-6 py-16 sm:grid-cols-[210px_1fr] sm:gap-12 sm:px-8">
          <div className="mx-auto flex h-44 w-44 items-end justify-center overflow-hidden rounded-full bg-sand-50 sm:h-52 sm:w-52">
            <LineAvatar variant="a" className="h-[88%] w-[88%] text-[#2E2A47]" />
          </div>
          <figure>
            <p id="criadora" className="text-[11px] uppercase tracking-label text-white/60">Quem criou a comunidade</p>
            <svg viewBox="0 0 64 48" className="mt-4 h-11 w-14 text-[#E0A15E]" aria-hidden>
              <path d="M26 6C14 8 6 18 6 30c0 7 5 12 11 12s10-4 10-10-4-10-10-10c-1 0-2 0-3 .3C15 16 20 11 27 9z M58 6C46 8 38 18 38 30c0 7 5 12 11 12s10-4 10-10-4-10-10-10c-1 0-2 0-3 .3C47 16 52 11 59 9z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
            </svg>
            <blockquote className="mt-3 text-[19px] font-medium leading-relaxed sm:text-[22px]">
              Criei a Comunidade Bipolar para que ninguém precise procurar respostas sozinho. Aqui, quero que cada pessoa encontre informação
              confiável, ferramentas simples e um lugar seguro para se sentir acolhida. Este espaço é feito com cuidado — e é de todos nós.
            </blockquote>
            <figcaption className="mt-4 text-[15px] text-white/80">Anônima, moradora do Brasil</figcaption>
          </figure>
        </div>
      </section>

      <ul className="mx-auto mt-14 grid max-w-[1040px] gap-4 px-6 md:grid-cols-3">
        {pillars.map(({ icon: Icon, title, text }) => (
          <li key={title} className="rounded-[16px] bg-sand-100 p-8 text-center">
            <Icon className="mx-auto h-9 w-9 text-wine" />
            <h3 className="mt-4 font-display text-[26px] font-medium text-ink">{title}</h3>
            <p className="mt-2 text-[13.5px] leading-relaxed text-ink-soft">{text}</p>
          </li>
        ))}
      </ul>

      <div className="mt-14 flex flex-col items-center gap-4 pb-20 text-center">
        <Link href="/medidor-de-humor/" className="btn-wine">Registrar meu humor</Link>
        <a href={site.tiktokUrl} target="_blank" rel="noopener noreferrer" className="text-[13px] text-wine underline underline-offset-4">
          Acompanhar no TikTok {site.tiktokHandle}
        </a>
      </div>
    </>
  );
}
