"use client";

import { useState } from "react";
import type { Book } from "@/lib/books";
import { coverSources } from "@/lib/books";
import { BookIcon } from "./Icons";

type Props = { book: Book; className?: string; priority?: boolean; small?: boolean };

/**
 * Capa original da edição do link (imagem oficial da Amazon pelo ISBN/ASIN).
 * Se a Amazon não tiver a imagem (ela devolve um pixel de 1x1), tenta a próxima
 * fonte da lista e, por último, mostra um espaço reservado.
 */
export default function BookCover({ book, className = "", priority, small }: Props) {
  const sources = coverSources(book);
  const [idx, setIdx] = useState(0);
  const next = () => setIdx((i) => i + 1);

  if (idx >= sources.length) {
    return (
      <div
        className={`flex aspect-[2/3] w-full flex-col items-center justify-center gap-2 border border-dashed border-wine/40 bg-sand-100 px-3 text-center ${className}`}
        role="img"
        aria-label={`Capa de ${book.title} (espaço reservado)`}
      >
        <BookIcon className="h-6 w-6 text-wine" />
        {!small && (
          <>
            <span className="font-display text-[15px] leading-snug text-ink">{book.title}</span>
            <span className="text-[9.5px] uppercase tracking-label text-ink-mute">Capa em breve</span>
          </>
        )}
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      key={sources[idx]}
      src={sources[idx]}
      alt={`Capa do livro ${book.title}`}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={next}
      onLoad={(e) => {
        if (e.currentTarget.naturalWidth < 20) next();
      }}
      className={`block h-auto w-full bg-sand-200 shadow-[0_18px_30px_-16px_rgba(42,41,36,0.55),0_3px_8px_-4px_rgba(42,41,36,0.3)] ${className}`}
    />
  );
}
