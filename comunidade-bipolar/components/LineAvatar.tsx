/** Retratos em traço contínuo, sem rosto — originais da Comunidade Bipolar. */
export default function LineAvatar({ variant = "a", className = "" }: { variant?: "a" | "b" | "c"; className?: string }) {
  const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      {variant === "a" && (
        <g {...stroke}>
          {/* cabelo longo */}
          <path d="M100 30c-30 0-46 22-46 52 0 22-6 40-20 54 16 2 30-4 38-14" />
          <path d="M100 30c30 0 46 22 46 52 0 22 6 40 20 54-16 2-30-4-38-14" />
          <path d="M100 40c-20 0-32 16-32 38 0 26 14 46 32 46s32-20 32-46c0-22-12-38-32-38z" />
          <path d="M86 124c-2 10-8 18-22 24-22 8-38 18-46 36" />
          <path d="M114 124c2 10 8 18 22 24 22 8 38 18 46 36" />
          <path d="M70 60c14 6 34 4 48-10" />
        </g>
      )}
      {variant === "b" && (
        <g {...stroke}>
          {/* cabelo curto */}
          <path d="M66 74c-4-28 14-46 36-46 24 0 40 16 36 44" />
          <path d="M70 58c10-10 30-14 46-6 8 4 14 10 18 18" />
          <path d="M68 74c0 32 14 52 34 52s34-20 34-52" />
          <path d="M88 126v14c-8 8-30 12-48 22-12 7-18 14-22 22" />
          <path d="M116 126v14c8 8 30 12 48 22 12 7 18 14 22 22" />
        </g>
      )}
      {variant === "c" && (
        <g {...stroke}>
          {/* coque */}
          <path d="M100 18c-10 0-16 6-16 14s6 12 16 12 16-4 16-12-6-14-16-14z" />
          <path d="M100 44c-22 0-36 16-36 40 0 26 14 44 36 44s36-18 36-44c0-24-14-40-36-40z" />
          <path d="M66 72c12-14 30-20 52-14" />
          <path d="M90 128c-2 8-10 14-26 20-20 8-34 18-42 36" />
          <path d="M110 128c2 8 10 14 26 20 20 8 34 18 42 36" />
        </g>
      )}
    </svg>
  );
}
