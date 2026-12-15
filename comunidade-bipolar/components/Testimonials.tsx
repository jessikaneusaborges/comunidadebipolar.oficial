import { testimonials } from "@/lib/testimonials";
import LineAvatar from "./LineAvatar";
import ReviewForm from "./ReviewForm";

const Quote = () => (
  <svg viewBox="0 0 64 48" className="h-11 w-14 text-[#E0A15E]" aria-hidden>
    <path d="M26 6C14 8 6 18 6 30c0 7 5 12 11 12s10-4 10-10-4-10-10-10c-1 0-2 0-3 .3C15 16 20 11 27 9z M58 6C46 8 38 18 38 30c0 7 5 12 11 12s10-4 10-10-4-10-10-10c-1 0-2 0-3 .3C47 16 52 11 59 9z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
  </svg>
);

export default function Testimonials() {
  return (
    <section className="bg-[#2E2A47] text-white" aria-labelledby="avaliacoes">
      <div className="mx-auto max-w-[1280px] px-6 py-16 sm:px-8 lg:px-12 lg:py-20">
        <p className="text-[11px] uppercase tracking-label text-white/60">Avaliações</p>
        <h2 id="avaliacoes" className="mt-3 font-display text-[38px] font-medium leading-tight sm:text-[46px]">
          O que a comunidade <em className="italic text-[#E0A15E]">diz</em>
        </h2>

        {testimonials.length > 0 ? (
          <ul className="mt-10 space-y-12">
            {testimonials.map((t) => (
              <li key={t.text} className="grid items-center gap-6 sm:grid-cols-[160px_1fr] sm:gap-10">
                <LineAvatar variant={t.avatar} className="mx-auto h-32 w-32 text-white/85 sm:h-40 sm:w-40" />
                <figure>
                  <Quote />
                  <blockquote className="mt-3 text-[19px] font-medium leading-relaxed sm:text-[22px]">{t.text}</blockquote>
                  <figcaption className="mt-4 text-[15px] text-white/80">{t.name}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-10 grid items-center gap-6 sm:grid-cols-[160px_1fr] sm:gap-10">
            <LineAvatar variant="c" className="mx-auto h-32 w-32 text-white/60 sm:h-40 sm:w-40" />
            <div>
              <Quote />
              <p className="mt-3 text-[20px] font-medium leading-relaxed sm:text-[24px]">
                A comunidade está começando. As primeiras avaliações de quem usa o Medidor, o Guia e a rede de apoio vão aparecer aqui.
              </p>
              <p className="mt-4 text-[14.5px] text-white/70">Publicamos apenas avaliações reais, enviadas com autorização.</p>
            </div>
          </div>
        )}

        <div className="mt-12 rounded-[16px] border border-white/15 bg-white/5 p-6 sm:p-8">
          <h3 className="font-display text-[28px] font-medium">Deixe sua avaliação</h3>
          <p className="mt-1 text-[14px] text-white/70">Conte como a comunidade ajudou você. Você pode aparecer como anônima(o).</p>
          <div className="mt-5" id="avaliacao-root" data-mount="avaliacao">
            <ReviewForm dark />
          </div>
        </div>
      </div>
    </section>
  );
}
