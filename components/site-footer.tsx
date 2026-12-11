import { ThemeSwitcher } from "@/components/theme-switcher";
import { TxirbilLogo } from "@/components/txirbil-logo";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-industrial-200 bg-white dark:border-white/10 dark:bg-industrial-900">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[1fr_auto_auto] lg:items-end lg:px-8">
        <div>
          <TxirbilLogo />
          <p className="mt-4 text-xs text-industrial-700 dark:text-industrial-200">
            © {new Date().getFullYear()} TXIRBIL Mecanizados S.L.
          </p>
        </div>
        <nav
          aria-label="Información legal"
          className="flex flex-wrap gap-5 text-sm font-semibold"
        >
          <Link className="hover:text-viruta-600" href="/legal/aviso-legal">
            Aviso legal
          </Link>
          <Link className="hover:text-viruta-600" href="/legal/privacidad">
            Privacidad
          </Link>
          <Link className="hover:text-viruta-600" href="/legal/cookies">
            Cookies
          </Link>
        </nav>
        <ThemeSwitcher />
      </div>
    </footer>
  );
}
