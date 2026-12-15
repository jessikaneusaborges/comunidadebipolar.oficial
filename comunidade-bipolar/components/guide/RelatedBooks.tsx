import Link from "next/link";
import { authorLine, getBook } from "@/lib/books";
import BookCover from "../BookCover";
import AffiliateButton from "../AffiliateButton";

export default function RelatedBooks({ slugs, placement }: { slugs: string[]; placement: string }) {
  const list = slugs.map(getBook).filter(Boolean);
  if (!list.length) return null;
  return (
    <section aria-labelledby="leituras" className="bg-sand-200">
      <div className="mx-auto max-w-[1280px] px-6 py-14 sm:px-8 lg:px-12">
        <p className="label">Para aprofundar</p>
        <h2 id="leituras" className="mt-3 font-display text-[32px] font-medium text-ink sm:text-[36px]">Leituras recomendadas sobre este tema</h2>
        <span className="rule mt-5" />
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {list.map((b) => (
            <article key={b!.slug} className="grid grid-cols-[84px_1fr] gap-5 border border-line/80 bg-sand-50 p-5">
              <Link href={`/livros/${b!.slug}/`} tabIndex={-1} aria-hidden className="self-start">
                <BookCover book={b!} />
              </Link>
              <div className="flex flex-col">
                <p className="label !text-[9.5px]">{b!.category}</p>
                <h3 className="mt-1.5 font-display text-[20px] leading-tight text-ink">
                  <Link href={`/livros/${b!.slug}/`} className="hover:text-wine-dark">{b!.title}</Link>
                </h3>
                <p className="mt-1 text-[12.5px] italic text-ink-mute">{authorLine(b!)}</p>
                <div className="mt-auto pt-4">
                  <AffiliateButton book={b!} placement={placement} variant="line" className="!min-h-[42px] w-full !px-4 !text-[10.5px]" />
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 text-[12px] leading-relaxed text-ink-mute">
          Indicações editoriais. Os botões levam à Amazon por links de afiliado, sem custo adicional para você.
        </p>
      </div>
    </section>
  );
}
