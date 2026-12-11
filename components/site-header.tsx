import { TxirbilLogo } from "@/components/txirbil-logo";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-industrial-200 bg-industrial-50/95 backdrop-blur-xl dark:border-white/10 dark:bg-industrial-900/95">
      <nav className="mx-auto flex min-h-18 w-full max-w-7xl items-center justify-between gap-4 px-5 py-3 lg:px-8">
        <Link href="/" aria-label="Ir al inicio de TXIRBIL">
          <TxirbilLogo />
        </Link>

        <div className="hidden items-center gap-7 text-sm font-semibold lg:flex">
          <a className="transition hover:text-viruta-600" href="#empresa">
            Empresa
          </a>
          <a className="transition hover:text-viruta-600" href="#sectores">
            Sectores
          </a>
          <a className="transition hover:text-viruta-600" href="#capacidad">
            Capacidades
          </a>
        </div>

        <Link
          href="/protected"
          className="inline-flex min-h-11 items-center gap-2 bg-industrial-900 px-4 py-2 text-sm font-bold text-white transition hover:bg-viruta-600 dark:bg-white dark:text-industrial-900 dark:hover:bg-viruta-500 dark:hover:text-white"
        >
          <span className="hidden sm:inline">Acceso a planta</span>
          <span className="sm:hidden">Acceder</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </nav>
    </header>
  );
}
