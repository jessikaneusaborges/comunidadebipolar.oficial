import Link from "next/link";
import type { Book } from "@/lib/books";
import { authorLine } from "@/lib/books";
import BookCover from "./BookCover";
import AffiliateButton from "./AffiliateButton";

export default function BookCard({ book, placement = "card_biblioteca" }: { book: Book; placement?: string }) {
  const href = `/livros/${book.slug}/`;
  return (
    <article className="group flex h-full flex-col border border-line/80 bg-sand-50">
      <Link href={href} tabIndex={-1} aria-hidden className="flex aspect-[16/11] items-center justify-center bg-sand-200 sm:aspect-[5/4]">
        <div className="w-[30%] transition-transform duration-500 ease-out group-hover:-translate-y-1 sm:w-[36%]">
          <BookCover book={book} />
        </div>
      </Link>
      <div className="flex flex-1 flex-col px-6 pb-6 pt-5">
        <p className="label !text-[10px]">{book.category}</p>
        <h3 className="mt-2 font-display text-[24px] leading-[1.15] text-ink">
          <Link href={href} className="transition-colors hover:text-wine-dark">{book.title}</Link>
        </h3>
        <p className="mt-2 text-[13px] italic text-ink-mute">{authorLine(book)}</p>
        <span className="rule mt-4" />
        <p className="mt-4 text-[14px] leading-relaxed text-ink-soft">{book.short}</p>
        <div className="mt-auto flex flex-col gap-1 pt-6">
          <AffiliateButton book={book} placement={placement} className="w-full" />
          <Link href={href} className="inline-flex min-h-[42px] items-center justify-center text-[12px] uppercase tracking-[0.18em] text-ink-soft underline-offset-4 hover:text-ink hover:underline">
            Ver detalhes
          </Link>
        </div>
      </div>
    </article>
  );
}
