import { TxirbilLogo } from "@/components/txirbil-logo";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-950/15 bg-[#f5f3ec]/90 backdrop-blur-xl dark:border-white/15 dark:bg-[#101318]/90">
      <nav className="mx-auto flex min-h-18 w-full max-w-[1440px] items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:px-14">
        <Link href="/" aria-label="Ir al inicio de TXIRBIL">
          <TxirbilLogo />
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

        <Link
          href="/protected"
          className="inline-flex min-h-11 items-center gap-2 bg-slate-950 px-4 py-2 text-sm font-bold text-white transition hover:bg-[#4e67ff] dark:bg-[#dfff55] dark:text-slate-950 dark:hover:bg-white"
        >
          <span className="hidden sm:inline">Acceso a planta</span>
          <span className="sm:hidden">Acceder</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </nav>
    </header>
  );
}
