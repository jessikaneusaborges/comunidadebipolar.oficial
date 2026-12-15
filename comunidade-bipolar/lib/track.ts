// Rastreamento de cliques e da origem do tráfego (GA4).
// Funciona mesmo sem GA configurado (os eventos ficam também em window.dataLayer).

type Params = Record<string, string | number | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const KEY = "el_origem";

/** Guarda a origem da visita (utm_*, ou referrer como tiktok.com) na sessão. */
export function captureOrigin() {
  if (typeof window === "undefined") return;
  try {
    if (sessionStorage.getItem(KEY)) return;
    const q = new URLSearchParams(window.location.search);
    let source = q.get("utm_source") || "";
    if (!source && document.referrer) {
      try {
        const host = new URL(document.referrer).hostname.replace(/^www\./, "");
        if (host !== window.location.hostname) source = host.includes("tiktok") ? "tiktok" : host;
      } catch {}
    }
    const origin = {
      source: source || "direto",
      medium: q.get("utm_medium") || "",
      campaign: q.get("utm_campaign") || "",
      content: q.get("utm_content") || "",
    };
    sessionStorage.setItem(KEY, JSON.stringify(origin));
  } catch {}
}

export function getOrigin(): Record<string, string> {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}

export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  const o = getOrigin();
  const payload = {
    ...params,
    traffic_source: o.source,
    traffic_medium: o.medium,
    traffic_campaign: o.campaign,
    page_path: window.location.pathname,
  };
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag === "function") {
    window.gtag("event", event, { ...payload, transport_type: "beacon" });
  } else {
    window.dataLayer.push({ event, ...payload });
  }
}
