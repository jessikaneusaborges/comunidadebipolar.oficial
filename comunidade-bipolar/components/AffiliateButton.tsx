"use client";

import type { Book } from "@/lib/books";
import { track } from "@/lib/track";
import { ExternalIcon } from "./Icons";

type Props = {
  book: Book;
  placement: string; // onde o botão está — aparece no GA4
  label?: string;
  variant?: "wine" | "line" | "light";
  className?: string;
};

export default function AffiliateButton({ book, placement, label = "Conhecer o livro", variant = "wine", className = "" }: Props) {
  const v = { wine: "btn-wine", line: "btn-line", light: "btn bg-sand-50 text-ink hover:bg-white" }[variant];
  return (
    <a
      href={book.affiliateUrl}
      target="_blank"
      rel="noopener noreferrer sponsored nofollow"
      data-book={book.slug}
      onClick={() => track("affiliate_click", { book_slug: book.slug, book_title: book.title, link_url: book.affiliateUrl, placement })}
      className={`${v} ${className}`}
      aria-label={`${label}: ${book.title} (abre a Amazon em nova aba)`}
    >
      {label}
      <ExternalIcon className="h-3.5 w-3.5" />
    </a>
  );
}
