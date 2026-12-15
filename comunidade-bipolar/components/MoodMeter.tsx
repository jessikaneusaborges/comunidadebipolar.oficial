"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { site } from "@/lib/site";

/* ------------------------------------------------------------------
   Medidor de humor — anônimo. Sem cadastro e sem nome: os registros
   ficam SOMENTE neste aparelho (localStorage). A pessoa decide se
   quer imprimir ou enviar o relatório ao médico.
   Não gera diagnósticos nem previsões.
------------------------------------------------------------------- */

type CheckIn = { id: string; at: string; mood: number; energy: number | null; sleep: number | null; feelings: string[]; note: string };
type Day = { iso: string; d: Date; items: CheckIn[]; mood: number | null; energy: number | null; sleep: number | null; feelings: string[]; notes: string[] };

const KEY = "entre-linhas:medidor:v1";
const DIARY_KEY = "entre-linhas:diario-de-humor:v1";
const MIGRATED = "entre-linhas:medidor:migrou-diario";
const SIGNS_KEY = "entre-linhas:meus-sinais:v1";

const MOODS = [
  { v: 3, l: "Muito acelerado", c: "#B5683F" },
  { v: 2, l: "Acelerado", c: "#D29A6C" },
  { v: 1, l: "Um pouco acelerado", c: "#E2C29F" },
  { v: 0, l: "Estável", c: "#9DA584" },
  { v: -1, l: "Um pouco para baixo", c: "#AEB9CC" },
  { v: -2, l: "Para baixo", c: "#7B8CAA" },
  { v: -3, l: "Muito para baixo", c: "#55688A" },
];
const FEELINGS = ["Calmo(a)", "Esperançoso(a)", "Motivado(a)", "Cansado(a)", "Ansioso(a)", "Irritado(a)", "Triste", "Sem energia", "Inquieto(a)", "Eufórico(a)", "Confuso(a)", "Sozinho(a)"];
const PHRASES = ["Um dia de cada vez.", "Cuidar de mim também é coragem.", "Meu humor varia. Eu continuo aqui.", "Hoje eu me escuto com mais calma.", "Pedir ajuda faz parte do caminho."];

const pad = (n: number) => String(n).padStart(2, "0");
const isoDay = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const dm = (d: Date) => `${pad(d.getDate())}/${pad(d.getMonth() + 1)}`;
const moodOf = (v: number) => MOODS.find((m) => m.v === Math.max(-3, Math.min(3, Math.round(v))))!;
const fmtH = (h: number) => `${String(Math.round(h * 10) / 10).replace(".", ",")} h`;

