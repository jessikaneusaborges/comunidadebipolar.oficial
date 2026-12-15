import type { Metadata } from "next";
import TextPage from "@/components/TextPage";
import { affiliateNotice, healthNotice, site } from "@/lib/site";

export const metadata: Metadata = { title: "Termos de uso", alternates: { canonical: "/termos-de-uso/" } };

export default function Termos() {
  return (
    <TextPage eyebrow="Transparência" title="Termos de uso" intro="Ao navegar pela Comunidade Bipolar, você concorda com as condições abaixo.">
      <h2>Natureza do conteúdo</h2>
      <p>
        {healthNotice} Nenhuma informação deste site deve ser usada para autodiagnóstico, para iniciar, alterar ou interromper
        tratamentos ou medicamentos.
      </p>
      <h2>Indicações de leitura</h2>
      <p>
        As descrições dos livros são resumos editoriais elaborados por este projeto. Dados como preço, disponibilidade, edição e
        formato são de responsabilidade da Amazon e podem mudar a qualquer momento.
      </p>
      <h2>Links de afiliados</h2>
      <p>{affiliateNotice}</p>
      <h2>Propriedade intelectual</h2>
      <p>
        Capas, títulos e marcas pertencem às respectivas editoras e autores e são exibidos apenas para identificação das obras. Os
        textos originais deste site não podem ser reproduzidos sem autorização.
      </p>
      <h2>Contato</h2>
      <p>
        Dúvidas sobre estes termos: <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
      <p className="text-[13px]">Última atualização: dezembro de 2026.</p>
    </TextPage>
  );
}
