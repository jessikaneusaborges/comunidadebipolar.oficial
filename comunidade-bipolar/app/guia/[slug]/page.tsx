import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import GuideShell from "@/components/guide/GuideShell";
import GuideBlocks from "@/components/guide/GuideBlocks";
import { ArrowRight } from "@/components/Icons";
import { childrenOf, getGuidePage, guide } from "@/lib/guide";

export const dynamicParams = false;

export function generateStaticParams() {
  return guide.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuidePage(slug);
  if (!g) return {};
  return {
    title: `${g.title} — Guia sobre transtorno bipolar`,
    description: g.lead,
    alternates: { canonical: `/guia/${g.slug}/` },
    openGraph: { type: "article", title: g.title, description: g.lead, url: `/guia/${g.slug}/` },
  };
}

export default async function GuidePageRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = getGuidePage(slug);
  if (!g) notFound();
  const parent = g.parent ? getGuidePage(g.parent) : undefined;
  const kids = childrenOf(g.slug);

  return (
    <GuideShell
      slug={g.slug}
      chapter={g.chapter}
      parentSlug={parent?.slug}
      parentTitle={parent?.menuTitle}
      title={g.title}
      lead={g.lead}
      icon={g.icon}
      refs={g.refs}
      books={g.books}
    >
      <GuideBlocks blocks={g.blocks} />
      {kids.length > 0 && (
        <section className="mt-12" aria-labelledby="nesta-secao">
          <h2 id="nesta-secao" className="font-display text-[28px] font-medium text-ink sm:text-[32px]">Leia cada página</h2>
          <span className="rule mt-4" />
          <ul className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-2">
            {kids.map((k) => (
              <li key={k.slug}>
                <Link href={`/guia/${k.slug}/`} className="group flex h-full flex-col bg-sand-50 p-6 transition-colors hover:bg-sand-100">
                  <span className="font-display text-[24px] leading-tight text-ink">{k.title}</span>
                  <span className="mt-2 text-[14px] leading-relaxed text-ink-soft">{k.lead}</span>
                  <span className="mt-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-wine-dark">
                    Ler <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </GuideShell>
  );
}
