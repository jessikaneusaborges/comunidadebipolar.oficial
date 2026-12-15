"use client";

import { useMemo, useState } from "react";
import { areas, professionals, type ProfessionalArea } from "@/lib/professionals";
import { site } from "@/lib/site";

export default function ProfessionalDirectory() {
  const [area, setArea] = useState<ProfessionalArea | "todas">("todas");
  const [mode, setMode] = useState<"todos" | "online" | "presencial">("todos");
  const [uf, setUf] = useState("");
  const list = useMemo(
    () =>
      professionals.filter(
        (p) =>
          (area === "todas" || p.area === area) &&
          (mode === "todos" || (mode === "online" ? p.online : p.inPerson)) &&
          (!uf || p.uf === uf)
      ),
    [area, mode, uf]
  );
  const ufs = Array.from(new Set(professionals.map((p) => p.uf))).sort();
  const chip = (on: boolean) =>
    `min-h-[42px] rounded-full border px-4 text-[13.5px] transition-colors ${on ? "border-wine bg-wine text-white" : "border-line bg-white text-ink-soft hover:border-wine"}`;

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Área">
        <button type="button" className={chip(area === "todas")} aria-pressed={area === "todas"} onClick={() => setArea("todas")}>Todas as áreas</button>
        {areas.map((a) => (
          <button key={a.id} type="button" className={chip(area === a.id)} aria-pressed={area === a.id} onClick={() => setArea(a.id)}>
            {a.label}
          </button>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="Atendimento">
        {(["todos", "online", "presencial"] as const).map((m) => (
          <button key={m} type="button" className={chip(mode === m)} aria-pressed={mode === m} onClick={() => setMode(m)}>
            {m === "todos" ? "Online e presencial" : m === "online" ? "Online" : "Presencial"}
          </button>
        ))}
        {ufs.length > 0 && (
          <select value={uf} onChange={(e) => setUf(e.target.value)} className="h-[42px] rounded-full border border-line bg-white px-4 text-[14px] text-ink" aria-label="Estado">
            <option value="">Todos os estados</option>
            {ufs.map((u) => (
              <option key={u}>{u}</option>
            ))}
          </select>
        )}
      </div>

      {list.length > 0 ? (
        <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <li key={p.registry} className="flex flex-col rounded-[14px] border border-line bg-sand-50 p-5">
              <p className="label !text-[10px]">{areas.find((a) => a.id === p.area)?.label}</p>
              <h3 className="mt-2 font-display text-[24px] font-medium leading-tight text-ink">{p.name}</h3>
              <p className="mt-1 text-[14px] text-ink-soft">{p.title}</p>
              <p className="mt-1 text-[12.5px] text-ink-mute">
                {p.registry} · conferido em {new Date(p.verifiedOn + "T12:00").toLocaleDateString("pt-BR")}
              </p>
              <p className="mt-3 text-[13.5px] text-ink-soft">
                {[p.city, p.uf].filter(Boolean).join(" — ")} · {[p.online && "Online", p.inPerson && "Presencial"].filter(Boolean).join(" e ")}
              </p>
              {p.approaches && <p className="mt-1 text-[13px] italic text-ink-mute">{p.approaches.join(", ")}</p>}
              {p.link && (
                <a href={p.link} target="_blank" rel="noopener noreferrer" className="btn-line mt-auto !min-h-[42px] pt-0">
                  Ver contato
                </a>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-6 rounded-[16px] border border-dashed border-line bg-sand-100 px-6 py-10 text-center">
          <p className="font-display text-[26px] text-ink">A rede está sendo formada</p>
          <p className="mx-auto mt-2 max-w-lg text-[14.5px] leading-relaxed text-ink-soft">
            Estamos convidando profissionais e conferindo o registro de cada um no conselho de classe antes de publicar. Enquanto isso, veja
            abaixo como encontrar atendimento pelo SUS e como verificar qualquer profissional.
          </p>
          <p className="mx-auto mt-3 max-w-lg text-[13px] text-ink-mute">É profissional de saúde? Use o formulário “Quero fazer parte da rede” ou escreva para {site.email}.</p>
        </div>
      )}
    </div>
  );
}
