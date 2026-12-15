import type { Metadata } from "next";
import { Suspense } from "react";
import LibraryBrowser from "@/components/LibraryBrowser";
import PageIntro from "@/components/PageIntro";
import { affiliateNotice } from "@/lib/site";

export const metadata: Metadata = {
  title: "Livros",
  description: "Livros sobre transtorno bipolar indicados pela Comunidade Bipolar, organizados por tema: diagnóstico, tratamento, família, guias práticos e relatos.",
  alternates: { canonical: "/biblioteca/" },
};

export default function Biblioteca() {
  return (
    <>
      <PageIntro
        eyebrow="Livros"
        title="Livros para entender a bipolaridade"
        text="Guias, manuais e relatos selecionados para quem vive com o transtorno bipolar e para quem está ao lado. Filtre por tema ou busque pelo título."
      />
      <div className="mx-auto max-w-[1280px] px-6 pb-20 sm:px-8 lg:px-12">
        <Suspense fallback={<div className="h-96" />}>
          <LibraryBrowser />
        </Suspense>
        <p className="mt-10 text-center text-[12px] leading-relaxed text-ink-mute">{affiliateNotice}</p>
      </div>
    </>
  );
}
