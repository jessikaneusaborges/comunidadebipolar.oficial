import type { Metadata } from "next";
import Link from "next/link";
import ProfessionalDirectory from "@/components/ProfessionalDirectory";
import ProfessionalJoin from "@/components/ProfessionalJoin";
import HelpStrip from "@/components/guide/HelpStrip";
import { CheckIcon, ExternalIcon, ThemeIcon } from "@/components/Icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Profissionais especialistas em transtorno bipolar",
  description:
    "Quem pode cuidar de você: psiquiatras, psicólogos, CAPS e grupos de apoio. Rede de profissionais verificados, como conferir CRM e CRP, e o que a ciência diz sobre cannabis medicinal e práticas integrativas.",
  alternates: { canonical: "/profissionais/" },
};

const roles = [
  { icon: "diagnostico" as const, t: "Psiquiatra", d: "Médico(a) que faz o diagnóstico e define o tratamento com medicamentos, quando indicado. É a referência principal no cuidado do transtorno bipolar." },
  { icon: "entender" as const, t: "Psicólogo(a)", d: "Conduz a psicoterapia — como TCC, psicoeducação e terapia focada na família —, que ajuda a reconhecer sinais, lidar com o estresse e organizar a rotina." },
  { icon: "familia" as const, t: "CAPS e UBS (SUS)", d: "Atendimento gratuito. A UBS é a porta de entrada; o CAPS oferece cuidado com equipe multiprofissional para quem precisa de acompanhamento mais próximo." },
  { icon: "relatos" as const, t: "Grupos de apoio", d: "Espaços de troca entre pessoas que vivem situações parecidas e seus familiares. Complementam — não substituem — o acompanhamento profissional." },
];

const criteria = [
  "Registro ativo no conselho profissional, conferido por nós antes da publicação (CRM e RQE para médicos; CRP para psicólogos).",
  "Atuação baseada em evidências científicas e respeito às diretrizes de tratamento.",
  "Nenhuma promessa de cura, “resultado garantido” ou orientação para abandonar o tratamento.",
  "Publicidade de acordo com as regras do CFM e do CFP.",
  "Sem pagamento por destaque: a ordem da lista não é vendida.",
];

const refs = [
  ["Pinto JV e cols. Cannabidiol as an adjunctive treatment for acute bipolar depression: a pilot study. Can J Psychiatry, 2024.", "https://pmc.ncbi.nlm.nih.gov/articles/PMC10924581/"],
  ["Revisão sistemática sobre cannabis, depressão e transtorno bipolar (PMC, 2024).", "https://pmc.ncbi.nlm.nih.gov/articles/PMC11035759/"],
  ["Revista Pesquisa FAPESP — Cannabis e saúde mental: promessas e lacunas nas evidências (sobre metanálise no The Lancet Psychiatry).", "https://revistapesquisa.fapesp.br/cannabis-medicinal-promessas-e-lacunas-nas-evidencias/"],
  ["Anvisa — RDC nº 1.015/2026 (produtos de Cannabis para uso medicinal).", "https://www.gov.br/anvisa/pt-br/setorregulado/regularizacao/medicamentos/fitoterapicos-dinamizados-e-especificos/informes/especificos/p-r-rdc-1015-2026_20072026.pdf"],
  ["NIMH — Bipolar Disorder (tratamentos e abordagens complementares).", "https://www.nimh.nih.gov/health/publications/bipolar-disorder"],
];

