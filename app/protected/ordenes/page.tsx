import { ProtectedPageHeader } from "@/components/protected-page-header";

export default function OrdenesPage() {
  return (
    <div className="space-y-8">
      <ProtectedPageHeader
        title="Órdenes de fabricación"
        description="Consulta el estado, la planificación y el progreso de las órdenes de fabricación."
      />
      <section className="min-h-72 border border-dashed border-industrial-200 bg-white p-6 dark:border-white/15 dark:bg-industrial-800">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-industrial-700 dark:text-industrial-200">
          Módulo en preparación
        </p>
      </section>
    </div>
  );
}
