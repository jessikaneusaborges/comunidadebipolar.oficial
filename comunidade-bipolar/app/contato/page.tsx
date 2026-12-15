import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import { MailIcon, TikTokIcon } from "@/components/Icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contato",
  description: "Fale com a Comunidade Bipolar: sugestões de livros, parcerias e dúvidas sobre o projeto.",
  alternates: { canonical: "/contato/" },
};

export default function Contato() {
  return (
    <div className="pb-20">
      <PageIntro
        eyebrow="Contato"
        title="Vamos conversar"
        text="Dúvidas, sugestões, parcerias, histórias ou cadastro de profissionais: escreva para a gente pelo e-mail comunidadebipolar.oficial@gmail.com."
      />
      <div className="mx-auto mt-12 grid max-w-[860px] gap-6 px-6 md:grid-cols-2">
        <a href={`mailto:${site.email}?subject=Contato%20pelo%20site%20Comunidade%20Bipolar`} className="group border border-line bg-sand-50 p-8 transition-colors hover:border-wine">
          <span className="flex h-12 w-12 items-center justify-center bg-sand-200 text-wine">
            <MailIcon className="h-6 w-6" />
          </span>
          <h2 className="mt-5 font-display text-[28px] text-ink">E-mail</h2>
          <p className="mt-1 break-all text-[14px] text-ink-soft group-hover:text-ink">{site.email}</p>
          <p className="mt-3 text-[12.5px] text-ink-mute">Respondemos em até alguns dias úteis.</p>
        </a>
        <a href={site.tiktokUrl} target="_blank" rel="noopener noreferrer" className="group border border-line bg-sand-50 p-8 transition-colors hover:border-wine">
          <span className="flex h-12 w-12 items-center justify-center bg-sand-200 text-wine">
            <TikTokIcon className="h-6 w-6" />
          </span>
          <h2 className="mt-5 font-display text-[28px] text-ink">TikTok</h2>
          <p className="mt-1 text-[14px] text-ink-soft group-hover:text-ink">{site.tiktokHandle}</p>
          <p className="mt-3 text-[12.5px] text-ink-mute">Indicações, trechos e resenhas.</p>
        </a>
      </div>
      <p className="mx-6 mt-8 max-w-[860px] border border-line bg-sand-100 px-5 py-4 md:mx-auto text-center text-[13px] leading-relaxed text-ink-soft">
        Este canal não oferece atendimento de saúde. Em caso de sofrimento, ligue para o <strong>CVV — 188</strong> (24 h, gratuito) ou,
        em emergência, para o <strong>SAMU — 192</strong>.
      </p>
    </div>
  );
}
