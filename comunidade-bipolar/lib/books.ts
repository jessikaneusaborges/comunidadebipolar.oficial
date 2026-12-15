import { asset } from "./site";

// ============================================================
//  BIBLIOTECA — para adicionar um livro, copie um bloco e edite.
//  Os campos estão explicados em README.md ("Como adicionar livros").
// ============================================================

export type ThemeId = "entender" | "diagnostico" | "tratamento" | "familia" | "relatos" | "guias";

export const themes: { id: ThemeId; label: string; tone: "sage" | "peach" }[] = [
  { id: "entender", label: "Entender o transtorno", tone: "sage" },
  { id: "diagnostico", label: "Diagnóstico", tone: "peach" },
  { id: "tratamento", label: "Tratamento", tone: "sage" },
  { id: "familia", label: "Família e convivência", tone: "sage" },
  { id: "guias", label: "Guias práticos", tone: "peach" },
  { id: "relatos", label: "Relatos pessoais", tone: "sage" },
];

export type Book = {
  slug: string; // vira a URL: /livros/<slug>/
  title: string;
  subtitle?: string;
  authors: string[];
  category: string; // rótulo curto acima do título
  themes: ThemeId[];
  /** Link de afiliado EXATO. Não altere o formato. */
  affiliateUrl: string;
  /** ISBN-10 / ASIN da edição anunciada — usado para buscar a capa oficial na Amazon. */
  asin: string;
  /** Opcional: caminho de uma capa salva em /public/covers (tem prioridade sobre a da Amazon). */
  coverImage?: string;
  edition: { publisher?: string; year?: string; pages?: string; translator?: string; format?: string };
  short: string; // descrição breve para o card
  synopsis: string[]; // parágrafos da sinopse
  presentation: string; // "Apresentação" — por que este livro está na biblioteca
  topics: string[]; // principais assuntos
  audience: string[]; // para quem a leitura pode ser interessante
};

