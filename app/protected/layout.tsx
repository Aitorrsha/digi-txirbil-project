import { PrivateNavigation } from "@/components/private-navigation";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

// Todo lo que esté dentro de /protected exige haber iniciado sesión
// (lo controla proxy.ts + lib/supabase/proxy.ts).
export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) {
    redirect("/auth/login");
  }

  const email = String(data.claims.email ?? "Usuario conectado");

  return (
    <div className="min-h-svh bg-industrial-50 text-industrial-900 dark:bg-industrial-900 dark:text-white">
      <PrivateNavigation email={email} />
      <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:ml-72 lg:max-w-none lg:px-10 lg:py-12">
        {children}
      </main>
    </div>
  );
}
