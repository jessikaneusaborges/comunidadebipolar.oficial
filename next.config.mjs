/** @type {import('next').NextConfig} */
const base = process.env.PREVIEW_BASE || ""; // usado só para gerar a prévia; deixe vazio no site real
const nextConfig = {
  // Gera um site 100% estático na pasta /out (funciona em Vercel, Netlify, Hostinger, GitHub Pages…)
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: base },
  ...(base ? { basePath: base } : {}),
};
export default nextConfig;
