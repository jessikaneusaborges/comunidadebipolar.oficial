// ============================================================
//  REDE DE PROFISSIONAIS
//  Só inclua profissionais que:
//   1) pediram para participar (autorização por escrito);
//   2) tiveram o registro conferido:
//      - médicos: CRM ativo e RQE na especialidade (portal.cfm.org.br/busca-medicos)
//      - psicólogos: CRP ativo (Cadastro Nacional do CFP)
//   3) aceitaram os critérios da comunidade (ver /profissionais/).
//  Nunca publique avaliações, “resultados” ou promessas de cura.
// ============================================================

export type ProfessionalArea = "psiquiatria" | "psicologia" | "cannabis" | "integrativas";

export type Professional = {
  name: string;
  area: ProfessionalArea;
  title: string; // ex.: "Psiquiatra" — use só especialidades registradas (RQE)
  registry: string; // ex.: "CRM-SP 123456 · RQE 7890" ou "CRP 06/12345"
  verifiedOn: string; // data em que o registro foi conferido (AAAA-MM-DD)
  city?: string;
  uf: string;
  online: boolean;
  inPerson: boolean;
  approaches?: string[]; // ex.: ["TCC", "Terapia familiar"]
  link?: string; // site ou agenda do profissional
};

export const areas: { id: ProfessionalArea; label: string; text: string }[] = [
  { id: "psiquiatria", label: "Psiquiatria", text: "Médicos psiquiatras com experiência em transtornos do humor." },
  { id: "psicologia", label: "Psicologia", text: "Psicólogas(os) com abordagens indicadas para bipolaridade, como TCC e psicoeducação." },
  {
    id: "cannabis",
    label: "Cannabis medicinal",
    text: "Médicos que prescrevem produtos de cannabis dentro das regras da Anvisa e se comprometem a acompanhar junto com o psiquiatra.",
  },
  { id: "integrativas", label: "Práticas integrativas", text: "Profissionais de saúde que oferecem práticas complementares, como mindfulness e ioga, sem substituir o tratamento." },
];

/** Lista começa vazia: adicione aqui somente profissionais verificados. */
export const professionals: Professional[] = [];
