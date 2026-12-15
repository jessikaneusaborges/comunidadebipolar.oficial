import PageIntro from "./PageIntro";

export default function TextPage({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: string; children: React.ReactNode }) {
  return (
    <>
      <PageIntro eyebrow={eyebrow} title={title} text={intro} />
      <div className="prose-el mx-auto max-w-[720px] px-6 pb-20 pt-8">{children}</div>
    </>
  );
}
