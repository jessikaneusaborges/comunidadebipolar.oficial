import Link from "next/link";
import { chapters, childrenOf, diaryChapter } from "@/lib/guide";

export default function GuideNav({ current }: { current: string }) {
  const items = [...chapters.map((c) => ({ slug: c.slug, n: c.chapter, t: c.menuTitle, kids: childrenOf(c.slug) })), { slug: diaryChapter.slug, n: 9, t: diaryChapter.menuTitle, kids: [] }];
  const list = (
    <ol className="space-y-0.5">
      {items.map((c) => {
        const open = c.slug === current || c.kids.some((k) => k.slug === current);
        return (
          <li key={c.slug}>
            <Link
              href={`/guia/${c.slug}/`}
              aria-current={c.slug === current ? "page" : undefined}
              className={`grid grid-cols-[26px_1fr] py-2 text-[14px] leading-snug transition-colors ${c.slug === current ? "text-ink" : "text-ink-soft hover:text-ink"}`}
            >
              <span className={`font-display text-[16px] ${open ? "text-wine-dark" : "text-ink-mute"}`}>{c.n}</span>
              <span className={c.slug === current ? "underline decoration-wine underline-offset-4" : ""}>{c.t}</span>
            </Link>
            {open && c.kids.length > 0 && (
              <ul className="mb-2 ml-[26px] border-l border-line pl-3">
                {c.kids.map((k) => (
                  <li key={k.slug}>
                    <Link
                      href={`/guia/${k.slug}/`}
                      aria-current={k.slug === current ? "page" : undefined}
                      className={`block py-1.5 text-[13px] ${k.slug === current ? "text-ink underline decoration-wine underline-offset-4" : "text-ink-mute hover:text-ink"}`}
                    >
                      {k.menuTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        );
      })}
    </ol>
  );
  return (
    <>
      <details className="border border-line bg-sand-100 lg:hidden">
        <summary className="flex min-h-[52px] cursor-pointer items-center justify-between px-5 text-[12px] uppercase tracking-[0.18em] text-ink">
          Capítulos do guia <span aria-hidden>+</span>
        </summary>
        <div className="border-t border-line px-5 py-3">{list}</div>
      </details>
      <nav aria-label="Capítulos do guia" className="hidden lg:block">
        <p className="label mb-3">Capítulos</p>
        {list}
        <Link href="/guia/" className="mt-5 inline-block text-[12px] uppercase tracking-[0.16em] text-ink-mute hover:text-ink">← Visão geral do guia</Link>
      </nav>
    </>
  );
}
