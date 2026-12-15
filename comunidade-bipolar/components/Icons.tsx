import type { ThemeId } from "@/lib/books";

type P = { className?: string };
const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const LeafIcon = ({ className }: P) => (
  <svg viewBox="0 0 32 32" className={className} {...base}>
    <path d="M6 26c2-9 8-16 20-19-1 11-7 18-16 18" />
    <path d="M6 26c4-6 8-10 13-13" />
    <path d="M12 22l-1-5M16 18l3 1" />
  </svg>
);

export const ArrowRight = ({ className }: P) => (
  <svg viewBox="0 0 20 20" className={className} {...base} strokeWidth={1.8}>
    <path d="M4 10h12M11 5l5 5-5 5" />
  </svg>
);

export const ExternalIcon = ({ className }: P) => (
  <svg viewBox="0 0 20 20" className={className} {...base} strokeWidth={1.7}>
    <path d="M11 4h5v5M16 4l-7 7M14 12v3.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5H8" />
  </svg>
);

export const BookIcon = ({ className }: P) => (
  <svg viewBox="0 0 20 20" className={className} {...base}>
    <path d="M3 4.5C5 3.5 7.5 3.5 10 5c2.5-1.5 5-1.5 7-.5v11c-2-1-4.5-1-7 .5-2.5-1.5-5-1.5-7-.5z" />
    <path d="M10 5v10.5" />
  </svg>
);

export const UserIcon = ({ className }: P) => (
  <svg viewBox="0 0 20 20" className={className} {...base}>
    <circle cx="10" cy="7" r="3" />
    <path d="M4 17c.8-3 3.2-4.5 6-4.5s5.2 1.5 6 4.5" />
  </svg>
);

export const SearchIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...base} strokeWidth={1.7}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="M16 16l4.5 4.5" />
  </svg>
);

export const TikTokIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
    <path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.2v12.4a2.6 2.6 0 1 1-1.8-2.5V9.7a5.8 5.8 0 1 0 5 5.7V9.1a7.4 7.4 0 0 0 4.3 1.4V7.3a4.3 4.3 0 0 1-3.2-1.5z" />
  </svg>
);

export const MailIcon = ({ className }: P) => (
  <svg viewBox="0 0 32 32" className={className} {...base}>
    <rect x="5" y="8" width="22" height="16" rx="1.5" />
    <path d="M5.5 9l10.5 8 10.5-8" />
  </svg>
);

export const HeartIcon = ({ className }: P) => (
  <svg viewBox="0 0 20 20" className={className} {...base}>
    <path d="M10 16.5S3 12.3 3 7.6A3.6 3.6 0 0 1 10 6a3.6 3.6 0 0 1 7 1.6c0 4.7-7 8.9-7 8.9z" />
  </svg>
);

export const MenuIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...base} strokeWidth={1.8}>
    <path d="M4 7h16M4 12h16M4 17h10" />
  </svg>
);

export const CloseIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...base} strokeWidth={1.8}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

/* Ícones dos temas (linha fina, mesmo estilo da referência) */
export function ThemeIcon({ id, className }: { id: ThemeId; className?: string }) {
  switch (id) {
    case "entender":
      return (
        <svg viewBox="0 0 32 32" className={className} {...base}>
          <path d="M16 6c-4.5 0-8 3.2-8 7.4 0 2.4 1.2 4.3 2.8 5.6.7.6 1.2 1.5 1.2 2.5V23h8v-1.5c0-1 .5-1.9 1.2-2.5 1.6-1.3 2.8-3.2 2.8-5.6C24 9.2 20.5 6 16 6z" />
          <path d="M13 26.5h6M16 10.5v5M13.5 13h5" />
        </svg>
      );
    case "diagnostico":
      return (
        <svg viewBox="0 0 32 32" className={className} {...base}>
          <rect x="8" y="6" width="16" height="21" rx="2" />
          <path d="M12.5 6V4.5h7V6M12 13h8M12 17.5h8M12 22h5" />
        </svg>
      );
    case "tratamento":
      return (
        <svg viewBox="0 0 32 32" className={className} {...base}>
          <path d="M16 27c-5-3.5-9-7.4-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 4.6-4 8.5-9 12z" />
          <path d="M11 16h3l1.5-3 2.5 6 1.5-3h2" />
        </svg>
      );
    case "familia":
      return (
        <svg viewBox="0 0 32 32" className={className} {...base}>
          <circle cx="11" cy="10" r="3" />
          <circle cx="21.5" cy="11.5" r="2.5" />
          <path d="M5 25c.6-4.3 3-6.5 6-6.5s5.4 2.2 6 6.5M17.5 20c1-1.2 2.4-1.9 4-1.9 2.6 0 4.5 1.9 5 5.4" />
        </svg>
      );
    case "guias":
      return (
        <svg viewBox="0 0 32 32" className={className} {...base}>
          <path d="M5 8c3.5-1.6 7.5-1.6 11 .6 3.5-2.2 7.5-2.2 11-.6v17c-3.5-1.6-7.5-1.6-11 .6-3.5-2.2-7.5-2.2-11-.6z" />
          <path d="M16 8.6v17" />
        </svg>
      );
    case "relatos":
      return (
        <svg viewBox="0 0 32 32" className={className} {...base}>
          <path d="M23.5 5.5l3 3L13 22l-4 1 1-4z" />
          <path d="M20.5 8.5l3 3M6 27h20" />
        </svg>
      );
  }
}

export const CheckIcon = ({ className }: P) => (
  <svg viewBox="0 0 20 20" className={className} {...base} strokeWidth={1.4}>
    <path d="M3.5 10.5l4 4L16.5 5.5" />
  </svg>
);

export const ShieldIcon = ({ className }: P) => (
  <svg viewBox="0 0 32 32" className={className} {...base}>
    <path d="M16 4l10 4v7c0 6.5-4.3 11-10 13-5.7-2-10-6.5-10-13V8z" />
    <path d="M11.5 16l3 3 6-6.5" />
  </svg>
);

export const BrainIcon = ({ className }: P) => (
  <svg viewBox="0 0 32 32" className={className} {...base}>
    <path d="M16 6.5c-1.3-1.6-4-1.8-5.4-.3-1.8-.2-3.3 1.2-3.2 3-1.7.7-2.5 2.6-1.7 4.3-1.2 1.2-1.2 3.3.1 4.5-.6 1.8.4 3.8 2.3 4.2.3 1.9 2.2 3.1 4 2.6 1.1 1.3 3 1.5 3.9.2z" />
    <path d="M16 6.5c1.3-1.6 4-1.8 5.4-.3 1.8-.2 3.3 1.2 3.2 3 1.7.7 2.5 2.6 1.7 4.3 1.2 1.2 1.2 3.3-.1 4.5.6 1.8-.4 3.8-2.3 4.2-.3 1.9-2.2 3.1-4 2.6-1.1 1.3-3 1.5-3.9.2z" />
    <path d="M16 6.5V25M11 11c1 .3 1.8 1 2 2M10 17c1.2-.2 2.4.3 3 1.3M21 11c-1 .3-1.8 1-2 2M22 17c-1.2-.2-2.4.3-3 1.3" />
  </svg>
);

export const SproutIcon = ({ className }: P) => (
  <svg viewBox="0 0 32 32" className={className} {...base}>
    <path d="M16 27V14" />
    <path d="M16 15c0-4.5 3.5-8 9-8 0 5-3.5 8.5-9 8z" />
    <path d="M16 18c0-3.8-3-6.8-8-6.8 0 4.3 3 7 8 6.8z" />
  </svg>
);
