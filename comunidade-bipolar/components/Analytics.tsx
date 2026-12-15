"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { captureOrigin, getOrigin } from "@/lib/track";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export default function Analytics() {
  const path = usePathname();
  const first = useRef(true);

  useEffect(() => {
    captureOrigin();
  }, []);

  // page_view em navegações internas (o GA4 só registra a primeira sozinho)
  useEffect(() => {
    if (first.current) {
      first.current = false; // a primeira visualização já é enviada pelo gtag('config')
      return;
    }
    if (!GA_ID || typeof window.gtag !== "function") return;
    const o = getOrigin();
    window.gtag("event", "page_view", { page_path: path, page_location: window.location.href, traffic_source: o.source });
  }, [path]);

  if (!GA_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}',{send_page_view:true});`}
      </Script>
    </>
  );
}
