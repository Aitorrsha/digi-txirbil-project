"use client";

import { LogoutButton } from "@/components/logout-button";
import { TxirbilLogo } from "@/components/txirbil-logo";
import {
  Bot,
  ClipboardCheck,
  Factory,
  House,
  LayoutDashboard,
  Menu,
  PackageSearch,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navigation = [
  {
    href: "/protected",
    label: "Panel de control",
    icon: LayoutDashboard,
  },
  {
    href: "/protected/ordenes",
    label: "Órdenes de fabricación",
    icon: PackageSearch,
  },
  {
    href: "/protected/planta",
    label: "Partes e incidencias",
    icon: Factory,
  },
  {
    href: "/protected/calidad",
    label: "Calidad",
    icon: ClipboardCheck,
  },
  {
    href: "/protected/asistente",
    label: "Asistente IA",
    icon: Bot,
  },
];

function NavigationLinks({ pathname }: { pathname: string }) {
  return (
    <nav aria-label="Navegación principal" className="space-y-1">
      {navigation.map(({ href, label, icon: Icon }) => {
        const isActive = pathname === href;

        return (
          <Link
            key={href}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={`flex min-h-11 items-center gap-3 border-l-2 px-3 py-2 text-sm font-semibold transition ${
              isActive
                ? "border-viruta-500 bg-white/10 text-white"
                : "border-transparent text-industrial-200 hover:border-industrial-700 hover:bg-white/5 hover:text-white"
            }`}
          >
            <Icon className="h-5 w-5 shrink-0" />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function PrivateNavigation({ email }: { email: string }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-industrial-200 bg-industrial-50 px-4 dark:border-white/10 dark:bg-industrial-900 lg:hidden">
        <Link href="/protected" aria-label="Ir al panel de control">
          <TxirbilLogo compact />
        </Link>
        <button
          type="button"
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
          className="flex h-11 w-11 items-center justify-center border border-industrial-200 bg-white text-industrial-900 dark:border-white/20 dark:bg-industrial-800 dark:text-white"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {isOpen && (
        <div className="fixed inset-x-0 top-16 z-40 border-b border-industrial-700 bg-industrial-900 p-4 shadow-xl lg:hidden">
          <NavigationLinks pathname={pathname} />
          <div className="mt-5 border-t border-white/10 pt-5">
            <p className="mb-3 truncate font-mono text-xs text-industrial-200">
              {email}
            </p>
            <div className="flex flex-col gap-2">
              <Link
                href="/"
                className="flex min-h-11 items-center gap-3 border border-white/20 px-3 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <House className="h-5 w-5" />
                Página principal
              </Link>
              <LogoutButton />
            </div>
          </div>
        </div>
      )}

      <aside className="fixed inset-y-0 left-0 hidden w-72 flex-col bg-industrial-900 px-5 py-6 text-white lg:flex">
        <Link href="/protected" aria-label="Ir al panel de control">
          <TxirbilLogo inverted />
        </Link>
        <div className="mt-10">
          <p className="mb-3 px-3 font-mono text-[10px] uppercase tracking-[0.18em] text-industrial-200">
            Navegación
          </p>
          <NavigationLinks pathname={pathname} />
        </div>
        <div className="mt-auto border-t border-white/10 pt-5">
          <p className="mb-3 truncate px-3 font-mono text-xs text-industrial-200">
            {email}
          </p>
          <div className="flex flex-col gap-2 px-3">
            <Link
              href="/"
              className="flex min-h-11 items-center gap-3 border border-white/20 px-3 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <House className="h-5 w-5" />
              Página principal
            </Link>
            <LogoutButton />
          </div>
        </div>
      </aside>
    </>
  );
}
