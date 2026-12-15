"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";
import Logo from "./Logo";
import { ArrowRight, CloseIcon, MenuIcon } from "./Icons";

function isActive(path: string, href: string) {
  if (href === "/") return path === "/";
  return path.startsWith(href.replace(/\/$/, "")) || (href === "/biblioteca/" && path.startsWith("/livros"));
}

export default function Header() {
  const path = usePathname() || "/";
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="relative z-30">
      <div className="border-b border-line/70 bg-sand-50/95">
        <div className="mx-auto flex h-[78px] max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-8 lg:h-[92px] lg:px-12">
          <Logo />

          <nav aria-label="Menu principal" className="hidden lg:block">
            <ul className="flex items-center gap-6 xl:gap-8">
              {nav.map((item) => {
                const active = isActive(path, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`whitespace-nowrap border-b-2 py-1.5 text-[14.5px] transition-colors ${
                        active ? "border-wine text-wine" : "border-transparent text-ink hover:text-wine"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/medidor-de-humor/" className="btn-wine hidden !min-h-[44px] !px-6 sm:inline-flex lg:hidden xl:inline-flex">
              Registrar humor <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex h-11 w-11 items-center justify-center text-ink lg:hidden"
              aria-label="Abrir menu"
              aria-expanded={open}
              aria-controls="menu-mobile"
            >
              <MenuIcon className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Menu mobile */}
      <div className={`fixed inset-0 z-50 overflow-hidden lg:hidden ${open ? "pointer-events-auto visible" : "pointer-events-none invisible"}`} aria-hidden={!open}>
        <div className={`absolute inset-0 bg-ink/35 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`} onClick={() => setOpen(false)} />
        <div
          id="menu-mobile"
          className={`absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-sand-50 transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex h-[78px] items-center justify-between border-b border-line px-6">
            <span className="label">Menu</span>
            <button type="button" onClick={() => setOpen(false)} className="flex h-11 w-11 items-center justify-center" aria-label="Fechar menu" tabIndex={open ? 0 : -1}>
              <CloseIcon className="h-6 w-6 text-ink" />
            </button>
          </div>
          <nav aria-label="Menu mobile" className="flex-1 px-6 py-4">
            <ul className="divide-y divide-line">
              {nav.map((item) => {
                const active = isActive(path, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      tabIndex={open ? 0 : -1}
                      className={`flex items-center justify-between py-4 font-display text-[27px] font-medium ${active ? "text-wine" : "text-ink"}`}
                    >
                      {item.label}
                      {active && <span className="h-px w-6 bg-wine" />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="border-t border-line p-6">
            <a href={site.tiktokUrl} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} className="btn-wine w-full">
              Siga no TikTok
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
