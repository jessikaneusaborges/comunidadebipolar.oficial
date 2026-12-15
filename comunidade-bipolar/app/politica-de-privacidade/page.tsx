import type { Metadata } from "next";
import TextPage from "@/components/TextPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Política de privacidade", alternates: { canonical: "/politica-de-privacidade/" } };

export default function Privacidade() {
  return (
    <TextPage eyebrow="Transparência" title="Política de privacidade" intro="Como tratamos os dados de quem visita a Comunidade Bipolar, em linha com a LGPD (Lei nº 13.709/2018).">
      <h2>Quais dados coletamos</h2>
      <p>
        O site não possui cadastro, login ou formulários que armazenem dados pessoais. Podemos coletar dados de navegação de forma
        agregada por meio do Google Analytics 4, como páginas visitadas, tipo de dispositivo, cidade aproximada, origem da visita
        (por exemplo, TikTok) e cliques nos botões que levam à Amazon.
      </p>
      <h2>Para que usamos</h2>
      <ul>
        <li>Entender quais conteúdos são mais úteis e melhorar o site.</li>
        <li>Medir o desempenho das indicações divulgadas nas redes sociais.</li>
      </ul>
      <h2>Cookies e serviços de terceiros</h2>
      <p>
        O Google Analytics utiliza cookies para gerar estatísticas. Ao clicar em um link para a Amazon, você passa a estar sujeito
        à política de privacidade da Amazon, que pode usar cookies para identificar a indicação feita por este site. Você pode
        bloquear ou apagar cookies nas configurações do seu navegador.
      </p>
      <h2>Seus direitos</h2>
      <p>
        Você pode solicitar informações, correção ou exclusão de dados relacionados a você escrevendo para <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
      <p className="text-[13px]">Última atualização: dezembro de 2026.</p>
    </TextPage>
  );
}