export default function Profissionais() {
  return (
    <>
      <section className="border-b border-line/70 bg-sand-200">
        <div className="mx-auto max-w-[1280px] px-6 py-14 sm:px-8 sm:py-16 lg:px-12">
          <p className="label">Profissionais</p>
          <span className="rule mt-3" />
          <h1 className="mt-5 max-w-3xl font-display text-[44px] font-medium leading-[1.02] text-ink sm:text-[60px]">
            Você não precisa <em className="italic text-wine">caminhar sozinho</em>
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-ink-soft">
            Conheça quem pode cuidar de você, encontre profissionais com registro verificado e entenda, com base na ciência, o que se sabe
            sobre cannabis medicinal e práticas integrativas.
          </p>
        </div>
      </section>

      {/* Quem pode cuidar */}
      <section className="bg-sand-50">
        <div className="mx-auto max-w-[1280px] px-6 py-14 sm:px-8 lg:px-12">
          <h2 className="font-display text-[36px] font-medium text-ink sm:text-[42px]">Quem pode cuidar de você</h2>
          <span className="rule mt-4" />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {roles.map((r) => (
              <li key={r.t} className="rounded-[14px] border border-line bg-white/70 p-6">
                <ThemeIcon id={r.icon} className="h-9 w-9 text-wine" />
                <h3 className="mt-4 font-display text-[24px] font-medium text-ink">{r.t}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">{r.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Rede */}
      <section className="bg-sand-100" aria-labelledby="rede">
        <div className="mx-auto max-w-[1280px] px-6 py-14 sm:px-8 lg:px-12">
          <p className="label">Rede da comunidade</p>
          <h2 id="rede" className="mt-3 font-display text-[36px] font-medium text-ink sm:text-[42px]">
            Profissionais <em className="italic text-wine">especialistas</em> em bipolaridade
          </h2>
          <span className="rule mt-4" />
          <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-ink-soft">
            Psiquiatras, psicólogos, médicos que prescrevem cannabis medicinal e profissionais de práticas integrativas — todos com registro
            conferido antes de aparecer aqui.
          </p>
          <div className="mt-8" id="diretorio-root" data-mount="diretorio">
            <ProfessionalDirectory />
          </div>
        </div>
      </section>

      {/* Verificar */}
      <section className="bg-sand-50">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-6 py-14 sm:px-8 lg:grid-cols-2 lg:px-12">
          <div>
            <h2 className="font-display text-[34px] font-medium text-ink">Como verificar qualquer profissional</h2>
            <span className="rule mt-4" />
            <ul className="mt-6 space-y-5">
              <li>
                <a href="https://portal.cfm.org.br/busca-medicos" target="_blank" rel="noopener noreferrer" className="group flex items-start gap-3">
                  <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-wine" />
                  <span>
                    <span className="text-[16px] text-ink underline decoration-line underline-offset-4 group-hover:decoration-wine">Médicos: Busca por Médicos do CFM</span>
                    <ExternalIcon className="ml-1 inline h-3.5 w-3.5 text-ink-mute" />
                    <span className="block text-[14px] leading-relaxed text-ink-soft">
                      Pesquise pelo nome ou CRM e confira se a inscrição está ativa e se há especialidade registrada (RQE) em psiquiatria.
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a href="https://site.cfp.org.br/fale-conosco/outras-questoes/como-saber-se-uma-pessoa-e-psicologo/" target="_blank" rel="noopener noreferrer" className="group flex items-start gap-3">
                  <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-wine" />
                  <span>
                    <span className="text-[16px] text-ink underline decoration-line underline-offset-4 group-hover:decoration-wine">Psicólogos: Cadastro Nacional do CFP</span>
                    <ExternalIcon className="ml-1 inline h-3.5 w-3.5 text-ink-mute" />
                    <span className="block text-[14px] leading-relaxed text-ink-soft">Busque por nome, CPF ou número do CRP e confira se o registro está ativo.</span>
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-wine" />
                <span className="text-[14px] leading-relaxed text-ink-soft">
                  <span className="block text-[16px] text-ink">Desconfie de promessas</span>
                  Ninguém pode garantir cura ou pedir que você abandone o tratamento atual. Mudanças devem ser combinadas com quem acompanha você.
                </span>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="font-display text-[34px] font-medium text-ink">Atendimento gratuito e apoio</h2>
            <span className="rule mt-4" />
            <ul className="mt-6 space-y-5 text-[14px] leading-relaxed text-ink-soft">
              <li>
                <span className="block text-[16px] text-ink">UBS (Unidade Básica de Saúde)</span>
                Porta de entrada do SUS. A equipe avalia e, se necessário, encaminha para o CAPS ou para o psiquiatra.
              </li>
              <li>
                <span className="block text-[16px] text-ink">CAPS (Centro de Atenção Psicossocial)</span>
                Cuidado em saúde mental com equipe multiprofissional, para quem precisa de acompanhamento mais próximo.
              </li>
              <li>
                <a href="https://www.abrata.org.br" target="_blank" rel="noopener noreferrer" className="group">
                  <span className="block text-[16px] text-ink underline decoration-line underline-offset-4 group-hover:decoration-wine">
                    ABRATA <ExternalIcon className="inline h-3.5 w-3.5 text-ink-mute" />
                  </span>
                </a>
                Associação Brasileira de Familiares, Amigos e Portadores de Transtornos Afetivos: associação sem fins lucrativos, com grupos de
                apoio e informação.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Cannabis e integrativas */}
      <section className="bg-sand-200" aria-labelledby="cannabis">
        <div className="mx-auto max-w-[1280px] px-6 py-14 sm:px-8 lg:px-12">
          <p className="label">Medicina alternativa</p>
          <h2 id="cannabis" className="mt-3 max-w-3xl font-display text-[36px] font-medium leading-tight text-ink sm:text-[42px]">
            Cannabis medicinal e transtorno bipolar: <em className="italic text-wine">o que a ciência diz</em>
          </h2>
          <span className="rule mt-4" />
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
            <div className="space-y-5 text-[15.5px] leading-[1.8] text-ink-soft">
              <p>
                Muitas pessoas perguntam sobre a cannabis. Por isso, queremos falar com honestidade: até agora,{" "}
                <span className="text-ink">não existem evidências científicas suficientes de que produtos de cannabis tratem o transtorno bipolar</span>.
              </p>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <CheckIcon className="mt-1.5 h-4 w-4 shrink-0 text-wine" />
                  <span>
                    O único ensaio clínico randomizado com canabidiol (CBD) na depressão bipolar, feito no Brasil e publicado em 2024, não
                    encontrou diferença em relação ao placebo no resultado principal. Os autores consideram os achados preliminares.
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckIcon className="mt-1.5 h-4 w-4 shrink-0 text-wine" />
                  <span>
                    Uma grande metanálise publicada no The Lancet Psychiatry concluiu que as evidências sobre canabinoides em transtornos mentais
                    ainda são escassas e de baixa qualidade para a maioria das indicações.
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckIcon className="mt-1.5 h-4 w-4 shrink-0 text-wine" />
                  <span>
                    O uso de cannabis (especialmente com THC) aparece associado a um curso pior do transtorno: mais episódios de mania, mais
                    sintomas psicóticos, mais tentativas de suicídio e menor adesão ao tratamento. Esses estudos são observacionais e não provam
                    causa, mas pedem cautela.
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckIcon className="mt-1.5 h-4 w-4 shrink-0 text-wine" />
                  <span>
                    No Brasil, produtos de cannabis para uso medicinal seguem as regras da Anvisa (RDC nº 1.015/2026) e só podem ser usados com
                    prescrição médica.
                  </span>
                </li>
              </ul>
            </div>
            <aside className="self-start rounded-[16px] bg-white p-6">
              <h3 className="font-display text-[26px] font-medium text-ink">Se você está pensando em usar</h3>
              <ol className="mt-4 space-y-3 text-[14.5px] leading-relaxed text-ink-soft">
                <li><span className="text-ink">1.</span> Converse primeiro com o seu psiquiatra.</li>
                <li><span className="text-ink">2.</span> Nunca substitua nem interrompa estabilizadores do humor ou outros medicamentos por conta própria.</li>
                <li><span className="text-ink">3.</span> Use apenas produtos regularizados, com prescrição e acompanhamento médico.</li>
                <li><span className="text-ink">4.</span> Registre o humor e o sono no Medidor para que a equipe acompanhe qualquer mudança.</li>
              </ol>
              <Link href="/medidor-de-humor/" className="btn-line mt-6">Abrir o medidor</Link>
            </aside>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.3fr] lg:items-start">
            <div>
              <h3 className="font-display text-[30px] font-medium text-ink">Práticas integrativas</h3>
              <span className="rule mt-4" />
            </div>
            <p className="text-[15.5px] leading-[1.8] text-ink-soft">
              Atividade física regular, rotina de sono, técnicas de relaxamento, mindfulness e ioga podem contribuir para o bem-estar e para lidar
              com o estresse — sempre <span className="text-ink">como complemento</span> do tratamento. Abordagens como suplementos ou ioga não
              têm aprovação específica para o transtorno bipolar, e qualquer novidade deve ser conversada com o médico.
            </p>
          </div>

          <div className="mt-12 border-t border-line pt-8">
            <h3 className="label">Referências desta seção</h3>
            <ol className="mt-4 space-y-3">
              {refs.map(([l, u], i) => (
                <li key={u} className="grid grid-cols-[22px_1fr] gap-2 text-[13.5px] leading-relaxed">
                  <span className="text-ink-mute">{i + 1}.</span>
                  <a href={u} target="_blank" rel="noopener noreferrer" className="text-ink underline decoration-line underline-offset-4 hover:decoration-wine">
                    {l}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Participar */}
      <section className="bg-sand-50" aria-labelledby="participar">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-6 py-14 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-12">
          <div>
            <p className="label">Para profissionais</p>
            <h2 id="participar" className="mt-3 font-display text-[36px] font-medium leading-tight text-ink">Quero fazer parte da rede</h2>
            <span className="rule mt-4" />
            <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">Critérios para participar:</p>
            <ul className="mt-4 space-y-3">
              {criteria.map((c) => (
                <li key={c} className="flex gap-3 text-[14.5px] leading-relaxed text-ink-soft">
                  <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-wine" />
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-[12px] bg-sand-100 px-4 py-3 text-[14px] leading-relaxed text-ink-soft">
              Cada solicitação é analisada pela equipe, que confere o registro no conselho antes de confirmar o cadastro. Dúvidas:{" "}
              <a href={`mailto:${site.email}`} className="break-all text-wine underline underline-offset-4">{site.email}</a>
            </p>
          </div>
          <div className="rounded-[16px] border border-line bg-white/70 p-6 sm:p-8" id="profissional-root" data-mount="profissional">
            <ProfessionalJoin />
          </div>
        </div>
      </section>

      <HelpStrip compact />
    </>
  );
}
