import { ThemeSwitcher } from "@/components/theme-switcher";
import { TxirbilLogo } from "@/components/txirbil-logo";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-950/15 bg-[#f5f3ec] dark:border-white/15 dark:bg-[#101318]">
      <div className="mx-auto grid w-full max-w-[1440px] gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[1fr_auto_auto] lg:items-end lg:px-14">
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
          <Link className="hover:text-[#4e67ff]" href="/legal/aviso-legal">
            Aviso legal
          </Link>
          <Link className="hover:text-[#4e67ff]" href="/legal/privacidad">
            Privacidad
          </Link>
          <Link className="hover:text-[#4e67ff]" href="/legal/cookies">
            Cookies
          </Link>
        </nav>
        <ThemeSwitcher />
      </div>
    </footer>
  );
}
