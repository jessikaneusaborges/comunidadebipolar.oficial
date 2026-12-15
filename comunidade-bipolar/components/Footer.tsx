import Link from "next/link";
import { affiliateNotice, healthNotice, site } from "@/lib/site";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-[#34382A] text-sand/80">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-6 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.3fr_1.2fr_0.8fr_1fr] lg:px-12">
        <div>
          <Logo light />
          <p className="mt-6 max-w-xs text-[14px] leading-relaxed">{site.description}</p>
          <a href={`mailto:${site.email}`} className="mt-4 inline-block break-all text-[14px] text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
            {site.email}
          </a>
        </div>
        <FooterCol title="Comunidade">
          <FooterLink href="/medidor-de-humor/">Meu humor</FooterLink>
          <FooterLink href="/guia/">Guia sobre bipolaridade</FooterLink>
          <FooterLink href="/profissionais/">Profissionais</FooterLink>
          <FooterLink href="/guia/sinais-de-alerta/">Sinais de alerta</FooterLink>
          <FooterLink href="/biblioteca/">Livros</FooterLink>
        </FooterCol>
        <FooterCol title="Projeto">
          <FooterLink href="/sobre/">Sobre</FooterLink>
          <FooterLink href="/contato/">Contato</FooterLink>
          <FooterLink href="/profissionais/#participar">Sou profissional</FooterLink>
          <li>
            <a href={site.tiktokUrl} target="_blank" rel="noopener noreferrer" className="inline-block py-1 hover:text-white">TikTok</a>
          </li>
        </FooterCol>
        <FooterCol title="Transparência">
          <FooterLink href="/politica-de-privacidade/">Política de privacidade</FooterLink>
          <FooterLink href="/termos-de-uso/">Termos de uso</FooterLink>
          <FooterLink href="/aviso-de-afiliados/">Aviso de afiliados</FooterLink>
        </FooterCol>
      </div>
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div className="grid gap-5 border-t border-white/15 py-8 text-[13px] leading-relaxed md:grid-cols-2">
          <p><span className="text-white">Aviso de afiliados.</span> {affiliateNotice}</p>
          <p>
            <span className="text-white">Aviso de saúde.</span> {healthNotice} Se você estiver em sofrimento, procure um profissional ou ligue
            para o <span className="text-white">CVV — 188</span> (24 horas, gratuito). Em emergência, ligue <span className="text-white">192</span>.
          </p>
        </div>
        <p className="border-t border-white/15 py-6 text-[12px] uppercase tracking-[0.18em] text-sand/55">
          © {new Date().getFullYear()} Comunidade Bipolar
        </p>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-[11px] uppercase tracking-label text-white">{title}</h3>
      <ul className="mt-5 space-y-1.5 text-[14px]">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="inline-block py-1 transition-colors hover:text-white">{children}</Link>
    </li>
  );
}
