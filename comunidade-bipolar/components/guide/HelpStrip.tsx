export default function HelpStrip({ compact = false }: { compact?: boolean }) {
  const items = [
    { n: "192", t: "SAMU", d: "Emergências médicas e psiquiátricas. Risco à vida? Ligue agora." },
    { n: "188", t: "CVV", d: "Apoio emocional gratuito, sigiloso, 24 horas. Também em cvv.org.br. Não substitui emergência." },
  ];
  return (
    <section aria-labelledby="ajuda" className="bg-[#34382A] text-sand">
      <div className={`mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12 ${compact ? "py-10" : "py-14"}`}>
        <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:items-center">
          <div>
            <p className="text-[11px] uppercase tracking-label text-sand/70">Onde buscar ajuda</p>
            <h2 id="ajuda" className="mt-3 font-display text-[32px] font-medium leading-tight text-white sm:text-[36px]">
              Se você precisa de ajuda agora, não espere.
            </h2>
          </div>
          <div className="grid gap-px bg-white/15 sm:grid-cols-3">
            {items.map((i) => (
              <a key={i.n} href={`tel:${i.n}`} className="bg-[#34382A] p-5 transition-colors hover:bg-[#41462F]">
                <p className="text-[11px] uppercase tracking-label text-sand/70">{i.t}</p>
                <p className="mt-1 font-display text-[44px] leading-none text-white">{i.n}</p>
                <p className="mt-3 text-[13px] leading-relaxed text-sand/80">{i.d}</p>
              </a>
            ))}
            <div className="bg-[#34382A] p-5">
              <p className="text-[11px] uppercase tracking-label text-sand/70">Na rede de saúde</p>
              <p className="mt-2 text-[14px] leading-relaxed text-white">CAPS · UBS · UPA 24h · Pronto-socorro</p>
              <p className="mt-3 text-[13px] leading-relaxed text-sand/80">Para acompanhamento, procure a UBS ou o CAPS da sua cidade.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
