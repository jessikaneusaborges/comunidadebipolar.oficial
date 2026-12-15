import type { Metadata } from "next";
import TextPage from "@/components/TextPage";
import { affiliateNotice } from "@/lib/site";

export const metadata: Metadata = { title: "Aviso de afiliados", alternates: { canonical: "/aviso-de-afiliados/" } };

export default function Afiliados() {
  return (
    <TextPage eyebrow="Transparência" title="Aviso de afiliados">
      <p className="!text-[17px] !text-ink">{affiliateNotice}</p>
      <h2>Como funciona</h2>
      <p>
        Os botões “Conhecer o livro” levam à página do produto na Amazon por meio de um link de afiliado. Se você comprar a partir
        desse link, a Amazon pode pagar uma pequena comissão a este projeto. O preço para você é exatamente o mesmo.
      </p>
      <h2>Nosso compromisso</h2>
      <ul>
        <li>As indicações são escolhidas pelo conteúdo, não pela comissão.</li>
        <li>Não publicamos preços, notas ou avaliações inventadas.</li>
        <li>Os links são sempre identificados como externos e abrem em uma nova aba.</li>
      </ul>
      <p className="text-[13px]">Como Associado da Amazon, este site recebe por compras qualificadas.</p>
    </TextPage>
  );
}