export const books: Book[] = [
  {
    slug: "bipolar-sem-misterios",
    coverImage: "/covers/bipolar-sem-misterios.jpg", // capa original enviada
    title: "Bipolar sem mistérios",
    subtitle: "Do diagnóstico a uma vida melhor",
    authors: ["Dr. Renato Silva"],
    category: "Guia completo",
    themes: ["entender", "diagnostico", "tratamento", "familia"],
    affiliateUrl: "https://link.amazon/B0cSRjJ0J",
    asin: "6598001420",
    edition: { publisher: "Estabiliza", year: "2025", pages: "381", format: "Livro impresso" },
    short:
      "Um psiquiatra especialista em transtornos do humor explica a bipolaridade com analogias do dia a dia, sem jargão e sem julgamentos.",
    synopsis: [
      "Escrito pelo psiquiatra Renato Silva, o livro percorre o caminho que vai da suspeita e do diagnóstico até a construção de uma rotina mais estável. A proposta é traduzir o conhecimento científico sobre o transtorno bipolar para uma linguagem que qualquer leitor consiga acompanhar.",
      "O autor apoia as explicações em analogias e situações do cotidiano e escreve também a partir de uma experiência pessoal: ele é filho de uma mãe com transtorno bipolar, o que dá ao texto um tom próximo e acolhedor.",
    ],
    presentation:
      "É a porta de entrada mais abrangente da biblioteca: um único volume que reúne causas, diagnóstico, tratamento e vida cotidiana, pensado tanto para quem recebeu o diagnóstico quanto para quem convive com alguém que o recebeu.",
    topics: [
      "O que é o transtorno bipolar e por que ele é confundido com variações comuns de humor",
      "Possíveis causas e bases biológicas do transtorno",
      "Como é feito o diagnóstico",
      "Como os tratamentos atuam",
      "Caminhos para uma vida com mais estabilidade",
    ],
    audience: [
      "Pessoas que receberam o diagnóstico recentemente",
      "Familiares, parceiros e amigos que querem compreender melhor",
      "Quem procura uma leitura acessível, sem termos técnicos em excesso",
    ],
  },
  {
    slug: "aprendendo-a-viver-com-o-transtorno-bipolar",
    coverImage: "/covers/aprendendo-a-viver-com-o-transtorno-bipolar.jpg", // capa original enviada
    title: "Aprendendo a viver com o transtorno bipolar",
    subtitle: "Manual educativo",
    authors: ["Ricardo Alberto Moreno", "Doris Hupfeld Moreno", "Danielle Soares Bio", "Denise Petresco David"],
    category: "Manual educativo",
    themes: ["guias", "familia", "entender"],
    affiliateUrl: "https://link.amazon/B0fDgHSGR",
    asin: "8582712049",
    edition: { publisher: "Artmed", year: "2015", format: "Livro impresso" },
    short:
      "Manual didático para pacientes, familiares e amigos, organizado a partir de situações reais e das perguntas que mais aparecem no consultório.",
    synopsis: [
      "Publicado pela Artmed, este manual foi escrito por especialistas brasileiros em transtornos do humor para esclarecer o que é o transtorno bipolar e como ele se manifesta.",
      "O livro parte de situações vividas por quem tem o transtorno e responde, de forma clara e direta, às dúvidas que pacientes e familiares costumam levar às consultas, oferecendo orientações para uma convivência melhor com a condição.",
    ],
    presentation:
      "Tem formato de manual: é uma leitura para ter por perto, consultar quando surgir uma dúvida e compartilhar com a família.",
    topics: [
      "O que é o transtorno bipolar e quais são suas manifestações",
      "Situações comuns do dia a dia de quem vive com o transtorno",
      "Perguntas frequentes de pacientes e familiares",
      "Orientações práticas para conviver melhor com a condição",
    ],
    audience: [
      "Pacientes em acompanhamento que querem entender o próprio tratamento",
      "Familiares e amigos que buscam orientações práticas",
      "Quem prefere uma leitura organizada em formato de perguntas e respostas",
    ],
  },
  {
    slug: "enigma-bipolar",
    coverImage: "/covers/enigma-bipolar.jpg", // capa original enviada
    title: "Enigma bipolar",
    subtitle: "Consequências, diagnóstico e tratamento do transtorno bipolar",
    authors: ["Teng Chei Tung"],
    category: "Psiquiatria explicada",
    themes: ["diagnostico", "tratamento", "entender"],
    affiliateUrl: "https://link.amazon/B0d4b7EPl",
    asin: "8572550518",
    edition: { publisher: "MG Editores", format: "Livro impresso" },
    short:
      "Uma reflexão sobre o transtorno como “a doença da instabilidade”: do impacto do diagnóstico aos limites entre personalidade e doença.",
    synopsis: [
      "O psiquiatra Teng Chei Tung trata o transtorno bipolar como um enigma a ser decifrado, uma condição complexa que acompanha a história humana e desafia médicos, pacientes e famílias.",
      "O livro começa pelas angústias que cercam o diagnóstico, apresenta o transtorno como uma doença da instabilidade e discute temas como a relação entre depressão unipolar e bipolar e a fronteira entre traços de personalidade e doença.",
    ],
    presentation:
      "É a leitura mais reflexiva entre os guias da biblioteca, indicada para quem já conhece o básico e quer compreender as perguntas que ainda desafiam a psiquiatria.",
    topics: [
      "O diagnóstico e as angústias que ele desperta",
      "O transtorno bipolar como “doença da instabilidade”",
      "Relação entre depressão unipolar e transtorno bipolar",
      "Limites entre personalidade e doença",
      "Consequências e caminhos de tratamento",
    ],
    audience: [
      "Leitores que querem aprofundar o conhecimento depois de uma leitura introdutória",
      "Familiares que buscam entender a complexidade do diagnóstico",
      "Estudantes e interessados em saúde mental",
    ],
  },
  {
    slug: "o-que-voce-precisa-saber-sobre-transtorno-bipolar",
    coverImage: "/covers/o-que-voce-precisa-saber-sobre-transtorno-bipolar.jpg", // capa original enviada
    title: "O que você precisa saber sobre transtorno bipolar e tem medo de perguntar",
    authors: ["Márcio Englert Barbosa", "Rodrigo Machado Rodrigues"],
    category: "Psicoeducação",
    themes: ["guias", "entender", "tratamento", "familia"],
    affiliateUrl: "https://link.amazon/B0hUAXGqE",
    asin: "6555711426",
    edition: { publisher: "Sinopsys", year: "2019", pages: "64", format: "Livro impresso" },
    short:
      "Livro curto e direto, baseado na literatura científica, para desfazer mitos e tabus sobre o transtorno bipolar.",
    synopsis: [
      "Escrito pelos psicólogos clínicos Márcio Englert Barbosa e Rodrigo Machado Rodrigues, o livro reúne informações e orientações apoiadas na literatura científica sobre o transtorno bipolar, com o objetivo de desmistificar tabus e mitos.",
      "Faz parte da coleção “O que você precisa saber e tem medo de perguntar”, da Sinopsys, criada para explicar a não especialistas temas comuns nos consultórios. A linguagem clara permite que também seja usado por terapeutas como ferramenta de psicoeducação.",
    ],
    presentation:
      "Com cerca de 64 páginas, é a leitura mais rápida da biblioteca: ideal para um primeiro contato ou para entregar a alguém que está começando a entender o assunto.",
    topics: [
      "Características do transtorno bipolar",
      "Mitos e tabus mais comuns",
      "Formas de tratamento",
      "Psicoeducação para pacientes e familiares",
    ],
    audience: [
      "Adolescentes e adultos que querem uma introdução rápida",
      "Pacientes em psicoterapia e seus familiares",
      "Profissionais que procuram material de apoio para psicoeducação",
    ],
  },
  {
    slug: "uma-mente-inquieta",
    coverImage: "/covers/uma-mente-inquieta.jpg", // capa original enviada
    title: "Uma mente inquieta",
    subtitle: "Memórias de loucura e instabilidade de humor",
    authors: ["Kay Redfield Jamison"],
    category: "Relato pessoal",
    themes: ["relatos"],
    affiliateUrl: "https://link.amazon/B02ZwMDIh",
    asin: "8578271815",
    edition: { publisher: "WMF Martins Fontes", year: "2009", pages: "288", translator: "Waldéa Barcellos", format: "Livro impresso" },
    short:
      "As memórias de uma referência mundial no estudo do transtorno bipolar que também vive com ele. Um clássico, lançado nos EUA em 1995.",
    synopsis: [
      "Kay Redfield Jamison é uma das maiores autoridades internacionais no estudo da doença maníaco-depressiva, hoje chamada de transtorno bipolar, e também vive com ela.",
      "Neste livro de memórias, publicado originalmente em 1995 como “An Unquiet Mind”, ela olha para a doença pelos dois lados: o da pesquisadora e o da paciente. Conta as fases de euforia e de depressão, a resistência que teve ao tratamento e o que aprendeu ao longo do caminho.",
    ],
    presentation:
      "É o único relato pessoal da biblioteca e complementa os guias: mostra, de dentro, como é viver com o transtorno, o que ajuda a criar empatia e a quebrar estigmas.",
    topics: [
      "A experiência do transtorno bipolar contada em primeira pessoa",
      "Euforia, depressão e instabilidade de humor",
      "A resistência ao tratamento e a decisão de se cuidar",
      "Carreira científica, estigma e vida pessoal",
    ],
    audience: [
      "Quem quer entender como é viver com o transtorno, além dos manuais",
      "Pessoas com diagnóstico que buscam identificação e esperança",
      "Leitores de biografias e memórias",
    ],
  },
];

export function getBook(slug: string) {
  return books.find((b) => b.slug === slug);
}

/**
 * Fontes da capa, em ordem de prioridade:
 * 1) imagem enviada por você em /public/covers (se houver `coverImage`)
 * 2) imagem oficial da Amazon da mesma edição do link (pelo ISBN-10/ASIN)
 * 3) servidor alternativo de imagens da Amazon, mesmo ASIN
 */
export function coverSources(book: Book) {
  const list: string[] = [];
  if (book.coverImage) list.push(book.coverImage.startsWith("/") ? asset(book.coverImage) : book.coverImage);
  list.push(`https://images-na.ssl-images-amazon.com/images/P/${book.asin}.01.L.jpg`);
  list.push(`https://images.amazon.com/images/P/${book.asin}.01._SCLZZZZZZZ_.jpg`);
  return list;
}

export function coverUrl(book: Book) {
  return coverSources(book)[0];
}

export function authorLine(book: Book) {
  const a = book.authors;
  if (a.length <= 2) return a.join(" e ");
  return `${a.slice(0, -1).join(", ")} e ${a[a.length - 1]}`;
}

export function themeLabel(id: ThemeId) {
  return themes.find((t) => t.id === id)?.label ?? id;
}
