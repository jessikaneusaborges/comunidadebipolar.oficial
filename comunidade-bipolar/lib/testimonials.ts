// ============================================================
//  AVALIAÇÕES DA COMUNIDADE
//  Publique SOMENTE avaliações reais, recebidas pelo formulário
//  ou por e-mail, com autorização por escrito para publicar.
//  Nunca escreva avaliações em nome de outras pessoas.
// ============================================================

export type Testimonial = {
  text: string; // texto enviado pela pessoa (pode revisar só ortografia)
  name: string; // como a pessoa pediu para aparecer: "Anônima", "Ana, SP"...
  avatar: "a" | "b" | "c"; // desenho de linha usado no cartão
  receivedOn: string; // data em que a avaliação chegou (AAAA-MM-DD)
};

export const testimonials: Testimonial[] = [];
