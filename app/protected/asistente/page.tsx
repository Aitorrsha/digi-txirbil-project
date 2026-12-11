import { ProtectedPageHeader } from "@/components/protected-page-header";

export default function AsistentePage() {
  return (
    <div className="space-y-8">
      <ProtectedPageHeader
        title="Asistente IA"
        description="Consulta información de la planta en lenguaje natural con ayuda de inteligencia artificial."
      />
      <section className="min-h-72 border border-dashed border-industrial-200 bg-white p-6 dark:border-white/15 dark:bg-industrial-800">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-industrial-700 dark:text-industrial-200">
          Módulo en preparación
        </p>
      </section>
    </div>
  );
}
