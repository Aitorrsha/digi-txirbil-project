import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ProtectedPageHeader } from "@/components/protected-page-header";

export default async function ProtectedPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims) {
    redirect("/auth/login");
  }

  return (
    <div className="space-y-8">
      <ProtectedPageHeader
        title="Panel de control"
        description="Consulta la información principal de producción, calidad y mantenimiento desde una vista central."
      />
      <section
        aria-label="Contenido del panel de control"
        className="min-h-72 border border-dashed border-industrial-200 bg-white p-6 dark:border-white/15 dark:bg-industrial-800"
      >
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-industrial-700 dark:text-industrial-200">
          Módulo en preparación
        </p>
      </section>
    </div>
  );
}
