import { ProtectedPageHeader } from "@/components/protected-page-header";

export default function PlantaPage() {
  return (
    <div className="space-y-8">
      <ProtectedPageHeader
        title="Partes e incidencias"
        description="Registra los partes de producción y consulta las incidencias de cada turno."
      />
      <section className="min-h-72 border border-dashed border-industrial-200 bg-white p-6 dark:border-white/15 dark:bg-industrial-800">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-industrial-700 dark:text-industrial-200">
          Módulo en preparación
        </p>
      </section>
    </div>
  );
}
