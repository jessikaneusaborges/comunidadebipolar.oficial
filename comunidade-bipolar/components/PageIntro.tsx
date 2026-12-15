export default function PageIntro({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <section className="border-b border-line/70 bg-sand-200">
      <div className="mx-auto max-w-[1280px] px-6 py-14 sm:px-8 sm:py-20 lg:px-12">
        <p className="label">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl font-display text-[40px] font-medium leading-[1.05] text-ink sm:text-[56px]">{title}</h1>
        <span className="rule mt-6" />
        {text && <p className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-ink-soft">{text}</p>}
      </div>
    </section>
  );
}
