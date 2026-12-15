import Link from "next/link";

export default function NotFound() {
  return (
    <div className="px-6 py-24 text-center">
      <p className="label">Erro 404</p>
      <h1 className="mt-3 font-display text-[44px] text-ink">Esta página saiu da estante</h1>
      <p className="mt-3 text-[15px] text-ink-soft">O endereço pode ter mudado. Que tal voltar para a biblioteca?</p>
      <Link href="/biblioteca/" className="btn-wine mt-8">
        Ir para a biblioteca
      </Link>
    </div>
  );
}
