"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { books, themes, type ThemeId } from "@/lib/books";
import BookCard from "./BookCard";
import { SearchIcon, ThemeIcon } from "./Icons";

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export default function LibraryBrowser() {
  const params = useSearchParams();
  const router = useRouter();
  const initial = params.get("tema") as ThemeId | null;
  const [theme, setTheme] = useState<ThemeId | "todos">(initial && themes.some((t) => t.id === initial) ? initial : "todos");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const nq = norm(q.trim());
    return books.filter((b) => {
      if (theme !== "todos" && !b.themes.includes(theme)) return false;
      if (!nq) return true;
      return norm([b.title, b.subtitle, ...b.authors, b.category, b.short].join(" ")).includes(nq);
    });
  }, [theme, q]);

  const choose = (t: ThemeId | "todos") => {
    setTheme(t);
    router.replace(t === "todos" ? "/biblioteca/" : `/biblioteca/?tema=${t}`, { scroll: false });
  };

  const chip = (active: boolean) =>
    `inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-[2px] border px-4 text-[13px] transition-colors ${
      active ? "border-wine bg-wine text-white" : "border-line bg-sand-50 text-ink-soft hover:border-wine hover:text-ink"
    }`;

  return (
    <div className="mt-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0" role="group" aria-label="Filtrar por tema">
          <button type="button" className={chip(theme === "todos")} aria-pressed={theme === "todos"} onClick={() => choose("todos")}>
            Todos
          </button>
          {themes.map((t) => (
            <button key={t.id} type="button" className={chip(theme === t.id)} aria-pressed={theme === t.id} onClick={() => choose(t.id)}>
              <ThemeIcon id={t.id} className="h-4 w-4" />
              {t.label}
            </button>
          ))}
        </div>
        <label className="relative block md:w-64" id="busca">
          <span className="sr-only">Buscar por título ou autor</span>
          <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-mute" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar título ou autor"
            className="h-[46px] w-full rounded-[2px] border border-line bg-sand-50 pl-10 pr-4 text-[16px] text-ink placeholder:text-ink-mute focus:border-wine focus:outline-none md:text-[14px]"
          />
        </label>
      </div>

      <p className="mt-7 text-[12px] uppercase tracking-[0.18em] text-ink-mute" aria-live="polite">
        {list.length} {list.length === 1 ? "livro encontrado" : "livros encontrados"}
      </p>

      {list.length > 0 ? (
        <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((b) => (
            <BookCard key={b.slug} book={b} placement="card_biblioteca" />
          ))}
        </div>
      ) : (
        <div className="mt-4 border border-dashed border-line bg-sand-100 px-6 py-14 text-center">
          <p className="font-display text-[26px] text-ink">Nenhum livro encontrado</p>
          <button type="button" onClick={() => { setQ(""); choose("todos"); }} className="mt-3 text-[13px] font-medium text-wine-dark underline decoration-wine-light underline-offset-4">
            Ver todos os livros
          </button>
        </div>
      )}
    </div>
  );
}
