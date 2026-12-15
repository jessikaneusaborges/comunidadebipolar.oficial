import Link from "next/link";
import BookCover from "@/components/BookCover";
import StoryForm from "@/components/StoryForm";
import HelpStrip from "@/components/guide/HelpStrip";
import Testimonials from "@/components/Testimonials";
import { ArrowRight, BookIcon, BrainIcon, CheckIcon, HeartIcon, SproutIcon, ThemeIcon, UserIcon } from "@/components/Icons";
import { books } from "@/lib/books";
import { asset, site } from "@/lib/site";

const features = [
  { icon: SproutIcon, title: "Medidor de humor", text: "anônimo e gratuito", href: "/medidor-de-humor/" },
  { icon: BrainIcon, title: "Guia completo", text: "baseado em ciência", href: "/guia/" },
  { icon: UserIcon, title: "Profissionais", text: "com registro verificado", href: "/profissionais/" },
  { icon: HeartIcon, title: "Apoio para", text: "pacientes e famílias", href: "/guia/vivendo-com-bipolaridade/" },
];

const helps = [
  { icon: "entender" as const, t: "Entender o transtorno", d: "O que é, tipos, mania, hipomania, depressão e estabilidade — em linguagem clara.", href: "/guia/o-que-e/", cta: "Ler o guia" },
  { icon: "tratamento" as const, t: "Acompanhar seu humor", d: "Registre em menos de um minuto e veja seus gráficos de humor, sono e energia.", href: "/medidor-de-humor/", cta: "Abrir o medidor" },
  { icon: "diagnostico" as const, t: "Encontrar profissionais", d: "Psiquiatras, psicólogos, SUS e grupos de apoio — e como verificar cada um.", href: "/profissionais/", cta: "Ver profissionais" },
  { icon: "guias" as const, t: "Reconhecer sinais de alerta", d: "Quando procurar ajuda com urgência e onde encontrar atendimento no Brasil.", href: "/guia/sinais-de-alerta/", cta: "Ver sinais" },
  { icon: "familia" as const, t: "Apoiar quem você ama", d: "Caminhos para famílias, parceiros e amigos ajudarem sem se esquecer de si.", href: "/guia/vivendo-com-bipolaridade/", cta: "Saiba como" },
  { icon: "relatos" as const, t: "Ler e aprender", d: "Livros escritos por especialistas e relatos de quem vive o transtorno.", href: "/biblioteca/", cta: "Ver livros" },
];

