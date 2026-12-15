// ============================================================
//  GUIA SOBRE TRANSTORNO BIPOLAR — conteúdo editorial
//  Fontes: ver `references` no fim do arquivo. Antes de publicar,
//  peça a revisão de um(a) psiquiatra (ver README).
// ============================================================

export type RefId = "ms-pcdt" | "nimh" | "canmat" | "msd" | "ms-suicidio";

export type Block = {
  h?: string; // subtítulo da seção
  p?: string[]; // parágrafos
  list?: string[]; // lista com marcadores
  steps?: string[]; // lista numerada
  note?: { tone: "info" | "alert"; title?: string; text: string };
  compare?: { a: { title: string; items: string[] }; b: { title: string; items: string[] }; caption?: string };
};

export type GuidePage = {
  slug: string;
  chapter: number;
  parent?: string; // subpágina de um capítulo
  menuTitle: string;
  title: string;
  lead: string;
  icon: "entender" | "diagnostico" | "tratamento" | "familia" | "guias" | "relatos";
  blocks: Block[];
  refs: RefId[];
  books: string[]; // slugs de lib/books.ts
};

export const references: Record<RefId, { label: string; detail: string; url: string }> = {
  "ms-pcdt": {
    label: "Ministério da Saúde — Protocolo Clínico e Diretrizes Terapêuticas do Transtorno Afetivo Bipolar do Tipo I",
    detail: "Portaria SAS/MS nº 315, de 30 de março de 2016. Página atualizada em 21/01/2025.",
    url: "https://www.gov.br/saude/pt-br/assuntos/pcdt/t/transtorno-afetivo-bipolar-do-tipo-i/view",
  },
  nimh: {
    label: "National Institute of Mental Health (NIMH) — Bipolar Disorder",
    detail: "Publicação NIH nº 25-MH-8088, revisada em 2025.",
    url: "https://www.nimh.nih.gov/health/publications/bipolar-disorder",
  },
  canmat: {
    label: "Keramatian K, Chithra NK, Yatham LN. The CANMAT and ISBD Guidelines for the Treatment of Bipolar Disorder: Summary and a 2023 Update of Evidence",
    detail: "Focus (Am Psychiatr Publ), 2023;21(4):344–353.",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11058959/",
  },
  msd: {
    label: "Manual MSD (versão para profissionais de saúde) — Transtornos bipolares",
    detail: "Critérios diagnósticos de duração, ciclotimia e diagnóstico diferencial.",
    url: "https://www.msdmanuals.com/pt/profissional/transtornos-psiqui%C3%A1tricos/transtornos-do-humor/transtornos-bipolares",
  },
  "ms-suicidio": {
    label: "Ministério da Saúde — Prevenção do suicídio",
    detail: "Sinais de alerta e onde buscar ajuda no Brasil.",
    url: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/suicidio-prevencao/suicidio-prevencao",
  },
};

export const disclaimer =
  "Este conteúdo tem finalidade exclusivamente educativa e informativa. Não substitui avaliação, diagnóstico, tratamento ou acompanhamento realizado por profissionais de saúde.";

const notSequence: Block = {
  note: {
    tone: "info",
    title: "Não é uma sequência obrigatória",
    text: "Mania, hipomania, depressão, características mistas e estabilidade não são etapas pelas quais todas as pessoas passam em ordem. O curso do transtorno varia muito de uma pessoa para outra: há quem tenha longos períodos de estabilidade, quem tenha mais episódios depressivos do que de elevação do humor, e diferentes combinações ao longo da vida.",
  },
};

