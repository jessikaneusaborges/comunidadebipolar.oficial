import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BookCover from "@/components/BookCover";
import AffiliateButton from "@/components/AffiliateButton";
import BookCard from "@/components/BookCard";
import { CheckIcon, ThemeIcon } from "@/components/Icons";
import { authorLine, books, coverUrl, getBook, themeLabel } from "@/lib/books";
import { affiliateNotice, healthNotice, site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return books.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) return {};
  const title = `${book.title} — ${authorLine(book)}`;
  return {
    title,
    description: book.short,
    alternates: { canonical: `/livros/${book.slug}/` },
    openGraph: { type: "book", title, description: book.short, url: `/livros/${book.slug}/`, images: [{ url: coverUrl(book) }] },
  };
}

export default async function BookPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) notFound();

  const others = books.filter((b) => b.slug !== book.slug).slice(0, 3);
  const ed = book.edition;
  const details = [
    ["Autoria", authorLine(book)],
    ["Editora", ed.publisher],
    ["Ano", ed.year],
    ["Páginas", ed.pages],
    ["Tradução", ed.translator],
    ["Formato", ed.format],
  ].filter(([, v]) => v) as [string, string][];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: book.subtitle ? `${book.title}: ${book.subtitle}` : book.title,
    author: book.authors.map((a) => ({ "@type": "Person", name: a })),
    publisher: ed.publisher ? { "@type": "Organization", name: ed.publisher } : undefined,
    isbn: book.asin,
    numberOfPages: ed.pages ? Number(ed.pages) : undefined,
    inLanguage: "pt-BR",
    image: coverUrl(book).startsWith("/") ? `${site.url}${coverUrl(book)}` : coverUrl(book),
    description: book.short,
    url: `${site.url}/livros/${book.slug}/`,
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Destaque */}
      <section className="bg-sand-200">
        <div className="mx-auto max-w-[1280px] px-6 pb-14 pt-6 sm:px-8 lg:px-12 lg:pb-20">
          <nav aria-label="Você está em" className="text-[11px] uppercase tracking-[0.16em] text-ink-mute">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="hover:text-ink">Início</Link></li>
              <li aria-hidden>·</li>
              <li><Link href="/biblioteca/" className="hover:text-ink">Biblioteca</Link></li>
              <li aria-hidden>·</li>
              <li className="text-ink-soft" aria-current="page">{book.title}</li>
            </ol>
          </nav>

          <div className="mt-8 grid items-center gap-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div className="flex items-center justify-center bg-sand-100 px-8 py-12 sm:py-16">
              <div className="w-[52%] max-w-[230px]">
                <BookCover book={book} priority />
              </div>
            </div>
            <div>
              <p className="label">{book.category}</p>
              <h1 className="mt-4 font-display text-[40px] font-medium leading-[1.04] text-ink sm:text-[54px]">{book.title}</h1>
              {book.subtitle && <p className="mt-3 font-display text-[22px] italic leading-snug text-ink-soft">{book.subtitle}</p>}
              <p className="mt-4 text-[14px] text-ink-soft">por {authorLine(book)}</p>
              <span className="rule mt-6" />
              <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-ink-soft">{book.short}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {book.themes.map((t) => (
                  <li key={t}>
                    <Link href={`/biblioteca/?tema=${t}`} className="inline-flex min-h-[36px] items-center gap-2 border border-line bg-sand-50 px-3 text-[12.5px] text-ink-soft hover:border-wine hover:text-ink">
                      <ThemeIcon id={t} className="h-4 w-4 text-wine" /> {themeLabel(t)}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
                <AffiliateButton book={book} placement="pagina_livro_topo" />
                <span className="text-[12.5px] italic text-ink-mute">Abre a página do livro na Amazon em nova aba.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conteúdo */}
      <section className="bg-sand-50">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-6 py-16 sm:px-8 lg:grid-cols-[minmax(0,1fr)_330px] lg:gap-16 lg:px-12 lg:py-20">
          <div className="min-w-0">
            <p className="label">Sinopse</p>
            <h2 className="mt-3 font-display text-[36px] font-medium text-ink">Sobre o livro</h2>
            <span className="rule mt-5" />
            {book.synopsis.map((p, i) => (
              <p key={i} className="mt-5 text-[16px] leading-[1.85] text-ink-soft">{p}</p>
            ))}

            <blockquote className="mt-12 border-y border-line py-8">
              <p className="label">Apresentação</p>
              <p className="mt-4 font-display text-[26px] italic leading-snug text-ink">{book.presentation}</p>
            </blockquote>

            <div className="mt-12 grid gap-12 md:grid-cols-2">
              <div>
                <h2 className="font-display text-[30px] font-medium text-ink">Principais temas</h2>
                <span className="rule mt-4" />
                <ul className="mt-6 space-y-4">
                  {book.topics.map((t) => (
                    <li key={t} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft">
                      <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-wine" /> {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-display text-[30px] font-medium text-ink">Para quem é indicado</h2>
                <span className="rule mt-4" />
                <ul className="mt-6 space-y-4">
                  {book.audience.map((a) => (
                    <li key={a} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft">
                      <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-wine" /> {a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-6 lg:self-start">
            <div className="border border-line bg-sand-100 p-7">
              <p className="label">Dados da edição</p>
              <dl className="mt-5 divide-y divide-line text-[14px]">
                {details.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[92px_1fr] gap-3 py-3">
                    <dt className="text-ink-mute">{k}</dt>
                    <dd className="text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-[12px] italic leading-relaxed text-ink-mute">
                Preço, disponibilidade e formatos são definidos pela Amazon e podem mudar.
              </p>
            </div>
            <div className="bg-wine px-7 py-9 text-center text-white">
              <p className="font-display text-[28px] leading-tight">Quer conhecer este livro?</p>
              <span className="mx-auto mt-4 block h-px w-10 bg-white/40" />
              <p className="mt-4 text-[13.5px] leading-relaxed text-white/85">Veja edição, formatos e avaliações na Amazon.</p>
              <AffiliateButton book={book} placement="pagina_livro_lateral" variant="light" className="mt-6 w-full" />
            </div>
          </aside>
        </div>
      </section>

      <div className="bg-sand-100">
        <div className="mx-auto grid max-w-[1280px] gap-4 px-6 py-8 text-[13px] leading-relaxed text-ink-mute sm:px-8 md:grid-cols-2 lg:px-12">
          <p><span className="text-ink-soft">Aviso de afiliados:</span> {affiliateNotice}</p>
          <p><span className="text-ink-soft">Aviso de saúde:</span> {healthNotice}</p>
        </div>
      </div>

      <section className="bg-sand-50" aria-labelledby="outros">
        <div className="mx-auto max-w-[1280px] px-6 py-16 sm:px-8 lg:px-12 lg:py-20">
          <div className="text-center">
            <p className="label">Continue lendo</p>
            <h2 id="outros" className="mt-3 font-display text-[36px] font-medium text-ink sm:text-[42px]">Outros livros da biblioteca</h2>
            <span className="rule mx-auto mt-5" />
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((b) => (
              <BookCard key={b.slug} book={b} placement="card_relacionados" />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/biblioteca/" className="btn-line">Ver toda a biblioteca</Link>
          </div>
        </div>
      </section>
    </article>
  );
}
