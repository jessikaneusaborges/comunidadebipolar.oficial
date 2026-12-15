// ============================================================
//  CONFIGURAÇÕES GERAIS DO SITE — edite aqui
// ============================================================

export const site = {
  name: "Comunidade Bipolar",
  tagline: "Informação · Acolhimento · Apoio",
  fullName: "Comunidade Bipolar",
  description:
    "Comunidade Bipolar: informação confiável, ferramentas gratuitas e acolhimento para quem vive com transtorno bipolar e para quem está ao lado — guia educativo, medidor de humor anônimo, profissionais e leituras.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.seudominio.com.br").replace(/\/$/, ""),
  locale: "pt_BR",

  // ⚠️ Troque o e-mail pelo seu antes de publicar
  tiktokUrl: "https://www.tiktok.com/@terapiabipolar",
  tiktokHandle: "@terapiabipolar",
  email: "comunidadebipolar.oficial@gmail.com",
};

export const nav = [
  { href: "/", label: "Início" },
  { href: "/medidor-de-humor/", label: "Meu humor" },
  { href: "/guia/", label: "Guia" },
  { href: "/profissionais/", label: "Profissionais" },
  { href: "/biblioteca/", label: "Livros" },
  { href: "/sobre/", label: "Sobre" },
  { href: "/contato/", label: "Contato" },
];

export const affiliateNotice =
  "Este site participa de programas de afiliados. Podemos receber comissões por compras realizadas através dos links indicados, sem custo adicional para você.";

export const healthNotice =
  "O conteúdo deste site é educativo e não substitui avaliação, diagnóstico ou tratamento feitos por profissionais de saúde.";

/** Caminho de arquivo em /public, respeitando um basePath opcional. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;
