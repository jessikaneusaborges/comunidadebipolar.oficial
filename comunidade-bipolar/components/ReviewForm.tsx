"use client";

import { useState } from "react";
import { site } from "@/lib/site";

/** Envia uma avaliação real por e-mail, para a equipe ler e publicar com autorização. */
export default function ReviewForm({ dark = false }: { dark?: boolean }) {
  const [f, setF] = useState({ text: "", show: "Anônima(o)", name: "", adult: false, consent: false });
  const [msg, setMsg] = useState("");
  const body = () =>
    `Minha avaliação da Comunidade Bipolar:\n\n${f.text}\n\nComo quero aparecer: ${f.show === "Nome" ? f.name || "(nome não informado)" : f.show}\n` +
    `Tenho 18 anos ou mais: ${f.adult ? "sim" : "não"}\nAutorizo publicar no site: ${f.consent ? "sim" : "não"}`;
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (f.text.trim().length < 15) return setMsg("Conte um pouco mais sobre a sua experiência.");
    if (!f.adult || !f.consent) return setMsg("Para enviar, confirme que tem 18 anos ou mais e que autoriza a publicação.");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Minha avaliação — Comunidade Bipolar")}&body=${encodeURIComponent(body())}`;
    setMsg(`Abrimos seu e-mail com a avaliação pronta. Se não abrir, envie para ${site.email}.`);
  };
  const field = `mt-2 w-full rounded-[10px] border px-4 text-[16px] focus:outline-none ${
    dark ? "border-white/25 bg-white/10 text-white placeholder:text-white/50 focus:border-white" : "border-line bg-white text-ink focus:border-wine"
  }`;
  const label = `text-[11px] uppercase tracking-label ${dark ? "text-white/70" : "text-ink-soft"}`;
  const soft = dark ? "text-white/80" : "text-ink-soft";
  return (
    <form onSubmit={send} className="space-y-4">
      <label className="block">
        <span className={label}>Como a comunidade ajudou você?</span>
        <textarea value={f.text} onChange={(e) => setF({ ...f, text: e.target.value.slice(0, 800) })} rows={4} className={`${field} py-3 leading-relaxed`} />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className={label}>Como quer aparecer</span>
          <select value={f.show} onChange={(e) => setF({ ...f, show: e.target.value })} className={`${field} h-12 ${dark ? "[&>option]:text-ink" : ""}`}>
            <option>Anônima(o)</option>
            <option value="Nome">Com meu primeiro nome e estado</option>
          </select>
        </label>
        {f.show === "Nome" && (
          <label className="block">
            <span className={label}>Primeiro nome e estado</span>
            <input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value.slice(0, 40) })} placeholder="Ex.: Ana, MG" className={`${field} h-12`} />
          </label>
        )}
      </div>
      {(
        [
          ["adult", "Tenho 18 anos ou mais."],
          ["consent", "Autorizo a Comunidade Bipolar a publicar esta avaliação no site (posso pedir a retirada quando quiser)."],
        ] as const
      ).map(([k, l]) => (
        <label key={k} className={`flex cursor-pointer items-start gap-3 text-[14px] leading-relaxed ${soft}`}>
          <input type="checkbox" checked={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.checked })} className="mt-1 h-5 w-5 shrink-0 accent-[#6E2531]" />
          {l}
        </label>
      ))}
      <button type="submit" className={dark ? "btn bg-sand-50 text-ink hover:bg-white" : "btn-wine"}>Enviar avaliação</button>
      <p className={`text-[13px] ${soft}`} aria-live="polite">{msg}</p>
    </form>
  );
}
