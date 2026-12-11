import { EnvVarWarning } from "@/components/env-var-warning";
import { AuthButton } from "@/components/auth-button";
import { hasEnvVars } from "@/lib/utils";
import { Factory, Menu } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-950/15 bg-[#f5f3ec]/90 backdrop-blur-xl dark:border-white/15 dark:bg-[#101318]/90">
      <nav className="mx-auto flex h-18 w-full max-w-[1440px] items-center justify-between px-5 py-3 sm:px-8 lg:px-14">
        <Link href="/" className="flex items-center gap-3 font-black tracking-tight">
          <span className="flex h-10 w-10 items-center justify-center bg-slate-950 text-[#dfff55] dark:bg-[#dfff55] dark:text-slate-950">
            <Factory className="h-5 w-5" />
          </span>
          <span>
            TXIRBIL
            <span className="ml-2 hidden text-xs font-bold uppercase tracking-[0.16em] text-slate-500 sm:inline">
              Planta 4.0
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 text-sm font-bold lg:flex">
          <a className="transition hover:text-[#4e67ff]" href="#planta">
            Plataforma
          </a>
          <a className="transition hover:text-[#4e67ff]" href="#empresa">
            Empresa
          </a>
          <a className="transition hover:text-[#4e67ff]" href="#sectores">
            Sectores
          </a>
          <a className="transition hover:text-[#4e67ff]" href="#maquinas">
            Máquinas
          </a>
        </div>

        {!hasEnvVars ? (
          <EnvVarWarning />
        ) : (
          <Suspense fallback={<Menu className="h-5 w-5 lg:hidden" />}>
            <AuthButton />
          </Suspense>
        )}
      </nav>
    </header>
  );
}