export const guide: GuidePage[] = [
  // ───────────────────────── CAPÍTULO 1
  {
    slug: "o-que-e",
    chapter: 1,
    menuTitle: "O que é transtorno bipolar",
    title: "O que é transtorno bipolar?",
    lead: "Uma condição de saúde mental marcada por episódios de mudança intensa no humor, na energia e no nível de atividade — muito diferente das oscilações comuns do dia a dia.",
    icon: "entender",
    blocks: [
      {
        h: "Uma definição clara",
        p: [
          "O transtorno afetivo bipolar é uma condição de saúde mental que pode ter curso crônico ou episódico. A pessoa atravessa períodos — chamados episódios — em que o humor, a energia, o sono e o comportamento mudam de forma perceptível em relação ao seu jeito habitual de ser.",
          "Esses episódios podem ser de elevação do humor (mania ou hipomania), de depressão, ou misturar características dos dois. Entre eles, muitas pessoas passam por períodos de estabilidade. Antigamente, a condição era chamada de “psicose maníaco-depressiva” ou “doença maníaco-depressiva”.",
        ],
      },
      {
        h: "O que o transtorno bipolar não é",
        list: [
          "Mudar de humor várias vezes ao dia por causa de acontecimentos comuns.",
          "Ser uma pessoa intensa, sensível ou “de lua”.",
          "Ter “duas personalidades”.",
          "Um traço de caráter ou uma falha moral.",
        ],
        p: [
          "Os episódios costumam durar dias ou semanas — às vezes mais — e trazem um conjunto de sintomas que se mantém na maior parte do dia, quase todos os dias. É esse padrão, e não um momento isolado, que os profissionais avaliam.",
        ],
      },
      {
        h: "O que pode ser afetado",
        list: [
          "Sono e nível de energia",
          "Velocidade e conteúdo do pensamento",
          "Capacidade de concentração e tomada de decisões",
          "Comportamento e impulsividade",
          "Relacionamentos, trabalho, estudos e vida social",
        ],
      },
      {
        h: "Quando costuma começar",
        p: [
          "Os sintomas geralmente aparecem no fim da adolescência ou no início da vida adulta, embora possam surgir em outras idades. Não é raro que o diagnóstico só seja feito anos depois dos primeiros sinais — você entende o porquê no capítulo sobre diagnóstico.",
        ],
      },
      {
        h: "Genética e ambiente",
        p: [
          "A causa exata ainda não é conhecida. A ciência entende que vários fatores se combinam. O transtorno bipolar costuma aparecer em mais de uma pessoa da mesma família, principalmente por herança genética — mas muitos genes estão envolvidos, nenhum gene isolado causa o transtorno, e ter um familiar com bipolaridade aumenta o risco sem determinar que a pessoa também terá.",
          "Experiências traumáticas e acontecimentos estressantes podem funcionar como gatilho em quem já tem predisposição. Pesquisas também mostram diferenças na estrutura e no funcionamento do cérebro, um campo ainda em estudo.",
        ],
      },
      {
        note: {
          tone: "info",
          title: "Existe tratamento",
          text: "O transtorno bipolar costuma exigir acompanhamento contínuo e não desaparece sozinho. Mas é tratável: com acompanhamento adequado, muitas pessoas alcançam estabilidade e uma boa qualidade de vida.",
        },
      },
    ],
    refs: ["nimh", "msd", "ms-pcdt"],
    books: ["bipolar-sem-misterios", "o-que-voce-precisa-saber-sobre-transtorno-bipolar"],
  },

  // ───────────────────────── CAPÍTULO 2
  {
    slug: "tipos",
    chapter: 2,
    menuTitle: "Os tipos de bipolaridade",
    title: "Conheça os tipos de bipolaridade",
    lead: "O transtorno bipolar não é uma condição única. Os profissionais diferenciam alguns tipos de acordo com os episódios que a pessoa apresentou ao longo da vida.",
    icon: "guias",
    blocks: [
      {
        p: [
          "A classificação depende da história completa: quais episódios aconteceram, quanto duraram e qual foi a intensidade. Por isso, entender os tipos ajuda a conversar melhor com o profissional — mas não serve para se autoclassificar.",
        ],
      },
      {
        note: {
          tone: "alert",
          title: "Sem autodiagnóstico",
          text: "Os critérios descritos nas próximas páginas são um resumo educativo. Apenas uma avaliação clínica completa pode definir se há um transtorno bipolar e de qual tipo.",
        },
      },
      {
        h: "Ciclagem rápida",
        p: [
          "Algumas pessoas apresentam quatro ou mais episódios de humor em um período de 12 meses. Isso é chamado de ciclagem rápida. Não é um tipo separado de bipolaridade, mas uma característica do curso do transtorno que o profissional leva em conta no tratamento.",
        ],
      },
    ],
    refs: ["nimh", "msd", "canmat"],
    books: ["bipolar-sem-misterios", "enigma-bipolar"],
  },
  {
    slug: "tipo-1",
    chapter: 2,
    parent: "tipos",
    menuTitle: "Tipo I",
    title: "Transtorno bipolar tipo I",
    lead: "Definido pela ocorrência de pelo menos um episódio de mania ao longo da vida.",
    icon: "guias",
    blocks: [
      {
        h: "Critério central",
        p: [
          "No tipo I, a pessoa teve ao menos um episódio maníaco: humor anormalmente elevado, expansivo ou irritável, com aumento de energia, durando pelo menos uma semana — ou qualquer duração, se for necessária internação.",
          "Episódios depressivos são comuns no tipo I, mas não são obrigatórios para o diagnóstico. Também podem ocorrer episódios com características mistas.",
        ],
      },
      {
        h: "Por que a mania pede atenção",
        p: [
          "A mania costuma causar prejuízo importante no trabalho, nos estudos e nos relacionamentos. Em alguns casos aparecem sintomas psicóticos — como crenças que não correspondem à realidade — e pode ser necessário tratamento hospitalar para proteger a pessoa.",
        ],
      },
      {
        note: {
          tone: "info",
          text: "No Brasil, o Protocolo Clínico e Diretrizes Terapêuticas do Ministério da Saúde trata especificamente do transtorno bipolar tipo I e orienta o cuidado na rede pública.",
        },
      },
    ],
    refs: ["ms-pcdt", "nimh", "msd"],
    books: ["bipolar-sem-misterios", "aprendendo-a-viver-com-o-transtorno-bipolar"],
  },
  {
    slug: "tipo-2",
    chapter: 2,
    parent: "tipos",
    menuTitle: "Tipo II",
    title: "Transtorno bipolar tipo II",
    lead: "Caracterizado por episódios de depressão e pelo menos um episódio de hipomania, sem nunca ter havido um episódio de mania.",
    icon: "guias",
    blocks: [
      {
        h: "Critério central",
        p: [
          "No tipo II, a pessoa apresenta episódios depressivos maiores e ao menos um episódio de hipomania — uma elevação do humor e da energia menos intensa que a mania. Se em algum momento ocorrer um episódio maníaco completo, o diagnóstico passa a ser de tipo I.",
        ],
      },
      {
        note: {
          tone: "alert",
          title: "Tipo II não é “versão leve”",
          text: "É comum achar que o tipo II é uma forma mais branda do tipo I. Não é. Os episódios depressivos podem ser graves e longos, e muitas pessoas passam bastante tempo com sintomas depressivos persistentes.",
        },
      },
      {
        h: "Por que é difícil perceber",
        p: [
          "A hipomania muitas vezes é vivida como uma fase boa, produtiva e cheia de energia. Por isso, muitas pessoas com tipo II procuram ajuda apenas por causa da depressão, e os períodos de hipomania passam despercebidos — o que pode atrasar o diagnóstico por anos.",
        ],
      },
    ],
    refs: ["nimh", "msd", "canmat"],
    books: ["o-que-voce-precisa-saber-sobre-transtorno-bipolar", "enigma-bipolar"],
  },
  {
    slug: "ciclotimia",
    chapter: 2,
    parent: "tipos",
    menuTitle: "Transtorno ciclotímico",
    title: "Transtorno ciclotímico (ciclotimia)",
    lead: "Oscilações recorrentes entre sintomas de elevação e de redução do humor, que não chegam a completar os critérios de um episódio.",
    icon: "guias",
    blocks: [
      {
        h: "Como se caracteriza",
        p: [
          "Na ciclotimia, a pessoa apresenta por um período prolongado — em adultos, mais de dois anos — momentos com sintomas hipomaníacos e momentos com sintomas depressivos. Esses sintomas não são intensos ou duradouros o suficiente para serem considerados episódios completos de hipomania ou de depressão maior.",
        ],
      },
      {
        h: "Por que merece atenção",
        p: [
          "Mesmo sem episódios completos, as oscilações frequentes podem trazer sofrimento e afetar relacionamentos, trabalho e estudos. Uma avaliação profissional ajuda a entender o quadro e a definir o melhor acompanhamento.",
        ],
      },
    ],
    refs: ["nimh", "msd"],
    books: ["bipolar-sem-misterios"],
  },
  {
    slug: "outros-tipos",
    chapter: 2,
    parent: "tipos",
    menuTitle: "Outros transtornos relacionados",
    title: "Outros transtornos bipolares e relacionados",
    lead: "Quadros com características bipolares que não se encaixam nos tipos I, II ou na ciclotimia.",
    icon: "guias",
    blocks: [
      {
        h: "Quando outra causa está por trás",
        list: [
          "Induzido por substância ou medicamento: sintomas de elevação do humor que surgem durante ou logo após o uso, a intoxicação ou a abstinência de uma substância ou medicamento.",
          "Devido a outra condição médica: sintomas causados por um problema de saúde física — por exemplo, alterações da tireoide podem imitar ou agravar sintomas de humor.",
        ],
      },
      {
        h: "Quando o quadro não se encaixa",
        p: [
          "Há pessoas com características bipolares claras que não preenchem todos os critérios dos tipos descritos. Nesses casos, os profissionais usam as categorias “outro transtorno bipolar especificado” ou “transtorno bipolar não especificado”.",
          "Isso mostra por que a investigação clínica é tão importante: sintomas parecidos podem ter origens muito diferentes — e tratamentos diferentes.",
        ],
      },
    ],
    refs: ["msd", "nimh"],
    books: ["enigma-bipolar"],
  },

  // ───────────────────────── CAPÍTULO 3
  {
    slug: "episodios",
    chapter: 3,
    menuTitle: "Entenda cada episódio",
    title: "Entenda cada episódio",
    lead: "Mania, hipomania, depressão, características mistas e estabilidade: o que cada uma significa, como pode aparecer no dia a dia e o que os profissionais observam.",
    icon: "entender",
    blocks: [
      notSequence,
      {
        h: "Como ler as próximas páginas",
        p: [
          "Cada página descreve sinais que podem aparecer em um tipo de episódio. Nenhum sinal isolado indica bipolaridade: irritabilidade, ansiedade, impulsividade ou uma noite mal dormida acontecem com qualquer pessoa. O que importa para a avaliação é o conjunto de sintomas, sua duração, sua intensidade e o quanto representam uma mudança em relação ao seu jeito habitual.",
        ],
      },
    ],
    refs: ["nimh", "msd", "ms-pcdt"],
    books: ["bipolar-sem-misterios", "uma-mente-inquieta"],
  },
  {
    slug: "mania",
    chapter: 3,
    parent: "episodios",
    menuTitle: "Mania",
    title: "Mania",
    lead: "Um período de elevação intensa do humor e da energia, que costuma trazer prejuízo importante para a vida da pessoa.",
    icon: "entender",
    blocks: [
      {
        h: "O que é",
        p: [
          "A mania é um período em que o humor fica anormalmente elevado, expansivo ou muito irritável, junto com aumento persistente de energia e de atividade. A pessoa pode se sentir extraordinariamente capaz, poderosa, cheia de ideias — ou extremamente irritada e impaciente.",
        ],
      },
      {
        h: "Sinais que podem aparecer",
        list: [
          "Necessidade de sono muito menor: dormir poucas horas e não se sentir cansado(a).",
          "Falar muito, rápido, pulando de um assunto para outro.",
          "Pensamentos acelerados, “a cabeça não para”.",
          "Sensação de ser excepcionalmente importante, talentoso(a) ou poderoso(a) (grandiosidade).",
          "Distração fácil e dificuldade de concluir tarefas.",
          "Muitos projetos ao mesmo tempo e agitação.",
          "Impulsividade e comportamentos de risco: gastos excessivos, decisões precipitadas, exageros com álcool, sexo ou outros prazeres.",
        ],
      },
      {
        h: "Como pode aparecer no cotidiano",
        p: [
          "A pessoa pode começar vários projetos de uma vez, fazer compras que não planejou, assumir compromissos demais e ter dificuldade de perceber os riscos das próprias decisões. Para quem está por perto, a mudança costuma ser evidente; para quem está em mania, nem sempre.",
        ],
      },
      {
        h: "Impacto nos relacionamentos",
        p: [
          "Irritabilidade, impaciência e decisões impulsivas podem gerar conflitos com família, parceiros, amigos e colegas. Depois do episódio, é comum a pessoa precisar lidar com consequências financeiras, profissionais ou afetivas — algo que deve ser acolhido sem julgamento.",
        ],
      },
      {
        h: "Critérios de duração e gravidade",
        p: [
          "Para os profissionais, um episódio maníaco dura pelo menos uma semana, na maior parte do dia, quase todos os dias — ou qualquer duração se houver necessidade de internação. Além do humor alterado, é preciso um conjunto de outros sintomas, e o quadro causa prejuízo importante, pode exigir hospitalização ou incluir sintomas psicóticos.",
        ],
      },
      {
        note: {
          tone: "alert",
          title: "Quando procurar ajuda com urgência",
          text: "Agitação intensa, comportamentos que colocam a própria vida ou a de outras pessoas em risco, perda de contato com a realidade (delírios ou alucinações) e incapacidade de cuidar de si pedem atendimento imediato: SAMU 192, UPA ou pronto-socorro.",
        },
      },
    ],
    refs: ["nimh", "ms-pcdt", "msd"],
    books: ["uma-mente-inquieta", "bipolar-sem-misterios"],
  },
  {
    slug: "hipomania",
    chapter: 3,
    parent: "episodios",
    menuTitle: "Hipomania",
    title: "Hipomania",
    lead: "Uma elevação do humor e da energia semelhante à mania, porém menos intensa — e que muitas vezes passa despercebida.",
    icon: "entender",
    blocks: [
      {
        h: "Diferenças em relação à mania",
        compare: {
          a: { title: "Hipomania", items: ["Intensidade menor", "Mudança perceptível, mas sem prejuízo acentuado", "Não exige internação", "Sem sintomas psicóticos"] },
          b: { title: "Mania", items: ["Intensidade maior", "Prejuízo importante no trabalho e nas relações", "Pode exigir internação", "Pode incluir sintomas psicóticos"] },
        },
      },
      {
        h: "Sinais que podem aparecer",
        list: [
          "Mais energia que o habitual e menor necessidade de sono.",
          "Fala mais rápida e mais abundante.",
          "Pensamentos rápidos e muitas ideias.",
          "Aumento da produtividade e da sociabilidade.",
          "Autoconfiança elevada.",
          "Impulsividade: gastos, compromissos em excesso, decisões rápidas.",
        ],
      },
      {
        h: "Por que é tão difícil de perceber",
        p: [
          "Na hipomania, a pessoa pode se sentir muito bem e produtiva — e não perceber que há algo diferente. Muitas vezes são familiares e amigos que notam primeiro a mudança no comportamento. Depois de uma hipomania, pode vir um período depressivo.",
        ],
      },
      {
        h: "Como familiares podem ajudar",
        p: [
          "Observar mudanças no padrão de sono, no ritmo da fala, nos gastos e na quantidade de compromissos, e conversar sobre isso com cuidado e sem acusações, ajuda muito na avaliação profissional. Registros de datas e situações também são úteis.",
        ],
      },
      {
        h: "Critério de duração",
        p: [
          "Nos critérios diagnósticos usados pelos profissionais (DSM-5), o episódio hipomaníaco dura pelo menos quatro dias consecutivos, na maior parte do dia, com outros sintomas associados e uma mudança perceptível por outras pessoas.",
        ],
      },
    ],
    refs: ["nimh", "msd"],
    books: ["o-que-voce-precisa-saber-sobre-transtorno-bipolar", "bipolar-sem-misterios"],
  },
  {
    slug: "depressao-bipolar",
    chapter: 3,
    parent: "episodios",
    menuTitle: "Depressão bipolar",
    title: "Depressão bipolar",
    lead: "Um período de humor deprimido e perda de interesse que afeta o corpo, o pensamento e a rotina — e que precisa de cuidado específico.",
    icon: "entender",
    blocks: [
      {
        h: "O que é",
        p: [
          "O episódio depressivo é marcado por tristeza persistente e/ou perda de interesse e prazer pelas atividades (anedonia), acompanhadas de outras mudanças no corpo e no pensamento. No transtorno bipolar, os episódios depressivos costumam durar mais do que os de elevação do humor.",
        ],
      },
      {
        h: "Sinais que podem aparecer",
        list: [
          "Tristeza, vazio ou ansiedade na maior parte do dia.",
          "Perda de interesse em quase todas as atividades.",
          "Cansaço intenso e falta de energia; sensação de lentidão ou, ao contrário, inquietação.",
          "Dificuldade de concentração, de memória e de tomar decisões.",
          "Alterações no sono (insônia, acordar cedo ou dormir demais) e no apetite.",
          "Sentimentos de culpa, inutilidade ou desesperança.",
          "Pensamentos sobre morte ou suicídio.",
        ],
      },
      {
        h: "Impactos na vida cotidiana",
        p: [
          "Tarefas antes simples podem exigir um esforço enorme: responder mensagens, trabalhar, organizar a casa, tomar banho ou até levantar da cama. Isso não é preguiça nem falta de força de vontade — são sintomas.",
        ],
      },
      {
        h: "Critério de duração",
        p: [
          "Para os profissionais, um episódio depressivo maior envolve um conjunto de sintomas presentes durante pelo menos duas semanas, com mudança importante no funcionamento.",
        ],
      },
      {
        note: {
          tone: "alert",
          title: "Por que o diagnóstico correto importa aqui",
          text: "Tratar a depressão bipolar apenas com antidepressivo, sem outro medicamento, pode desencadear mania ou ciclagem rápida. Por isso, quem tem depressão deve contar ao médico sobre qualquer período anterior de energia muito elevada — e nunca iniciar antidepressivos por conta própria.",
        },
      },
      {
        note: {
          tone: "alert",
          title: "Pensamentos de morte ou suicídio",
          text: "Se você está tendo esses pensamentos, procure ajuda agora. Ligue para o CVV, 188 (gratuito, 24 horas), ou, em risco imediato, para o SAMU, 192. Não fique sozinho(a).",
        },
      },
    ],
    refs: ["nimh", "canmat", "msd", "ms-suicidio"],
    books: ["aprendendo-a-viver-com-o-transtorno-bipolar", "uma-mente-inquieta"],
  },
  {
    slug: "caracteristicas-mistas",
    chapter: 3,
    parent: "episodios",
    menuTitle: "Características mistas",
    title: "Episódios com características mistas",
    lead: "Quando sintomas de elevação do humor e sintomas depressivos aparecem ao mesmo tempo, no mesmo episódio.",
    icon: "entender",
    blocks: [
      {
        h: "O que significa",
        p: [
          "Em um episódio com características mistas, a pessoa apresenta ao mesmo tempo sintomas de mania ou hipomania e sintomas de depressão. É uma combinação difícil de explicar: a mente está acelerada, mas há sofrimento emocional intenso.",
        ],
      },
      {
        h: "Exemplos de sintomas que podem coexistir",
        list: [
          "Pensamentos acelerados com tristeza profunda.",
          "Muita energia e agitação junto com desesperança.",
          "Insônia com pensamentos negativos intensos.",
          "Irritabilidade e impulsividade acompanhadas de angústia.",
        ],
      },
      {
        note: {
          tone: "alert",
          title: "Exige atenção profissional",
          text: "Esse tipo de episódio pede avaliação cuidadosa, especialmente quando há agitação intensa, perda de controle ou pensamentos suicidas. As diretrizes científicas também recomendam cautela especial com antidepressivos quando há características mistas.",
        },
      },
    ],
    refs: ["nimh", "canmat"],
    books: ["bipolar-sem-misterios", "enigma-bipolar"],
  },
  {
    slug: "eutimia",
    chapter: 3,
    parent: "episodios",
    menuTitle: "Eutimia (estabilidade)",
    title: "Eutimia: estabilidade do humor",
    lead: "Um período de humor relativamente estável, sem os sintomas de um episódio maníaco, hipomaníaco ou depressivo.",
    icon: "entender",
    blocks: [
      {
        h: "Como pode ser na prática",
        list: ["Mais equilíbrio emocional.", "Sono mais regular.", "Energia mais próxima do habitual.", "Mais facilidade de organização.", "Mais estabilidade nas atividades diárias."],
      },
      {
        h: "Remissão e sintomas residuais",
        p: [
          "Os profissionais usam o termo remissão quando os sintomas de um episódio diminuem ou desaparecem. Estar em eutimia não significa estar sem nenhuma dificuldade: algumas pessoas ainda percebem sintomas residuais, alterações de concentração e memória ou desafios emocionais.",
        ],
      },
      {
        note: {
          tone: "info",
          title: "Estabilidade não é fim do tratamento",
          text: "Estar bem não quer dizer que o transtorno acabou ou que o tratamento pode ser interrompido. A fase de manutenção existe justamente para prevenir novos episódios. Qualquer mudança deve ser conversada com o profissional que acompanha você.",
        },
      },
    ],
    refs: ["ms-pcdt", "nimh"],
    books: ["aprendendo-a-viver-com-o-transtorno-bipolar", "bipolar-sem-misterios"],
  },

  // ───────────────────────── CAPÍTULO 4
  {
    slug: "diagnostico",
    chapter: 4,
    menuTitle: "Como é feito o diagnóstico",
    title: "Como é feito o diagnóstico?",
    lead: "Não existe exame de sangue, de imagem ou teste de internet que confirme bipolaridade. O diagnóstico é clínico — e depende de olhar para a história inteira.",
    icon: "diagnostico",
    blocks: [
      {
        h: "Uma avaliação clínica",
        p: [
          "O diagnóstico é feito por profissional habilitado — de preferência um(a) psiquiatra com experiência em transtornos do humor — a partir de uma conversa detalhada. Um médico também pode pedir exames físicos e laboratoriais para descartar outras condições que causam sintomas parecidos.",
        ],
      },
      {
        h: "O que o profissional investiga",
        steps: [
          "Histórico de vida: quando as alterações começaram e como se repetiram ao longo dos anos.",
          "Episódios anteriores: períodos de energia muito elevada, pouca necessidade de sono, depressão e mudanças de comportamento — inclusive os que pareceram “fases boas”.",
          "Duração, intensidade e frequência: quanto tempo os sintomas duraram, quão fortes foram e com que frequência voltaram.",
          "Histórico familiar: transtornos do humor ou outros problemas de saúde mental na família.",
          "Medicamentos e substâncias: remédios em uso, álcool e outras substâncias que podem provocar ou agravar sintomas.",
          "Outras condições: problemas de saúde física (como alterações da tireoide) e outros quadros psiquiátricos com sintomas semelhantes.",
        ],
      },
      {
        h: "Por que o diagnóstico pode demorar",
        p: [
          "É comum o diagnóstico levar anos. Muitas pessoas procuram ajuda pela primeira vez por causa da depressão, sem reconhecer períodos anteriores de hipomania ou mania. Por isso, a confusão mais frequente é com a depressão unipolar.",
          "Alguns sinais fazem o profissional investigar bipolaridade em quem chega com depressão: início dos sintomas antes dos 25 anos, muitos episódios depressivos repetidos, histórico familiar de bipolaridade, sintomas psicóticos e mania após uso de antidepressivo.",
        ],
      },
      {
        h: "Suspeito que posso ter bipolaridade. O que fazer?",
        steps: [
          "Procure um(a) psiquiatra. Pelo SUS, o caminho começa na UBS (Unidade Básica de Saúde) ou no CAPS da sua cidade.",
          "Antes da consulta, anote o que lembrar: períodos em que dormiu muito menos sem sentir cansaço, momentos de energia excepcional, fases de tristeza ou falta de interesse, gastos impulsivos e mudanças na produtividade.",
          "Liste os medicamentos que usa ou já usou, e conte sobre uso de álcool e outras substâncias.",
          "Converse com a família: pergunte sobre parentes com depressão, bipolaridade ou outros transtornos.",
          "Se quiser, peça a alguém próximo para contar o que percebeu — muitas vezes outras pessoas notam mudanças que nós mesmos não notamos.",
          "Use o Diário de humor deste site para registrar sono, energia e humor e leve os registros para a consulta.",
        ],
      },
      {
        note: {
          tone: "info",
          title: "Sobre testes e questionários",
          text: "Questionários de rastreamento existem, mas têm limitações importantes e servem apenas para sinalizar que vale a pena investigar. Este site não oferece testes de diagnóstico: nenhum teste on-line consegue identificar ou descartar bipolaridade.",
        },
      },
    ],
    refs: ["nimh", "canmat", "ms-pcdt"],
    books: ["bipolar-sem-misterios", "enigma-bipolar", "o-que-voce-precisa-saber-sobre-transtorno-bipolar"],
  },

  // ───────────────────────── CAPÍTULO 5
  {
    slug: "diagnostico-diferencial",
    chapter: 5,
    menuTitle: "Bipolaridade e outras condições",
    title: "Como diferenciar bipolaridade de outras condições?",
    lead: "Vários quadros compartilham sintomas com o transtorno bipolar. Entender as diferenças ajuda a ter conversas melhores com o profissional — mas só a avaliação clínica define o diagnóstico.",
    icon: "diagnostico",
    blocks: [
      {
        h: "Mudanças comuns de humor × episódios bipolares",
        compare: {
          a: {
            title: "Mudanças comuns de humor",
            items: ["Geralmente ligadas a acontecimentos do dia a dia", "Costumam durar minutos ou horas", "Nem sempre alteram o funcionamento habitual", "Fazem parte da experiência humana"],
          },
          b: {
            title: "Episódios bipolares",
            items: ["Podem surgir sem causa externa evidente", "Têm duração e conjunto de sintomas específicos", "Mudam sono, energia, pensamento e comportamento", "Podem trazer prejuízo importante à vida"],
          },
          caption:
            "Comparação didática, não diagnóstica. Um acontecimento pode desencadear um episódio, e ter uma causa externa não exclui bipolaridade.",
        },
      },
      {
        h: "Depressão unipolar",
        p: [
          "É a confusão mais comum. A diferença está na história: no transtorno bipolar houve, em algum momento, mania ou hipomania. Como a hipomania pode passar despercebida, o profissional investiga a vida toda — não só o momento atual.",
        ],
      },
      {
        h: "TDAH",
        p: [
          "Desatenção, inquietação e impulsividade aparecem nos dois quadros. No TDAH, esses sintomas tendem a ser constantes desde a infância; no transtorno bipolar, costumam surgir em episódios, com mudança clara em relação ao padrão habitual. As duas condições também podem coexistir.",
        ],
      },
      {
        h: "Transtorno de personalidade borderline",
        p: [
          "Instabilidade emocional e impulsividade são comuns aos dois. No borderline, as variações tendem a ser rápidas e muito ligadas a situações de relacionamento; no transtorno bipolar, há episódios com duração definida, mudanças no sono e na energia. A distinção exige avaliação cuidadosa.",
        ],
      },
      {
        h: "Transtornos de ansiedade",
        p: [
          "Ansiedade, inquietação e insônia aparecem em ambos, e transtornos de ansiedade frequentemente acompanham a bipolaridade. A presença de ansiedade, sozinha, não indica bipolaridade.",
        ],
      },
      {
        h: "Uso de substâncias e medicamentos",
        p: [
          "Álcool, drogas e alguns medicamentos podem provocar sintomas parecidos com mania ou depressão, durante o uso ou na abstinência. O uso de substâncias também pode coexistir com a bipolaridade e piorar o quadro.",
        ],
      },
      {
        h: "Condições médicas",
        p: [
          "Alterações da tireoide e outras doenças físicas podem imitar ou agravar sintomas de humor. Por isso, exames clínicos fazem parte da investigação.",
        ],
      },
      {
        note: {
          tone: "info",
          title: "Sintomas isolados não definem diagnóstico",
          text: "Irritabilidade, impulsividade, ansiedade ou alterações do sono, isoladamente, não significam que alguém tem transtorno bipolar. O diagnóstico considera o conjunto, a duração, a intensidade e a história de vida.",
        },
      },
    ],
    refs: ["nimh", "msd", "canmat"],
    books: ["enigma-bipolar", "o-que-voce-precisa-saber-sobre-transtorno-bipolar"],
  },

  // ───────────────────────── CAPÍTULO 6
  {
    slug: "tratamento",
    chapter: 6,
    menuTitle: "Tratamento e estabilidade",
    title: "Tratamento e estabilidade",
    lead: "Receber o diagnóstico não significa perder a possibilidade de uma vida estável. O tratamento é individualizado e costuma combinar acompanhamento médico, psicoterapia e cuidados com a rotina.",
    icon: "tratamento",
    blocks: [
      {
        h: "Duas etapas",
        p: [
          "O cuidado costuma ter duas frentes: tratar o episódio atual (de mania, hipomania, depressão ou com características mistas) e, depois, manter a estabilidade, prevenindo novos episódios. Essa fase de manutenção é de longo prazo.",
        ],
      },
      {
        h: "Acompanhamento psiquiátrico",
        p: [
          "O(a) psiquiatra avalia os sintomas, acompanha a evolução e define, de forma individual, se há indicação de medicamentos e quais. As classes mais usadas são os estabilizadores do humor e alguns antipsicóticos; outros medicamentos podem ser associados conforme a avaliação médica. Às vezes é preciso tentar mais de uma opção até encontrar a mais adequada.",
          "Alguns tratamentos exigem exames periódicos de acompanhamento. O médico explica quais e com que frequência.",
        ],
      },
      {
        note: {
          tone: "alert",
          title: "Nunca por conta própria",
          text: "Não interrompa medicamentos, não altere doses e não inicie antidepressivos sem orientação médica. Nas diretrizes científicas, antidepressivos não devem ser usados sozinhos no transtorno bipolar tipo I, porque podem desencadear mania. Efeitos colaterais devem ser relatados ao médico o quanto antes.",
        },
      },
      {
        h: "Psicoeducação",
        p: [
          "Aprender sobre o próprio transtorno é parte do tratamento. A psicoeducação — recomendada como primeira linha na fase de manutenção pelas diretrizes CANMAT/ISBD — ajuda a reconhecer sinais precoces de recaída, entender a importância do tratamento, lidar com o estresse, cuidar do sono e evitar substâncias.",
        ],
      },
      {
        h: "Psicoterapias com evidência",
        list: [
          "Terapia cognitivo-comportamental (TCC): ajuda a identificar padrões de pensamento e comportamento e a desenvolver estratégias para o dia a dia, inclusive para insônia.",
          "Terapia focada na família: envolve familiares na compreensão do transtorno e na comunicação.",
          "Terapia interpessoal e de ritmo social: trabalha a regularidade da rotina — horários de sono, refeições e atividades — e os relacionamentos.",
          "Grupos e apoio entre pares: troca de experiências com pessoas que vivem situações parecidas.",
        ],
      },
      {
        h: "Rotina e autocuidado",
        list: [
          "Manter horários regulares de sono, refeições e atividades.",
          "Fazer atividade física regularmente.",
          "Evitar álcool e outras drogas.",
          "Registrar o humor em um diário ou gráfico de vida.",
          "Comparecer às consultas e manter o tratamento mesmo quando estiver bem.",
          "Contar com o apoio de familiares e amigos.",
        ],
      },
      {
        h: "Outros tratamentos",
        p: [
          "Em situações específicas, a equipe pode indicar outros tratamentos, como a eletroconvulsoterapia (em casos graves ou que não responderam a outras opções), a estimulação magnética transcraniana ou a fototerapia para piora sazonal da depressão. Abordagens complementares, como suplementos ou ioga, não têm aprovação específica para bipolaridade e devem ser discutidas com o médico.",
        ],
      },
      {
        h: "No SUS",
        p: [
          "O cuidado na rede pública é compartilhado entre a Atenção Básica (UBS), os CAPS e, quando necessário, leitos hospitalares. O Protocolo do Ministério da Saúde orienta o tratamento do transtorno bipolar tipo I.",
        ],
      },
    ],
    refs: ["nimh", "canmat", "ms-pcdt"],
    books: ["aprendendo-a-viver-com-o-transtorno-bipolar", "bipolar-sem-misterios", "o-que-voce-precisa-saber-sobre-transtorno-bipolar"],
  },

  // ───────────────────────── CAPÍTULO 7
  {
    slug: "sinais-de-alerta",
    chapter: 7,
    menuTitle: "Sinais de alerta",
    title: "Como reconhecer sinais de alerta",
    lead: "Saber quando procurar ajuda — e onde — pode fazer toda a diferença. Esta página reúne os sinais que pedem atenção e os canais de atendimento no Brasil.",
    icon: "diagnostico",
    blocks: [
      {
        h: "Procure atendimento imediatamente se houver",
        list: [
          "Pensamentos suicidas ou intenção de se machucar.",
          "Comportamentos que coloquem a própria vida ou a de outras pessoas em risco.",
          "Perda importante de contato com a realidade, alucinações ou delírios.",
          "Agitação intensa, agressividade ou incapacidade de cuidar de si.",
        ],
      },
      {
        h: "Sinais de piora que pedem contato com a equipe de saúde",
        list: [
          "Dormir muito menos que o habitual sem sentir cansaço — ou, ao contrário, dormir muito e não conseguir sair da cama.",
          "Aceleração do pensamento, da fala e dos gastos.",
          "Isolamento, desesperança ou perda de interesse por vários dias.",
          "Interromper o tratamento ou faltar às consultas.",
          "Aumento do uso de álcool ou outras substâncias.",
        ],
      },
      {
        h: "Sinais de alerta para suicídio",
        p: [
          "O Ministério da Saúde orienta que esses sinais não sejam lidos isoladamente, mas merecem atenção especial quando aparecem juntos: falar sobre morte, desesperança, culpa ou baixa autoestima; expressar ideias ou intenção de suicídio; isolar-se de pessoas e atividades; mudanças de comportamento que persistem ou pioram.",
          "Se você percebe esses sinais em alguém, pergunte com cuidado como a pessoa está, escute sem julgar, não a deixe sozinha se houver risco imediato e ajude a buscar atendimento.",
        ],
      },
      {
        note: {
          tone: "info",
          title: "Apoio emocional não é atendimento de emergência",
          text: "O CVV (188) oferece apoio emocional gratuito, sigiloso e 24 horas — por telefone, chat ou e-mail em cvv.org.br. Em situações de risco à vida, ligue para o SAMU (192) ou vá à UPA ou pronto-socorro mais próximo.",
        },
      },
    ],
    refs: ["ms-suicidio", "nimh", "ms-pcdt"],
    books: ["aprendendo-a-viver-com-o-transtorno-bipolar"],
  },

  // ───────────────────────── CAPÍTULO 8
  {
    slug: "vivendo-com-bipolaridade",
    chapter: 8,
    menuTitle: "Vivendo com transtorno bipolar",
    title: "Vivendo com transtorno bipolar",
    lead: "Cada pessoa tem sua história. Este capítulo reúne caminhos que ajudam a construir uma vida com mais estabilidade, autonomia e apoio.",
    icon: "familia",
    blocks: [
      {
        h: "Autoconhecimento e sinais pessoais",
        p: [
          "Com o tempo, muitas pessoas aprendem a reconhecer seus próprios sinais de alerta — os “primeiros avisos” de que um episódio pode estar começando: uma mudança no sono, mais irritação, gastos fora do comum, vontade de se isolar. Esses sinais são diferentes para cada um.",
          "Anotar esses sinais e combinar com a equipe de saúde e com pessoas de confiança o que fazer quando eles aparecem é uma das estratégias mais úteis da psicoeducação.",
        ],
      },
      {
        h: "Rotina",
        p: [
          "Horários regulares para dormir, acordar, comer e realizar atividades ajudam a proteger a estabilidade. Noites mal dormidas, viagens com fuso horário, plantões e excesso de estímulos merecem atenção especial.",
        ],
      },
      {
        h: "Família e relacionamentos",
        p: [
          "O apoio de quem está por perto faz diferença. Familiares e parceiros podem oferecer escuta, paciência e encorajamento, ajudar em tarefas práticas — como ir às consultas — e observar mudanças de humor e possíveis gatilhos.",
          "Conversar abertamente, sem culpa e sem rótulos, fortalece a relação. Quem cuida também precisa cuidar de si: buscar informação, apoio e momentos de descanso.",
        ],
      },
      {
        h: "Trabalho e estudos",
        p: [
          "Muitas pessoas com bipolaridade trabalham e estudam normalmente. Em alguns momentos, pode ser necessário ajustar a carga de tarefas, os horários ou se afastar temporariamente por orientação médica. Decidir contar ou não sobre o diagnóstico no ambiente profissional é uma escolha pessoal.",
        ],
      },
      {
        h: "Vida social",
        p: [
          "Manter vínculos e atividades prazerosas é parte do cuidado. Grupos de apoio e associações de pacientes e familiares também podem ser uma fonte de acolhimento e troca.",
        ],
      },
      {
        h: "Preconceito e estigma",
        p: [
          "Expressões como “fulano é bipolar” para falar de alguém de humor difícil reforçam estigmas. Bipolaridade não define o caráter de ninguém, não significa ter duas personalidades e não faz todas as pessoas agirem da mesma forma. Cada pessoa vive o transtorno de um jeito único.",
        ],
      },
      {
        h: "Construindo uma rede de apoio",
        list: [
          "Profissionais de saúde que acompanham você.",
          "Duas ou três pessoas de confiança que conheçam seus sinais de alerta.",
          "Um plano combinado para momentos de crise, com contatos e serviços de saúde.",
          "Grupos de apoio, presenciais ou on-line.",
        ],
      },
    ],
    refs: ["nimh", "ms-pcdt"],
    books: ["uma-mente-inquieta", "aprendendo-a-viver-com-o-transtorno-bipolar", "bipolar-sem-misterios"],
  },
];

/** Capítulo 9 é a ferramenta interativa (página própria). */
export const diaryChapter = {
  slug: "diario-de-humor",
  chapter: 9,
  menuTitle: "Diário de humor",
  title: "Diário de humor",
  lead: "Por que registrar humor, sono e energia ajuda — e como usar o medidor de humor anônimo da comunidade.",
  refs: ["nimh", "ms-pcdt"] as RefId[],
  books: ["aprendendo-a-viver-com-o-transtorno-bipolar", "bipolar-sem-misterios"],
};

export const chapters = guide.filter((g) => !g.parent);

/** Ordem de leitura do guia (para "anterior / próximo"). */
export const readingOrder: { slug: string; title: string }[] = [
  ...guide.map((g) => ({ slug: g.slug, title: g.parent ? g.menuTitle : g.title })),
  { slug: diaryChapter.slug, title: diaryChapter.title },
];

export function getGuidePage(slug: string) {
  return guide.find((g) => g.slug === slug);
}

export function childrenOf(slug: string) {
  return guide.filter((g) => g.parent === slug);
}
