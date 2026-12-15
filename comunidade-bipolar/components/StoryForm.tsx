"use client";

import { useState } from "react";
import { site } from "@/lib/site";

/** Formulário "Conte sua história": monta um e-mail para a equipe ler antes de publicar. */
export default function StoryForm() {
  const [story, setStory] = useState({ name: "", text: "", anon: true, adult: false, consent: false });
  const [msg, setMsg] = useState("");

  const storyText = () =>
    `Nome ou apelido: ${story.anon ? "(publicar como anônimo)" : story.name || "(não informado)"}\n` +
    `Autorizo a publicação na Comunidade Bipolar: ${story.consent ? "sim" : "não"}\nTenho 18 anos ou mais: ${story.adult ? "sim" : "não"}\n\n${story.text}`;

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (story.text.trim().length < 20) return setMsg("Escreva um pouco mais sobre sua experiência (pelo menos algumas linhas).");
    if (!story.adult || !story.consent) return setMsg("Para enviar, confirme que tem 18 anos ou mais e que autoriza a leitura e possível publicação.");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Minha história — Comunidade Bipolar")}&body=${encodeURIComponent(storyText())}`;
    setMsg(`Abrimos seu aplicativo de e-mail com a história pronta. Se ele não abrir, use "Copiar história" e envie para ${site.email}.`);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(storyText());
      setMsg(`História copiada. Envie para ${site.email}.`);
    } catch {
      setMsg("Não foi possível copiar automaticamente. Selecione o texto e copie manualmente.");
    }
  };

  return (
    <form onSubmit={send} className="space-y-4">
      <label className="block">
        <span className="label">Nome ou apelido (opcional)</span>
        <input
          value={story.name}
          onChange={(e) => setStory({ ...story, name: e.target.value.slice(0, 60) })}
          disabled={story.anon}
          className="mt-2 h-12 w-full rounded-[10px] border border-line bg-white px-4 text-[16px] text-ink focus:border-wine focus:outline-none disabled:opacity-50"
        />
      </label>
      <label className="block">
        <span className="label">Sua experiência</span>
        <textarea
          value={story.text}
          onChange={(e) => setStory({ ...story, text: e.target.value.slice(0, 4000) })}
          rows={7}
          placeholder="Como foi receber o diagnóstico? O que ajudou você a encontrar estabilidade?"
          className="mt-2 w-full rounded-[10px] border border-line bg-white p-4 text-[16px] leading-relaxed text-ink focus:border-wine focus:outline-none"
        />
        <span className="mt-1 block text-right text-[12px] text-ink-mute">{story.text.length}/4000</span>
      </label>
      {(
        [
          ["anon", "Quero que minha história seja publicada como anônima."],
          ["adult", "Tenho 18 anos ou mais."],
          ["consent", "Autorizo a Comunidade Bipolar a ler e, se fizer sentido, publicar minha história (posso pedir a retirada a qualquer momento)."],
        ] as const
      ).map(([k, l]) => (
        <label key={k} className="flex min-h-[40px] cursor-pointer items-start gap-3 text-[14px] leading-relaxed text-ink-soft">
          <input
            type="checkbox"
            checked={story[k]}
            onChange={(e) => setStory({ ...story, [k]: e.target.checked })}
            className="mt-1 h-5 w-5 shrink-0 accent-[#6E2531]"
          />
          {l}
        </label>
      ))}
      <div className="flex flex-wrap gap-2 pt-2">
        <button type="submit" className="btn-wine">Enviar minha história</button>
        <button type="button" onClick={copy} className="btn-line">Copiar história</button>
      </div>
      <p className="text-[13px] leading-relaxed text-ink-soft" aria-live="polite">{msg}</p>
    </form>
  );
}
