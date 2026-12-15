import type { Block } from "@/lib/guide";
import { CheckIcon } from "../Icons";

export default function GuideBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-10">
      {blocks.map((b, i) => (
        <section key={i}>
          {b.h && (
            <>
              <h2 className="font-display text-[28px] font-medium leading-tight text-ink sm:text-[32px]">{b.h}</h2>
              <span className="rule mt-4" />
            </>
          )}
          {b.p?.map((t, j) => (
            <p key={j} className="mt-5 text-[16px] leading-[1.85] text-ink-soft">{t}</p>
          ))}
          {b.list && (
            <ul className="mt-5 space-y-3">
              {b.list.map((t) => (
                <li key={t} className="flex gap-3 text-[15.5px] leading-relaxed text-ink-soft">
                  <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-wine" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          )}
          {b.steps && (
            <ol className="mt-6 space-y-4">
              {b.steps.map((t, j) => {
                const [head, ...rest] = t.split(": ");
                return (
                  <li key={t} className="grid grid-cols-[36px_1fr] gap-3 border-b border-line/70 pb-4 text-[15.5px] leading-relaxed text-ink-soft">
                    <span className="flex h-8 w-8 items-center justify-center border border-wine/40 font-display text-[17px] text-wine-dark">{j + 1}</span>
                    <span>
                      {rest.length ? (
                        <>
                          <span className="text-ink">{head}:</span> {rest.join(": ")}
                        </>
                      ) : (
                        t
                      )}
                    </span>
                  </li>
                );
              })}
            </ol>
          )}
          {b.compare && (
            <figure className="mt-6">
              <div className="grid gap-px border border-line bg-line sm:grid-cols-2">
                {[b.compare.a, b.compare.b].map((c, k) => (
                  <div key={c.title} className={k ? "bg-sand-100 p-6" : "bg-sand-50 p-6"}>
                    <p className="label !text-ink">{c.title}</p>
                    <ul className="mt-4 space-y-2.5">
                      {c.items.map((t) => (
                        <li key={t} className="flex gap-2.5 text-[14.5px] leading-relaxed text-ink-soft">
                          <span className={`mt-[9px] h-1.5 w-1.5 shrink-0 ${k ? "bg-wine" : "bg-ink-mute"}`} />
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              {b.compare.caption && <figcaption className="mt-3 text-[13px] italic leading-relaxed text-ink-mute">{b.compare.caption}</figcaption>}
            </figure>
          )}
          {b.note && (
            <aside
              className={`mt-2 border-l-2 px-6 py-5 ${b.note.tone === "alert" ? "border-[#9C5B47] bg-[#F3E6DF]" : "border-wine bg-sand-100"}`}
              role={b.note.tone === "alert" ? "note" : undefined}
            >
              {b.note.title && (
                <p className={`text-[11px] uppercase tracking-label ${b.note.tone === "alert" ? "text-[#874A38]" : "text-wine-dark"}`}>{b.note.title}</p>
              )}
              <p className="mt-2 text-[15px] leading-relaxed text-ink">{b.note.text}</p>
            </aside>
          )}
        </section>
      ))}
    </div>
  );
}
