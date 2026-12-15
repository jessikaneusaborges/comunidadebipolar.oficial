import { references, type RefId } from "@/lib/guide";
import { ExternalIcon } from "../Icons";

export default function References({ ids }: { ids: RefId[] }) {
  return (
    <section aria-labelledby="refs" className="border-t border-line pt-8">
      <h2 id="refs" className="label">Referências deste capítulo</h2>
      <ol className="mt-5 space-y-4">
        {ids.map((id, i) => {
          const r = references[id];
          return (
            <li key={id} className="grid grid-cols-[22px_1fr] gap-2 text-[13.5px] leading-relaxed text-ink-soft">
              <span className="text-ink-mute">{i + 1}.</span>
              <span>
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-ink underline decoration-line underline-offset-4 hover:decoration-wine">
                  {r.label}
                  <ExternalIcon className="ml-1 inline h-3 w-3 align-[-1px]" />
                </a>
                <span className="block text-ink-mute">{r.detail}</span>
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
