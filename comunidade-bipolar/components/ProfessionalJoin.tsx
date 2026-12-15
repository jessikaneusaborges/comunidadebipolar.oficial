"use client";

import { useState } from "react";
import { site } from "@/lib/site";

export default function ProfessionalJoin() {
  const [f, setF] = useState({ name: "", profession: "Psiquiatra", registry: "", uf: "", city: "", modes: "Online e presencial", link: "", about: "", agree: false });
  const [msg, setMsg] = useState("");
  const set = (k: keyof typeof f, v: string | boolean) => setF({ ...f, [k]: v });
  const text = () =>
    `Nome: ${f.name}\nProfissão/área: ${f.profession}\nRegistro (CRM/RQE ou CRP): ${f.registry}\nCidade/UF: ${f.city} / ${f.uf}\nAtendimento: ${f.modes}\nSite ou agenda: ${f.link}\n\nSobre minha atuação com transtorno bipolar:\n${f.about}\n\nLi e aceito os critérios da rede: ${f.agree ? "sim" : "não"}`;

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.name || !f.registry || !f.uf) return setMsg("Preencha nome, registro profissional e estado.");
    if (!f.agree) return setMsg("Para enviar, confirme que leu e aceita os critérios da rede.");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Quero fazer parte da rede — Comunidade Bipolar")}&body=${encodeURIComponent(text())}`;
    setMsg(`Abrimos seu e-mail com a solicitação pronta. Se não abrir, escreva para ${site.email}.`);
  };

  const input = "mt-2 h-12 w-full rounded-[10px] border border-line bg-white px-4 text-[16px] text-ink focus:border-wine focus:outline-none";
  return (
    <form onSubmit={send} className="grid gap-4 sm:grid-cols-2">
      <label className="block sm:col-span-2">
        <span className="label">Nome completo</span>
        <input value={f.name} onChange={(e) => set("name", e.target.value)} className={input} />
      </label>
      <label className="block">
        <span className="label">Área</span>
        <select value={f.profession} onChange={(e) => set("profession", e.target.value)} className={input}>
          <option>Psiquiatra</option>
          <option>Psicóloga(o)</option>
          <option>Médico(a) prescritor(a) de cannabis medicinal</option>
          <option>Profissional de práticas integrativas</option>
          <option>Outra profissão de saúde</option>
        </select>
      </label>
      <label className="block">
        <span className="label">Registro (CRM + RQE ou CRP)</span>
        <input value={f.registry} onChange={(e) => set("registry", e.target.value)} placeholder="Ex.: CRM-SP 000000 · RQE 0000" className={input} />
      </label>
      <label className="block">
        <span className="label">Cidade</span>
        <input value={f.city} onChange={(e) => set("city", e.target.value)} className={input} />
      </label>
      <label className="block">
        <span className="label">Estado (UF)</span>
        <input value={f.uf} onChange={(e) => set("uf", e.target.value.toUpperCase().slice(0, 2))} placeholder="SP" className={input} />
      </label>
      <label className="block">
        <span className="label">Atendimento</span>
        <select value={f.modes} onChange={(e) => set("modes", e.target.value)} className={input}>
          <option>Online e presencial</option>
          <option>Somente online</option>
          <option>Somente presencial</option>
        </select>
      </label>
      <label className="block">
        <span className="label">Site ou agenda (opcional)</span>
        <input value={f.link} onChange={(e) => set("link", e.target.value)} className={input} />
      </label>
      <label className="block sm:col-span-2">
        <span className="label">Sua experiência com transtorno bipolar</span>
        <textarea
          value={f.about}
          onChange={(e) => set("about", e.target.value.slice(0, 2000))}
          rows={4}
          className="mt-2 w-full rounded-[10px] border border-line bg-white p-4 text-[16px] leading-relaxed text-ink focus:border-wine focus:outline-none"
        />
      </label>
      <label className="flex cursor-pointer items-start gap-3 text-[14px] leading-relaxed text-ink-soft sm:col-span-2">
        <input type="checkbox" checked={f.agree} onChange={(e) => set("agree", e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-[#6E2531]" />
        Li e aceito os critérios da rede, inclusive a verificação do meu registro no conselho profissional.
      </label>
      <div className="sm:col-span-2">
        <button type="submit" className="btn-wine">Enviar solicitação</button>
        <p className="mt-3 text-[13px] text-ink-soft" aria-live="polite">{msg}</p>
      </div>
    </form>
  );
}