function read<T>(k: string, fallback: T): T {
  try {
    const r = localStorage.getItem(k);
    return r ? (JSON.parse(r) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write(k: string, v: unknown) {
  try {
    localStorage.setItem(k, JSON.stringify(v));
    return true;
  } catch {
    return false;
  }
}

/** Traz para o medidor os registros antigos do Diário de humor (uma única vez). */
function migrate(list: CheckIn[]): CheckIn[] {
  try {
    if (localStorage.getItem(MIGRATED)) return list;
    const diary = read<{ date: string; mood: number | null; energy: number | null; sleepHours: number | null; notes?: string }[]>(DIARY_KEY, []);
    const days = new Set(list.map((c) => isoDay(new Date(c.at))));
    const extra = diary
      .filter((e) => e.mood !== null && !days.has(e.date))
      .map((e) => {
        const [y, m, d] = e.date.split("-").map(Number);
        const at = new Date(y, m - 1, d, 12).toISOString();
        return { id: `diario-${e.date}`, at, mood: e.mood!, energy: e.energy, sleep: e.sleepHours, feelings: [], note: e.notes || "" };
      });
    localStorage.setItem(MIGRATED, "1");
    return [...list, ...extra];
  } catch {
    return list;
  }
}

function buildDays(list: CheckIn[], n: number): Day[] {
  const now = new Date();
  const out: Day[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
    const iso = isoDay(d);
    const items = list.filter((c) => isoDay(new Date(c.at)) === iso).sort((a, b) => a.at.localeCompare(b.at));
    const avg = (xs: (number | null)[]) => {
      const v = xs.filter((x): x is number => x !== null);
      return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null;
    };
    const sleeps = items.map((c) => c.sleep).filter((x): x is number => x !== null);
    out.push({
      iso,
      d,
      items,
      mood: avg(items.map((c) => c.mood)),
      energy: avg(items.map((c) => c.energy)),
      sleep: sleeps.length ? sleeps[sleeps.length - 1] : null,
      feelings: Array.from(new Set(items.flatMap((c) => c.feelings))),
      notes: items.map((c) => c.note).filter(Boolean),
    });
  }
  return out;
}

/* ================= GRÁFICOS ================= */

function Gauge({ value }: { value: number }) {
  const cx = 160, cy = 160, r = 120, seg = Math.PI / 7;
  const asc = [...MOODS].reverse();
  const angle = Math.PI - ((value + 3) / 6) * Math.PI;
  const nx = cx + Math.cos(angle) * (r - 18), ny = cy - Math.sin(angle) * (r - 18);
  const arc = (i: number) => {
    const a0 = Math.PI - i * seg - 0.012, a1 = Math.PI - (i + 1) * seg + 0.012;
    const p = (a: number, rr: number) => `${cx + Math.cos(a) * rr},${cy - Math.sin(a) * rr}`;
    return `M${p(a0, r + 16)} A${r + 16},${r + 16} 0 0 1 ${p(a1, r + 16)} L${p(a1, r - 6)} A${r - 6},${r - 6} 0 0 0 ${p(a0, r - 6)} Z`;
  };
  return (
    <svg viewBox="0 0 320 186" className="h-auto w-full max-w-[340px]" role="img" aria-label={`Medidor: ${moodOf(value).l}`}>
      {asc.map((m, i) => (
        <path key={m.v} d={arc(i)} fill={m.c} opacity={m.v === value ? 1 : 0.35} />
      ))}
      <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="#363A2B" strokeWidth={4} strokeLinecap="round" style={{ transition: "all .35s ease" }} />
      <circle cx={cx} cy={cy} r={10} fill="#6E2531" />
      <text x={22} y={182} fontSize="12" fill="#8B897D">Para baixo</text>
      <text x={298} y={182} fontSize="12" fill="#8B897D" textAnchor="end">Acelerado</text>
    </svg>
  );
}

function MoodLine({ days }: { days: Day[] }) {
  const W = 720, H = 280, L = 84, R = 12, T = 14, B = 30;
  const cw = (W - L - R) / days.length;
  const y = (v: number) => T + ((3 - v) / 6) * (H - T - B);
  const x = (i: number) => L + cw * i + cw / 2;
  let path = "";
  let prev = false;
  days.forEach((d, i) => {
    if (d.mood === null) {
      prev = false;
      return;
    }
    path += `${prev ? "L" : "M"}${x(i).toFixed(1)},${y(d.mood).toFixed(1)} `;
    prev = true;
  });
  const step = days.length > 31 ? 14 : days.length > 8 ? 5 : 1;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Gráfico do humor dia a dia">
      <rect x={L} y={y(3)} width={W - L - R} height={y(1.5) - y(3)} fill="#F3E3D6" />
      <rect x={L} y={y(1.5)} width={W - L - R} height={y(-1.5) - y(1.5)} fill="#EEF0E6" />
      <rect x={L} y={y(-1.5)} width={W - L - R} height={y(-3) - y(-1.5)} fill="#E3E8F0" />
      <text x={L - 8} y={y(2.25) + 4} textAnchor="end" fontSize="12" fill="#A0603E">Acelerado</text>
      <text x={L - 8} y={y(0) + 4} textAnchor="end" fontSize="12" fill="#6F7A5A">Estável</text>
      <text x={L - 8} y={y(-2.25) + 4} textAnchor="end" fontSize="12" fill="#55688A">Para baixo</text>
      <path d={path} fill="none" stroke="#363A2B" strokeWidth={2} strokeLinejoin="round" />
      {days.map((d, i) =>
        d.mood !== null ? <circle key={d.iso} cx={x(i)} cy={y(d.mood)} r={days.length > 31 ? 3.5 : 5} fill={moodOf(d.mood).c} stroke="#363A2B" strokeWidth={1} /> : null
      )}
      {days.map((d, i) =>
        i % step === 0 || i === days.length - 1 ? (
          <text key={`t${d.iso}`} x={x(i)} y={H - 10} textAnchor="middle" fontSize="11" fill="#8B897D">{dm(d.d)}</text>
        ) : null
      )}
    </svg>
  );
}

function SleepEnergy({ days }: { days: Day[] }) {
  const W = 720, H = 240, L = 40, R = 40, T = 14, B = 30;
  const cw = (W - L - R) / days.length;
  const ys = (h: number) => H - B - (Math.min(h, 14) / 14) * (H - T - B);
  const ye = (e: number) => H - B - ((e - 1) / 4) * (H - T - B);
  let path = "";
  let prev = false;
  days.forEach((d, i) => {
    if (d.energy === null) {
      prev = false;
      return;
    }
    path += `${prev ? "L" : "M"}${(L + cw * i + cw / 2).toFixed(1)},${ye(d.energy).toFixed(1)} `;
    prev = true;
  });
  const step = days.length > 31 ? 14 : days.length > 8 ? 5 : 1;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Gráfico de horas de sono e energia">
      {[0, 4, 8, 12].map((h) => (
        <g key={h}>
          <line x1={L} x2={W - R} y1={ys(h)} y2={ys(h)} stroke="#EAE1D4" />
          <text x={L - 8} y={ys(h) + 4} textAnchor="end" fontSize="11" fill="#8B897D">{h}h</text>
        </g>
      ))}
      {[1, 3, 5].map((e) => (
        <text key={e} x={W - R + 8} y={ye(e) + 4} fontSize="11" fill="#6E2531">{e}</text>
      ))}
      {days.map((d, i) =>
        d.sleep !== null ? <rect key={d.iso} x={L + cw * i + cw * 0.18} width={cw * 0.64} y={ys(d.sleep)} height={H - B - ys(d.sleep)} rx={2} fill="#9DA584" opacity={0.75} /> : null
      )}
      <path d={path} fill="none" stroke="#6E2531" strokeWidth={2} strokeDasharray="5 4" />
      {days.map((d, i) =>
        d.energy !== null ? <circle key={`e${d.iso}`} cx={L + cw * i + cw / 2} cy={ye(d.energy)} r={3.5} fill="#6E2531" /> : null
      )}
      {days.map((d, i) =>
        i % step === 0 || i === days.length - 1 ? (
          <text key={`t${d.iso}`} x={L + cw * i + cw / 2} y={H - 10} textAnchor="middle" fontSize="11" fill="#8B897D">{dm(d.d)}</text>
        ) : null
      )}
    </svg>
  );
}

function Distribution({ days }: { days: Day[] }) {
  const counts = MOODS.map((m) => ({ ...m, n: days.filter((d) => d.mood !== null && moodOf(d.mood).v === m.v).length }));
  const max = Math.max(1, ...counts.map((c) => c.n));
  return (
    <ul className="space-y-2.5">
      {counts.map((c) => (
        <li key={c.v} className="grid grid-cols-[minmax(0,150px)_1fr_40px] items-center gap-3 text-[13.5px]">
          <span className="text-ink-soft">{c.l}</span>
          <span className="h-5 rounded-full bg-sand-100">
            <span className="block h-5 rounded-full" style={{ width: `${(c.n / max) * 100}%`, background: c.c, minWidth: c.n ? 10 : 0 }} />
          </span>
          <span className="text-right text-ink">{c.n}</span>
        </li>
      ))}
    </ul>
  );
}

function drawCard(canvas: HTMLCanvasElement, mood: number, phrase: string) {
  const W = 1080, H = 1350;
  canvas.width = W;
  canvas.height = H;
  const g = canvas.getContext("2d")!;
  g.fillStyle = "#F5F0E8";
  g.fillRect(0, 0, W, H);
  g.strokeStyle = "#6E2531";
  g.lineWidth = 3;
  g.strokeRect(48, 48, W - 96, H - 96);
  g.textAlign = "center";
  g.fillStyle = "#55574B";
  g.font = "500 30px Lora, Georgia, serif";
  g.fillText("C O M O   E S T O U   H O J E", W / 2, 190);
  const cx = W / 2, cy = 640, r = 330, seg = Math.PI / 7;
  [...MOODS].reverse().forEach((m, i) => {
    g.beginPath();
    g.arc(cx, cy, r, Math.PI + i * seg + 0.02, Math.PI + (i + 1) * seg - 0.02);
    g.lineWidth = 70;
    g.strokeStyle = m.c;
    g.globalAlpha = m.v === mood ? 1 : 0.35;
    g.stroke();
  });
  g.globalAlpha = 1;
  const a = Math.PI + ((mood + 3) / 6) * Math.PI;
  g.beginPath();
  g.moveTo(cx, cy);
  g.lineTo(cx + Math.cos(a) * (r - 60), cy + Math.sin(a) * (r - 60));
  g.lineWidth = 12;
  g.lineCap = "round";
  g.strokeStyle = "#363A2B";
  g.stroke();
  g.beginPath();
  g.arc(cx, cy, 26, 0, Math.PI * 2);
  g.fillStyle = "#6E2531";
  g.fill();
  g.fillStyle = "#363A2B";
  g.font = "600 92px 'Cormorant Garamond', Georgia, serif";
  g.fillText(moodOf(mood).l, W / 2, 820);
  g.fillStyle = "#6E2531";
  g.font = "italic 500 58px 'Cormorant Garamond', Georgia, serif";
  g.fillText(phrase, W / 2, 940, W - 200);
  g.fillStyle = "#363A2B";
  g.font = "600 44px 'Cormorant Garamond', Georgia, serif";
  g.fillText("COMUNIDADE BIPOLAR", W / 2, H - 170);
  g.fillStyle = "#55574B";
  g.font = "400 28px Lora, Georgia, serif";
  g.fillText(site.tiktokHandle, W / 2, H - 120);
}

/* ================= COMPONENTE ================= */

type Tab = "registrar" | "graficos" | "medico";

export default function MoodMeter() {
  const [list, setList] = useState<CheckIn[]>([]);
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState<Tab>("registrar");
  const [period, setPeriod] = useState(30);

  // formulário
  const [mood, setMood] = useState<number | null>(null);
  const [energy, setEnergy] = useState<number | null>(null);
  const [sleep, setSleep] = useState<number | null>(null);
  const [feelings, setFeelings] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  const [signs, setSigns] = useState("");
  const [signsMsg, setSignsMsg] = useState("");
  const [includeNotes, setIncludeNotes] = useState(true);
  const [includeSigns, setIncludeSigns] = useState(false);
  const [msg, setMsg] = useState("");
  const [phrase, setPhrase] = useState(PHRASES[0]);
  const [confirmWipe, setConfirmWipe] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const l = migrate(read<CheckIn[]>(KEY, []));
    write(KEY, l);
    setList(l);
    setSigns(read<string>(SIGNS_KEY, ""));
    setReady(true);
  }, []);

  const days = useMemo(() => buildDays(list, period), [list, period]);
  const withData = days.filter((d) => d.mood !== null);
  const lastMood = useMemo(() => [...list].sort((a, b) => b.at.localeCompare(a.at))[0]?.mood ?? 0, [list]);

  useEffect(() => {
    if (tab !== "medico" || !canvasRef.current) return;
    const go = () => canvasRef.current && drawCard(canvasRef.current, lastMood, phrase);
    go();
    document.fonts?.ready.then(go).catch(() => {});
  }, [tab, phrase, lastMood]);

  const go = (t: Tab) => {
    setTab(t);
    setMsg("");
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const save = () => {
    if (mood === null) return setError("Escolha como está seu humor para registrar.");
    const now = new Date();
    const c: CheckIn = { id: String(now.getTime()), at: now.toISOString(), mood, energy, sleep, feelings, note: note.slice(0, 1000) };
    const next = [...list, c];
    setList(next);
    if (!write(KEY, next)) return setError("Não foi possível salvar neste navegador (modo privado ou armazenamento bloqueado).");
    setError("");
    setSaved(true);
    setFeelings([]);
    setNote("");
  };

  const newEntry = () => {
    setSaved(false);
    setMood(null);
    setEnergy(null);
    setSleep(null);
  };

  const wipe = () => {
    setList([]);
    try {
      localStorage.removeItem(KEY);
      localStorage.removeItem(DIARY_KEY);
    } catch {}
    setConfirmWipe(false);
    setMsg("Todos os registros foram apagados deste aparelho.");
  };

  const avg = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);
  const avgMood = avg(withData.map((d) => d.mood!));
  const avgSleep = avg(days.filter((d) => d.sleep !== null).map((d) => d.sleep!));
  const topFeelings = useMemo(() => {
    const m = new Map<string, number>();
    days.forEach((d) => d.items.forEach((c) => c.feelings.forEach((f) => m.set(f, (m.get(f) || 0) + 1))));
    return [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6);
  }, [days]);

  const first = days[0]?.d;
  const last = days[days.length - 1]?.d;

  const summaryText = () => {
    const lines = withData.map(
      (d) =>
        `${dm(d.d)} — ${moodOf(d.mood!).l}${d.energy !== null ? `, energia ${Math.round(d.energy)}/5` : ""}${d.sleep !== null ? `, sono ${fmtH(d.sleep)}` : ""}${
          d.feelings.length ? `, sentiu: ${d.feelings.join(", ").toLowerCase()}` : ""
        }${includeNotes && d.notes.length ? `. Notas: ${d.notes.join(" / ")}` : ""}`
    );
    return (
      `Relatório de humor (${first ? dm(first) : ""} a ${last ? dm(last) : ""})\n` +
      `Dias com registro: ${withData.length} de ${days.length}` +
      (avgMood !== null ? ` · Humor médio: ${moodOf(avgMood).l}` : "") +
      (avgSleep !== null ? ` · Sono médio: ${fmtH(avgSleep)}` : "") +
      `\n\n${lines.join("\n")}` +
      (includeSigns && signs ? `\n\nMeus sinais pessoais: ${signs}` : "") +
      `\n\nRegistro pessoal e anônimo, sem valor diagnóstico. Feito no Medidor de humor da Comunidade Bipolar.`
    );
  };

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setMsg("Resumo copiado. Cole na mensagem para o seu médico.");
    } catch {
      setMsg("Não foi possível copiar automaticamente.");
    }
  };

  const exportCsv = () => {
    const head = ["data_hora", "humor_-3a3", "energia_1a5", "horas_sono", "sentimentos", "nota"];
    const rows = [...list]
      .sort((a, b) => a.at.localeCompare(b.at))
      .map((c) => {
        const d = new Date(c.at);
        return [`${isoDay(d)} ${pad(d.getHours())}:${pad(d.getMinutes())}`, c.mood, c.energy ?? "", c.sleep ?? "", `"${c.feelings.join(", ")}"`, `"${(c.note || "").replace(/"/g, '""')}"`].join(";");
      });
    try {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob(["﻿" + [head.join(";"), ...rows].join("\n")], { type: "text/csv;charset=utf-8" }));
      a.download = `meu-humor-${isoDay(new Date())}.csv`;
      a.click();
    } catch {
      setMsg("Não foi possível baixar aqui.");
    }
  };

  const shareCard = async () => {
    const c = canvasRef.current;
    if (!c) return;
    try {
      const blob: Blob | null = await new Promise((r) => c.toBlob(r, "image/png"));
      const file = blob && new File([blob], "meu-humor.png", { type: "image/png" });
      if (file && navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], text: `${phrase} ${site.tiktokHandle}` });
        return;
      }
      const a = document.createElement("a");
      a.href = c.toDataURL("image/png");
      a.download = "meu-humor-comunidade-bipolar.png";
      a.click();
    } catch {
      setMsg("Não foi possível compartilhar aqui. No celular, segure a imagem para salvar.");
    }
  };

  const steps: { k: Tab; n: string; t: string }[] = [
    { k: "registrar", n: "1", t: "Registrar" },
    { k: "graficos", n: "2", t: "Meus gráficos" },
    { k: "medico", n: "3", t: "Levar ao médico" },
  ];

  const pill = (on: boolean) =>
    `min-h-[48px] rounded-full border text-[15px] transition-colors ${on ? "border-wine bg-wine text-white" : "border-line bg-white text-ink-soft hover:border-wine"}`;

  return (
    <div ref={topRef} className="scroll-mt-4">
      {/* Anônimo */}
      <div className="no-print grid gap-4 rounded-[14px] border border-line bg-sand-100 p-5 sm:grid-cols-3 sm:p-6">
        {[
          ["100% anônimo", "Sem cadastro, sem nome, sem e-mail."],
          ["Fica no seu aparelho", "Nada é enviado para servidores."],
          ["Você decide compartilhar", "Leve o relatório ao seu médico, se quiser."],
        ].map(([t, d]) => (
          <div key={t} className="flex items-start gap-3">
            <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-wine text-[13px] text-white">✓</span>
            <p className="text-[14px] leading-snug text-ink-soft">
              <span className="block text-[15px] text-ink">{t}</span>
              {d}
            </p>
          </div>
        ))}
      </div>

      {/* Passos */}
      <nav aria-label="Etapas do medidor" className="no-print mt-8 grid grid-cols-3 gap-2" role="tablist">
        {steps.map((s) => (
          <button
            key={s.k}
            type="button"
            role="tab"
            aria-selected={tab === s.k}
            onClick={() => go(s.k)}
            className={`flex min-h-[60px] flex-col items-center justify-center gap-0.5 rounded-[12px] border px-2 text-center transition-colors sm:flex-row sm:gap-3 ${
              tab === s.k ? "border-wine bg-wine text-white" : "border-line bg-sand-50 text-ink hover:border-wine"
            }`}
          >
            <span className={`flex h-7 w-7 items-center justify-center rounded-full text-[13px] ${tab === s.k ? "bg-white text-wine" : "bg-sand-200 text-ink"}`}>{s.n}</span>
            <span className="text-[13px] leading-tight sm:text-[15px]">{s.t}</span>
          </button>
        ))}
      </nav>

      <div className="mt-8">
        {/* ============ 1. REGISTRAR ============ */}
        {tab === "registrar" &&
          (saved ? (
            <div className="rounded-[16px] border border-line bg-sand-50 px-6 py-12 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-wine text-[24px] text-white">✓</span>
              <h2 className="mt-5 font-display text-[34px] font-medium text-ink">Registro salvo</h2>
              <p className="mx-auto mt-2 max-w-md text-[15px] leading-relaxed text-ink-soft">
                Obrigado por se escutar hoje. Seu registro ficou guardado só neste aparelho.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <button type="button" onClick={() => go("graficos")} className="btn-wine">Ver meus gráficos →</button>
                <button type="button" onClick={newEntry} className="btn-line">Fazer outro registro</button>
              </div>
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
              <div className="flex flex-col items-center rounded-[16px] border border-line bg-sand-50 px-5 py-8 text-center lg:sticky lg:top-6 lg:self-start">
                <p className="label">Agora</p>
                <h2 className="mt-2 font-display text-[34px] font-medium text-ink">Como você está?</h2>
                <div className="mt-4 w-full">
                  <Gauge value={mood ?? 0} />
                </div>
                <p className="mt-1 min-h-[40px] font-display text-[30px] font-medium" style={{ color: mood === null || mood === 0 ? "#363A2B" : moodOf(mood).c }}>
                  {mood === null ? "Escolha uma opção" : moodOf(mood).l}
                </p>
                {mood !== null && Math.abs(mood) === 3 && (
                  <p className="mt-4 rounded-[10px] bg-[#F3E6DF] px-4 py-3 text-left text-[13.5px] leading-relaxed text-ink">
                    Se você está se sentindo assim há alguns dias, vale conversar com sua equipe de saúde. Se tiver pensamentos de se machucar
                    ou de morte, ligue agora para o <strong className="font-medium">CVV — 188</strong> ou, em risco imediato, para o{" "}
                    <strong className="font-medium">SAMU — 192</strong>.
                  </p>
                )}
              </div>

              <div className="space-y-8">
                <fieldset>
                  <legend className="font-display text-[24px] font-medium text-ink">1. Seu humor agora</legend>
                  <div className="mt-3 grid gap-2">
                    {MOODS.map((m) => {
                      const on = mood === m.v;
                      return (
                        <button
                          key={m.v}
                          type="button"
                          aria-pressed={on}
                          onClick={() => {
                            setMood(m.v);
                            setError("");
                          }}
                          className={`flex min-h-[50px] items-center gap-3 rounded-[12px] border px-4 text-left text-[15px] transition-colors ${
                            on ? "border-ink bg-white text-ink shadow-[0_6px_18px_-12px_rgba(54,58,43,0.7)]" : "border-line bg-white/60 text-ink-soft hover:border-wine"
                          }`}
                        >
                          <span className="h-5 w-5 shrink-0 rounded-full" style={{ background: m.c }} />
                          <span className="flex-1">{m.l}</span>
                          <span className="text-[13px] text-ink-mute">{m.v > 0 ? `+${m.v}` : m.v}</span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <fieldset>
                  <legend className="font-display text-[24px] font-medium text-ink">2. Sua energia</legend>
                  <div className="mt-3 grid grid-cols-5 gap-1.5">
                    {[1, 2, 3, 4, 5].map((v) => (
                      <button key={v} type="button" aria-pressed={energy === v} onClick={() => setEnergy(energy === v ? null : v)} className={pill(energy === v)}>
                        {v}
                      </button>
                    ))}
                  </div>
                  <div className="mt-1.5 flex justify-between text-[12px] text-ink-mute">
                    <span>Muito baixa</span>
                    <span>Muito alta</span>
                  </div>
                </fieldset>

                <fieldset>
                  <legend className="font-display text-[24px] font-medium text-ink">3. Quanto você dormiu?</legend>
                  <div className="mt-3 flex items-center gap-3">
                    <button type="button" aria-label="Menos meia hora" onClick={() => setSleep(Math.max(0, (sleep ?? 7) - 0.5))} className="h-12 w-12 rounded-full border border-line bg-white text-[22px] text-ink hover:border-wine">
                      −
                    </button>
                    <span className="min-w-[110px] text-center font-display text-[32px] font-medium text-ink" aria-live="polite">
                      {sleep === null ? "—" : fmtH(sleep)}
                    </span>
                    <button type="button" aria-label="Mais meia hora" onClick={() => setSleep(Math.min(16, (sleep ?? 7) + 0.5))} className="h-12 w-12 rounded-full border border-line bg-white text-[22px] text-ink hover:border-wine">
                      +
                    </button>
                    {sleep !== null && (
                      <button type="button" onClick={() => setSleep(null)} className="ml-1 text-[12px] uppercase tracking-[0.14em] text-ink-mute hover:text-wine">
                        Limpar
                      </button>
                    )}
                  </div>
                  <p className="mt-1.5 text-[12px] text-ink-mute">Toque em + ou − (começa em 7 h). Pode deixar em branco.</p>
                </fieldset>

                <details className="rounded-[12px] border border-line bg-white/60">
                  <summary className="flex min-h-[52px] cursor-pointer items-center justify-between px-4 text-[15px] text-ink">
                    4. Quer contar mais? (opcional) <span aria-hidden className="text-wine">+</span>
                  </summary>
                  <div className="space-y-4 border-t border-line p-4">
                    <div className="flex flex-wrap gap-1.5">
                      {FEELINGS.map((f) => {
                        const on = feelings.includes(f);
                        return (
                          <button
                            key={f}
                            type="button"
                            aria-pressed={on}
                            onClick={() => setFeelings(on ? feelings.filter((x) => x !== f) : [...feelings, f])}
                            className={`min-h-[40px] rounded-full border px-4 text-[13.5px] transition-colors ${on ? "border-wine bg-wine text-white" : "border-line bg-white text-ink-soft hover:border-wine"}`}
                          >
                            {f}
                          </button>
                        );
                      })}
                    </div>
                    <textarea
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      maxLength={1000}
                      rows={3}
                      placeholder="O que aconteceu hoje? O que ajudou?"
                      className="w-full rounded-[10px] border border-line bg-white p-4 text-[16px] leading-relaxed text-ink focus:border-wine focus:outline-none"
                    />
                  </div>
                </details>

                <div>
                  <button type="button" onClick={save} className="btn-wine w-full !min-h-[56px] !text-[14px] sm:w-auto">
                    Salvar meu registro
                  </button>
                  {error && <p className="mt-3 text-[14px] text-wine" role="alert">{error}</p>}
                </div>

                <details className="rounded-[12px] bg-sand-200 px-5 py-1">
                  <summary className="flex min-h-[52px] cursor-pointer items-center justify-between text-[15px] text-ink">
                    Meus sinais pessoais de alerta <span aria-hidden className="text-wine">+</span>
                  </summary>
                  <div className="pb-5">
                    <p className="text-[14px] leading-relaxed text-ink-soft">
                      Anote os primeiros sinais de que seu humor está mudando (ex.: “durmo menos e não sinto sono”, “começo a gastar mais”).
                      Combine com sua equipe o que fazer quando eles aparecerem.
                    </p>
                    <textarea
                      value={signs}
                      onChange={(e) => setSigns(e.target.value.slice(0, 2000))}
                      rows={4}
                      className="mt-3 w-full rounded-[10px] border border-line bg-white p-4 text-[16px] leading-relaxed text-ink focus:border-wine focus:outline-none"
                    />
                    <div className="mt-3 flex items-center gap-4">
                      <button type="button" onClick={() => setSignsMsg(write(SIGNS_KEY, signs) ? "Salvo neste aparelho." : "Não foi possível salvar.")} className="btn-line">
                        Salvar sinais
                      </button>
                      <span className="text-[13px] text-ink-soft" aria-live="polite">{signsMsg}</span>
                    </div>
                  </div>
                </details>
              </div>
            </div>
          ))}

        {/* ============ 2. GRÁFICOS ============ */}
        {tab === "graficos" && (
          <div className="space-y-8">
            <PeriodPicker period={period} setPeriod={setPeriod} />
            {!ready ? (
              <div className="h-64" />
            ) : withData.length === 0 ? (
              <Empty onGo={() => go("registrar")} />
            ) : (
              <>
                <Stats withData={withData.length} total={days.length} avgMood={avgMood} avgSleep={avgSleep} records={days.reduce((n, d) => n + d.items.length, 0)} />
                <ChartCard title="Seu humor dia a dia" help="Cada ponto é o seu humor médio no dia. As faixas coloridas mostram se ele ficou mais para baixo, estável ou acelerado. Dias sem registro ficam em branco.">
                  <MoodLine days={days} />
                </ChartCard>
                <div className="grid gap-8 lg:grid-cols-2">
                  <ChartCard title="Como foram seus dias" help="Quantos dias você passou em cada faixa de humor no período.">
                    <Distribution days={days} />
                  </ChartCard>
                  <ChartCard title="O que você mais sentiu" help="Os sentimentos que você marcou com mais frequência.">
                    {topFeelings.length ? (
                      <ul className="space-y-2.5">
                        {topFeelings.map(([f, n]) => (
                          <li key={f} className="grid grid-cols-[minmax(0,130px)_1fr_40px] items-center gap-3 text-[13.5px]">
                            <span className="text-ink-soft">{f}</span>
                            <span className="h-5 rounded-full bg-sand-100">
                              <span className="block h-5 rounded-full bg-wine/70" style={{ width: `${(n / topFeelings[0][1]) * 100}%` }} />
                            </span>
                            <span className="text-right text-ink">{n}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-[14px] italic text-ink-mute">Marque sentimentos em “Quer contar mais?” para vê-los aqui.</p>
                    )}
                  </ChartCard>
                </div>
                <ChartCard
                  title="Sono e energia"
                  help="As barras verdes são as horas de sono de cada noite. A linha vinho mostra sua energia (1 a 5). Ver os dois juntos ajuda a perceber como o sono se relaciona com o seu dia."
                >
                  <SleepEnergy days={days} />
                </ChartCard>
                <p className="rounded-[12px] border border-line bg-sand-100 px-5 py-4 text-[13.5px] leading-relaxed text-ink-soft">
                  Os gráficos apenas organizam o que você registrou. Eles não interpretam, não preveem episódios e não indicam diagnóstico. Se notar
                  mudanças que preocupam você, converse com sua equipe de saúde.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button type="button" onClick={() => go("medico")} className="btn-wine">Levar ao médico →</button>
                  <button type="button" onClick={() => go("registrar")} className="btn-line">Novo registro</button>
                </div>
              </>
            )}
          </div>
        )}

        {/* ============ 3. LEVAR AO MÉDICO ============ */}
        {tab === "medico" && (
          <div className="space-y-8">
            <div className="no-print grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
              <div>
                <h2 className="font-display text-[32px] font-medium text-ink">Compartilhe com seu médico</h2>
                <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-ink-soft">
                  O relatório abaixo não tem seu nome nem dados pessoais. Você escolhe se quer imprimir, salvar em PDF ou enviar — e para quem.
                </p>
              </div>
              <PeriodPicker period={period} setPeriod={setPeriod} />
            </div>

            {withData.length === 0 ? (
              <Empty onGo={() => go("registrar")} />
            ) : (
              <>
                <div className="no-print flex flex-wrap items-center gap-x-6 gap-y-2">
                  <label className="flex min-h-[40px] items-center gap-2 text-[14px] text-ink-soft">
                    <input type="checkbox" checked={includeNotes} onChange={(e) => setIncludeNotes(e.target.checked)} className="h-5 w-5 accent-[#6E2531]" />
                    Incluir minhas notas
                  </label>
                  <label className="flex min-h-[40px] items-center gap-2 text-[14px] text-ink-soft">
                    <input type="checkbox" checked={includeSigns} onChange={(e) => setIncludeSigns(e.target.checked)} className="h-5 w-5 accent-[#6E2531]" />
                    Incluir meus sinais pessoais
                  </label>
                </div>
                <div className="no-print flex flex-wrap gap-2">
                  <button type="button" onClick={() => window.print()} className="btn-wine">Imprimir ou salvar PDF</button>
                  <a href={`https://wa.me/?text=${encodeURIComponent(summaryText())}`} target="_blank" rel="noopener noreferrer" className="btn-line">
                    Enviar pelo WhatsApp
                  </a>
                  <button type="button" onClick={() => copy(summaryText())} className="btn-line">Copiar resumo</button>
                  <button type="button" onClick={exportCsv} className="btn-line">Planilha (CSV)</button>
                </div>
                {msg && <p className="no-print text-[14px] text-ink-soft" aria-live="polite">{msg}</p>}

                {/* Relatório */}
                <article id="relatorio" className="rounded-[16px] border border-line bg-white p-5 sm:p-8">
                  <header className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-5">
                    <div>
                      <p className="label">Relatório de humor</p>
                      <h3 className="mt-1 font-display text-[28px] font-medium text-ink">
                        {first && dm(first)} a {last && dm(last)}
                      </h3>
                    </div>
                    <p className="text-[12.5px] text-ink-mute">Gerado em {new Date().toLocaleDateString("pt-BR")} · Comunidade Bipolar</p>
                  </header>
                  <div className="mt-6">
                    <Stats withData={withData.length} total={days.length} avgMood={avgMood} avgSleep={avgSleep} records={days.reduce((n, d) => n + d.items.length, 0)} compact />
                  </div>
                  <h4 className="mt-8 text-[13px] uppercase tracking-[0.16em] text-ink">Humor dia a dia</h4>
                  <div className="mt-3"><MoodLine days={days} /></div>
                  <h4 className="mt-6 text-[13px] uppercase tracking-[0.16em] text-ink">Sono (barras) e energia (linha)</h4>
                  <div className="mt-3"><SleepEnergy days={days} /></div>
                  <h4 className="mt-6 text-[13px] uppercase tracking-[0.16em] text-ink">Registros</h4>
                  <div className="mt-3 overflow-x-auto">
                    <table className="w-full min-w-[560px] text-left text-[13px]">
                      <thead>
                        <tr className="border-b border-line text-ink-mute">
                          <th className="py-2 pr-3 font-normal">Dia</th>
                          <th className="py-2 pr-3 font-normal">Humor</th>
                          <th className="py-2 pr-3 font-normal">Energia</th>
                          <th className="py-2 pr-3 font-normal">Sono</th>
                          <th className="py-2 font-normal">Sentimentos{includeNotes ? " e notas" : ""}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {withData
                          .slice()
                          .reverse()
                          .map((d) => (
                            <tr key={d.iso} className="border-b border-line/60 align-top text-ink-soft">
                              <td className="py-2 pr-3 text-ink">{dm(d.d)}</td>
                              <td className="py-2 pr-3">
                                <span className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full align-middle" style={{ background: moodOf(d.mood!).c }} />
                                {moodOf(d.mood!).l}
                              </td>
                              <td className="py-2 pr-3">{d.energy !== null ? `${Math.round(d.energy)}/5` : "—"}</td>
                              <td className="py-2 pr-3">{d.sleep !== null ? fmtH(d.sleep) : "—"}</td>
                              <td className="py-2">
                                {d.feelings.join(", ")}
                                {includeNotes && d.notes.length > 0 && <span className="block italic text-ink-mute">{d.notes.join(" / ")}</span>}
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                  {includeSigns && signs && (
                    <div className="mt-6 rounded-[10px] bg-sand-100 p-4 text-[13.5px] text-ink-soft">
                      <span className="text-ink">Meus sinais pessoais: </span>
                      {signs}
                    </div>
                  )}
                  <p className="mt-6 text-[12px] italic text-ink-mute">Registro pessoal e anônimo, sem valor diagnóstico.</p>
                </article>
              </>
            )}

            <details className="no-print rounded-[14px] border border-line bg-sand-50">
              <summary className="flex min-h-[56px] cursor-pointer items-center justify-between px-5 text-[15px] text-ink">
                Criar um cartão “Como estou hoje” para as redes (opcional) <span aria-hidden className="text-wine">+</span>
              </summary>
              <div className="grid gap-6 border-t border-line p-5 sm:grid-cols-[260px_1fr] sm:items-start">
                <canvas ref={canvasRef} className="w-full max-w-[260px] rounded-[10px] border border-line" aria-label="Prévia do cartão" />
                <div>
                  <p className="text-[14px] leading-relaxed text-ink-soft">Usa o seu último registro. Não mostra nome, notas nem histórico.</p>
                  <label className="mt-4 block">
                    <span className="label">Frase</span>
                    <select value={phrase} onChange={(e) => setPhrase(e.target.value)} className="mt-2 h-12 w-full rounded-[10px] border border-line bg-white px-3 text-[16px] text-ink">
                      {PHRASES.map((p) => (
                        <option key={p}>{p}</option>
                      ))}
                    </select>
                  </label>
                  <button type="button" onClick={shareCard} className="btn-wine mt-4">Compartilhar ou baixar</button>
                </div>
              </div>
            </details>
          </div>
        )}
      </div>

      {/* Apagar tudo */}
      {ready && list.length > 0 && (
        <div className="no-print mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 text-[13px] text-ink-mute">
          <span>{list.length} registro(s) guardados só neste aparelho.</span>
          {!confirmWipe ? (
            <button type="button" onClick={() => setConfirmWipe(true)} className="min-h-[40px] uppercase tracking-[0.14em] hover:text-wine">
              Apagar todos os meus registros
            </button>
          ) : (
            <span className="flex flex-wrap items-center gap-3 rounded-[10px] bg-[#F3E6DF] px-4 py-2 text-ink">
              Apagar tudo deste aparelho? Não dá para desfazer.
              <button type="button" onClick={wipe} className="btn !min-h-[36px] bg-wine !px-4 text-white">Apagar</button>
              <button type="button" onClick={() => setConfirmWipe(false)} className="uppercase tracking-[0.14em] text-ink-soft">Cancelar</button>
            </span>
          )}
        </div>
      )}
    </div>
  );
}

function PeriodPicker({ period, setPeriod }: { period: number; setPeriod: (n: number) => void }) {
  return (
    <div className="no-print flex items-center gap-2" role="group" aria-label="Período">
      <span className="mr-1 text-[13px] text-ink-mute">Período:</span>
      {[7, 30, 90].map((n) => (
        <button
          key={n}
          type="button"
          aria-pressed={period === n}
          onClick={() => setPeriod(n)}
          className={`min-h-[42px] rounded-full border px-4 text-[14px] ${period === n ? "border-wine bg-wine text-white" : "border-line bg-white text-ink-soft hover:border-wine"}`}
        >
          {n} dias
        </button>
      ))}
    </div>
  );
}

function Stats({ withData, total, avgMood, avgSleep, records, compact }: { withData: number; total: number; avgMood: number | null; avgSleep: number | null; records: number; compact?: boolean }) {
  const items = [
    ["Dias registrados", `${withData} de ${total}`],
    ["Humor médio", avgMood === null ? "—" : moodOf(avgMood).l],
    ["Sono médio", avgSleep === null ? "—" : fmtH(avgSleep)],
    ["Registros", String(records)],
  ];
  return (
    <dl className={`grid grid-cols-2 gap-3 ${compact ? "" : "lg:grid-cols-4"} sm:grid-cols-4`}>
      {items.map(([k, v]) => (
        <div key={k} className="rounded-[12px] bg-sand-100 px-4 py-4">
          <dt className="text-[11px] uppercase tracking-[0.14em] text-ink-mute">{k}</dt>
          <dd className="mt-1 font-display text-[24px] font-medium leading-tight text-ink">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function ChartCard({ title, help, children }: { title: string; help: string; children: React.ReactNode }) {
  return (
    <section className="rounded-[16px] border border-line bg-sand-50 p-5 sm:p-6">
      <h3 className="font-display text-[26px] font-medium text-ink">{title}</h3>
      <p className="mt-1 max-w-2xl text-[13.5px] leading-relaxed text-ink-soft">{help}</p>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Empty({ onGo }: { onGo: () => void }) {
  return (
    <div className="rounded-[16px] border border-dashed border-line bg-sand-100 px-6 py-12 text-center">
      <p className="font-display text-[26px] text-ink">Ainda não há registros neste período</p>
      <p className="mx-auto mt-2 max-w-sm text-[14px] leading-relaxed text-ink-soft">Faça seu primeiro registro — leva menos de um minuto. Com alguns dias, seus gráficos aparecem aqui.</p>
      <button type="button" onClick={onGo} className="btn-wine mt-6">Registrar agora</button>
    </div>
  );
}