const audience = [
  "Pessoas que receberam o diagnóstico — ou desconfiam que algo não vai bem",
  "Familiares, parceiros e amigos que querem apoiar",
  "Quem busca informação confiável, longe dos mitos",
  "Profissionais que querem somar à rede de cuidado",
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="overflow-hidden bg-sand-50">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-6 pb-14 pt-10 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:px-12 lg:py-16">
          <div>
            <p className="label">Comunidade Bipolar</p>
            <span className="rule mt-3" />
            <h1 className="mt-5 font-display text-[46px] font-medium leading-[0.98] text-ink sm:text-[62px] xl:text-[74px]">
              Além do diagnóstico, existe <em className="font-medium italic text-wine">uma história</em>.
            </h1>
            <p className="mt-6 max-w-[560px] text-[17px] leading-relaxed text-ink sm:text-[19px]">
              Uma comunidade para entender, acompanhar e <span className="text-wine">viver melhor</span> com o transtorno bipolar — com
              informação confiável, ferramentas gratuitas e acolhimento.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/medidor-de-humor/" className="btn-wine">
                Registrar meu humor <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/guia/" className="btn-line">Entender a bipolaridade</Link>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[400px] lg:max-w-[420px]">
            <span className="absolute -right-3 -top-3 h-full w-full rounded-[28px] border border-wine/40" aria-hidden />
            <picture>
              <source srcSet={asset("/images/capa-comunidade.webp")} type="image/webp" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset("/images/capa-comunidade.jpg")}
                alt="Colagem de uma mulher olhando para cima, com ideias, música, viagens, livros e emoções saindo da cabeça"
                width={539}
                height={809}
                className="relative block h-auto w-full rounded-[28px] shadow-[0_30px_60px_-30px_rgba(54,58,43,0.55)]"
                fetchPriority="high"
              />
            </picture>
          </div>
        </div>
      </section>

      {/* FAIXA */}
      <section className="border-y border-line/70 bg-sand-100">
        <ul className="mx-auto grid max-w-[1280px] grid-cols-2 gap-y-6 px-4 py-7 sm:px-8 lg:grid-cols-4 lg:px-12">
          {features.map(({ icon: Icon, title, text, href }, i) => (
            <li key={title} className={`flex items-center justify-center ${i > 0 ? "lg:border-l lg:border-wine/30" : ""} ${i % 2 ? "border-l border-wine/30" : ""}`}>
              <Link href={href} className="flex items-center gap-3 px-3 text-center hover:text-wine sm:gap-4">
                <Icon className="h-9 w-9 shrink-0 text-wine sm:h-10 sm:w-10" />
                <span className="text-[13.5px] leading-snug text-ink sm:text-[15px]">
                  {title}
                  <br />
                  {text}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* COMO A COMUNIDADE AJUDA */}
      <section className="bg-sand-50" aria-labelledby="ajuda">
        <div className="mx-auto max-w-[1280px] px-6 py-16 sm:px-8 lg:px-12 lg:py-20">
          <div className="max-w-2xl">
            <p className="label">Como a comunidade ajuda</p>
            <span className="rule mt-3" />
            <h2 id="ajuda" className="mt-5 font-display text-[40px] font-medium leading-[1.05] text-ink sm:text-[50px]">
              Tudo o que você encontra <em className="italic text-wine">aqui</em>
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-ink-soft">
              Informação, ferramentas e pessoas para ajudar em cada fase — do primeiro sinal de que algo mudou à construção de uma vida com mais
              estabilidade.
            </p>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {helps.map((h) => (
              <li key={h.t}>
                <Link href={h.href} className="group flex h-full flex-col rounded-[16px] border border-line bg-white/70 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-wine/40 hover:shadow-[0_20px_40px_-28px_rgba(54,58,43,0.6)]">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-sand-200">
                    <ThemeIcon id={h.icon} className="h-8 w-8 text-wine" />
                  </span>
                  <span className="mt-5 font-display text-[27px] font-medium leading-tight text-ink">{h.t}</span>
                  <span className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">{h.d}</span>
                  <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[12px] uppercase tracking-[0.14em] text-wine">
                    {h.cta} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* MEDIDOR */}
      <section className="bg-sand-200" aria-labelledby="medidor-home">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-6 py-16 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-20">
          <div>
            <p className="label">Meu humor</p>
            <span className="rule mt-3" />
            <h2 id="medidor-home" className="mt-5 font-display text-[40px] font-medium leading-[1.05] text-ink sm:text-[48px]">
              Acompanhe seu humor em <em className="italic text-wine">três passos</em>
            </h2>
            <ol className="mt-6 space-y-4">
              {[
                ["Registre", "Como está seu humor, sua energia e seu sono — em menos de um minuto."],
                ["Veja seus gráficos", "Humor dia a dia, sono e energia, e como foram suas semanas."],
                ["Leve ao médico, se quiser", "Imprima, salve em PDF ou envie o relatório pelo WhatsApp."],
              ].map(([t, d], i) => (
                <li key={t} className="grid grid-cols-[40px_1fr] gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-wine font-display text-[18px] text-white">{i + 1}</span>
                  <span className="text-[15px] leading-relaxed text-ink-soft">
                    <span className="block text-[17px] text-ink">{t}</span>
                    {d}
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-6 flex items-start gap-2 rounded-[12px] bg-white/70 px-4 py-3 text-[14px] leading-relaxed text-ink">
              <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-wine" />
              100% anônimo: sem cadastro e sem nome. Seus registros ficam só no seu aparelho — e você decide se compartilha com seu médico.
            </p>
            <Link href="/medidor-de-humor/" className="btn-wine mt-8">
              Registrar meu humor <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="rounded-[20px] border border-line bg-sand-50 p-6 shadow-[0_30px_60px_-40px_rgba(54,58,43,0.7)] sm:p-8" aria-hidden>
            <p className="label text-center">Como você está?</p>
            <ul className="mt-5 space-y-2">
              {[
                ["Muito acelerado", "#B5683F"],
                ["Acelerado", "#D29A6C"],
                ["Um pouco acelerado", "#E2C29F"],
                ["Estável", "#9DA584"],
                ["Um pouco para baixo", "#AEB9CC"],
                ["Para baixo", "#7B8CAA"],
                ["Muito para baixo", "#55688A"],
              ].map(([l, c]) => (
                <li
                  key={l}
                  className={`flex items-center gap-3 rounded-[12px] border px-4 py-3 text-[15px] ${l === "Estável" ? "border-ink bg-white text-ink" : "border-line bg-white/60 text-ink-soft"}`}
                >
                  <span className="h-5 w-5 rounded-full" style={{ background: c }} />
                  {l}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* GUIA */}
      <section className="bg-sand-50" aria-labelledby="guia-home">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-6 py-16 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:px-12 lg:py-20">
          <div>
            <p className="label">Guia educativo</p>
            <span className="rule mt-3" />
            <h2 id="guia-home" className="mt-5 font-display text-[40px] font-medium leading-[1.05] text-ink sm:text-[48px]">
              Entenda o <em className="italic text-wine">transtorno bipolar</em>
            </h2>
            <p className="mt-5 max-w-md text-[15.5px] leading-relaxed text-ink-soft">
              Desconfia que pode ser bipolaridade ou acabou de receber o diagnóstico? Nove capítulos com informação baseada em evidências
              científicas, com clareza e acolhimento.
            </p>
            <p className="mt-3 max-w-md text-[13.5px] italic leading-relaxed text-ink-mute">O guia não faz diagnósticos: ele ajuda a entender e a saber quando procurar um(a) psiquiatra.</p>
            <Link href="/guia/" className="btn-wine mt-8">Abrir o guia</Link>
          </div>
          <ul className="grid gap-px self-start overflow-hidden rounded-[16px] border border-line bg-line sm:grid-cols-2">
            {[
              ["/guia/o-que-e/", "O que é transtorno bipolar", "Definição, causas e o que não é bipolaridade."],
              ["/guia/episodios/", "Mania, hipomania e depressão", "Como cada episódio pode aparecer no dia a dia."],
              ["/guia/diagnostico/", "Como é feito o diagnóstico", "E o que fazer se você suspeita de bipolaridade."],
              ["/guia/tratamento/", "Tratamento e estabilidade", "Acompanhamento, psicoterapia e rotina."],
              ["/guia/sinais-de-alerta/", "Sinais de alerta", "Quando e onde procurar ajuda no Brasil."],
              ["/guia/vivendo-com-bipolaridade/", "Vivendo com bipolaridade", "Família, trabalho, rotina e rede de apoio."],
            ].map(([href, t, d]) => (
              <li key={href}>
                <Link href={href} className="flex h-full flex-col bg-sand-50 p-6 transition-colors hover:bg-sand-100">
                  <span className="font-display text-[22px] font-medium leading-tight text-ink">{t}</span>
                  <span className="mt-2 text-[13.5px] leading-relaxed text-ink-soft">{d}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PROFISSIONAIS */}
      <section className="bg-[#34382A] text-sand" aria-labelledby="prof-home">
        <div className="mx-auto grid max-w-[1280px] items-center gap-8 px-6 py-16 sm:px-8 lg:grid-cols-[1.2fr_1fr] lg:px-12">
          <div>
            <p className="text-[11px] uppercase tracking-label text-sand/70">Profissionais</p>
            <h2 id="prof-home" className="mt-3 font-display text-[38px] font-medium leading-[1.08] text-white sm:text-[46px]">
              Cuidado especializado, <em className="italic text-wine-light">com registro verificado</em>
            </h2>
            <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-sand/80">
              Psiquiatras, psicólogos, médicos que prescrevem cannabis medicinal dentro das regras da Anvisa e práticas integrativas — além do
              caminho pelo SUS e de grupos de apoio. Também explicamos, com base na ciência, o que se sabe sobre cannabis e bipolaridade.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link href="/profissionais/" className="btn bg-sand-50 text-ink hover:bg-white">
              Ver profissionais <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/profissionais/#participar" className="btn border border-white/40 text-white hover:bg-white hover:text-ink">
              Sou profissional
            </Link>
          </div>
        </div>
      </section>

      {/* HISTÓRIAS */}
      <section className="bg-sand-50" aria-labelledby="historias">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-6 py-16 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:px-12 lg:py-20">
          <div>
            <p className="label">Histórias da comunidade</p>
            <span className="rule mt-3" />
            <h2 id="historias" className="mt-5 font-display text-[40px] font-medium leading-[1.05] text-ink sm:text-[48px]">
              Sua história pode <em className="italic text-wine">acolher alguém</em>
            </h2>
            <p className="mt-5 text-[15.5px] leading-relaxed text-ink-soft">
              Como foi receber o diagnóstico? O que ajudou você a encontrar estabilidade? Relatos reais mostram a quem está começando agora que
              existe caminho.
            </p>
            <ul className="mt-5 space-y-2.5 text-[14px] leading-relaxed text-ink-soft">
              {[
                "Cada história é lida pela equipe antes de qualquer publicação.",
                "Você pode publicar como anônimo.",
                "Retiramos nomes e qualquer dado que identifique você ou outras pessoas.",
                "Não publicamos indicações de medicamentos ou doses.",
              ].map((t) => (
                <li key={t} className="flex gap-2.5">
                  <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-wine" />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-[12px] bg-[#F3E6DF] px-4 py-3 text-[13px] leading-relaxed text-ink">
              Este espaço não é um canal de atendimento. Se você precisa de ajuda agora, ligue para o CVV (188) ou para o SAMU (192).
            </p>
          </div>
          <div className="rounded-[16px] border border-line bg-white/70 p-6 sm:p-8" id="historia-root" data-mount="historia">
            <StoryForm />
          </div>
        </div>
      </section>

      <Testimonials />

      {/* PARA QUEM */}
      <section className="grid bg-sand-100 md:grid-cols-2">
        <div className="relative h-[360px] md:h-auto md:min-h-[460px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset("/images/modelo-espelho.jpg")} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_42%]" />
        </div>
        <div className="flex items-center px-6 py-14 sm:px-10 lg:px-16">
          <div className="max-w-md">
            <p className="label">Para quem é a comunidade</p>
            <h2 className="mt-4 font-display text-[36px] font-medium leading-[1.08] text-ink sm:text-[42px]">
              Para quem vive, <em className="italic text-wine">ama e acompanha</em>
            </h2>
            <span className="rule mt-6" />
            <ul className="mt-7 space-y-4">
              {audience.map((a) => (
                <li key={a} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft">
                  <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-wine" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* LIVROS */}
      <section className="bg-sand-50" aria-labelledby="livros-home">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-6 py-16 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12 lg:px-12">
          <div>
            <p className="label">Leituras</p>
            <span className="rule mt-3" />
            <h2 id="livros-home" className="mt-5 font-display text-[36px] font-medium leading-[1.05] text-ink sm:text-[42px]">
              Livros que podem transformar sua <em className="italic text-wine">compreensão</em>
            </h2>
            <Link href="/biblioteca/" className="btn-line mt-7">
              Ver os livros <BookIcon className="h-4 w-4" />
            </Link>
          </div>
          <ul className="-mx-6 flex gap-3 overflow-x-auto px-6 pb-3 sm:mx-0 sm:grid sm:grid-cols-5 sm:overflow-visible sm:px-0">
            {books.map((b) => (
              <li key={b.slug} className="relative w-[130px] shrink-0 sm:w-auto">
                <Link href={`/livros/${b.slug}/`} className="block rounded-[6px] bg-sand-100 p-2.5 shadow-[0_12px_28px_-18px_rgba(54,58,43,0.6)] transition-transform duration-300 hover:-translate-y-1">
                  <BookCover book={b} />
                  <span className="sr-only">{b.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="bg-sand-200">
        <div className="mx-auto grid max-w-[1100px] items-center gap-10 px-6 py-16 sm:px-8 md:grid-cols-[1.4fr_1px_1fr] lg:py-20">
          <div className="text-center">
            <h2 className="font-display text-[38px] font-medium leading-tight text-ink sm:text-[44px]">
              Você faz parte desta <em className="italic text-wine">comunidade</em>
            </h2>
            <span className="rule mx-auto mt-5" />
            <p className="mx-auto mt-5 max-w-sm text-[15px] leading-relaxed text-ink-soft">
              Comece pelo que fizer mais sentido hoje: entender, registrar seu humor ou conversar com alguém.
            </p>
            <Link href="/medidor-de-humor/" className="btn-wine mt-8">Começar agora</Link>
          </div>
          <span className="hidden h-full w-px bg-wine/30 md:block" />
          <div className="border-t border-wine/20 pt-10 text-center md:border-0 md:pt-0">
            <p className="label">Acompanhe no TikTok</p>
            <p className="mt-4 font-display text-[32px] font-medium text-ink">{site.tiktokHandle}</p>
            <p className="mx-auto mt-3 max-w-[240px] text-[13.5px] leading-relaxed text-ink-mute">Conteúdos, conversas e novidades da comunidade.</p>
            <a href={site.tiktokUrl} target="_blank" rel="noopener noreferrer" className="btn-line mt-6">Seguir perfil</a>
          </div>
        </div>
      </section>

      <HelpStrip />
    </>
  );
}
