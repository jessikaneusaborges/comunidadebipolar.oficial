import Link from "next/link";
import { disclaimer, readingOrder, type RefId } from "@/lib/guide";
import { ThemeIcon } from "../Icons";
import GuideNav from "./GuideNav";
import References from "./References";
import RelatedBooks from "./RelatedBooks";
import HelpStrip from "./HelpStrip";

type Props = {
  slug: string;
  chapter: number;
  parentTitle?: string;
  parentSlug?: string;
  title: string;
  lead: string;
  icon: "entender" | "diagnostico" | "tratamento" | "familia" | "guias" | "relatos";
  refs: RefId[];
  books: string[];
  children: React.ReactNode;
};

export default function GuideShell({ slug, chapter, parentTitle, parentSlug, title, lead, icon, refs, books, children }: Props) {
  const idx = readingOrder.findIndex((r) => r.slug === slug);
  const prev = idx > 0 ? readingOrder[idx - 1] : null;
  const next = idx < readingOrder.length - 1 ? readingOrder[idx + 1] : null;

  return (
    <article>
      <header className="border-b border-line/70 bg-sand-200">
        <div className="mx-auto max-w-[1280px] px-6 pb-12 pt-6 sm:px-8 sm:pb-16 lg:px-12">
          <nav aria-label="Você está em" className="text-[11px] uppercase tracking-[0.16em] text-ink-mute">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/guia/" className="hover:text-ink">Guia</Link></li>
              {parentSlug && (
                <>
                  <li aria-hidden>·</li>
                  <li><Link href={`/guia/${parentSlug}/`} className="hover:text-ink">{parentTitle}</Link></li>
                </>
              )}
            </ol>
          </nav>
          <div className="mt-8 flex items-start gap-5">
            <ThemeIcon id={icon} className="mt-2 hidden h-12 w-12 shrink-0 text-wine sm:block" />
            <div>
              <p className="label">Capítulo {chapter}{parentTitle ? ` · ${parentTitle}` : ""}</p>
              <h1 className="mt-3 max-w-3xl font-display text-[38px] font-medium leading-[1.05] text-ink sm:text-[52px]">{title}</h1>
              <p className="mt-5 max-w-2xl text-[16.5px] leading-relaxed text-ink-soft">{lead}</p>
            </div>
          </div>
        </div>
      </header>

      <div className="bg-sand-50">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-6 py-12 sm:px-8 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-16 lg:px-12 lg:py-16">
          <div className="no-print lg:sticky lg:top-6 lg:self-start">
            <GuideNav current={slug} />
          </div>
          <div className="min-w-0 max-w-[760px]">
            {children}

            <nav aria-label="Continuar no guia" className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2">
              {prev ? (
                <Link href={`/guia/${prev.slug}/`} className="bg-sand-50 p-5 transition-colors hover:bg-sand-100">
                  <span className="text-[11px] uppercase tracking-label text-ink-mute">← Anterior</span>
                  <span className="mt-1 block font-display text-[20px] leading-tight text-ink">{prev.title}</span>
                </Link>
              ) : (
                <span className="hidden bg-sand-50 sm:block" />
              )}
              {next ? (
                <Link href={`/guia/${next.slug}/`} className="bg-sand-50 p-5 text-right transition-colors hover:bg-sand-100">
                  <span className="text-[11px] uppercase tracking-label text-ink-mute">Próximo →</span>
                  <span className="mt-1 block font-display text-[20px] leading-tight text-ink">{next.title}</span>
                </Link>
              ) : (
                <span className="hidden bg-sand-50 sm:block" />
              )}
            </nav>

            <div className="mt-12">
              <References ids={refs} />
            </div>
            <p className="mt-8 border border-line bg-sand-100 px-5 py-4 text-[13px] leading-relaxed text-ink-soft">
              <span className="text-ink">Aviso: </span>
              {disclaimer}
            </p>
          </div>
        </div>
      </div>

      <div className="no-print">
        <RelatedBooks slugs={books} placement={`guia_${slug}`} />
        <HelpStrip compact />
      </div>
    </article>
  );
}
