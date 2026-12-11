import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de cookies | TXIRBIL Planta 4.0",
};

export default function CookiesPage() {
  return (
    <section className="max-w-3xl">
      <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-viruta-600">
        Información legal
      </p>
      <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
        Política de cookies
      </h1>
      <p className="mt-8 text-lg leading-8 text-industrial-700 dark:text-industrial-200">
        Esta página contendrá la información sobre cookies cuando se complete
        el contenido del proyecto.
      </p>
    </section>
  );
}
