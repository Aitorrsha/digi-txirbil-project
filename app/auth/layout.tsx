import { TxirbilLogo } from "@/components/txirbil-logo";
import Link from "next/link";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-svh bg-industrial-50 text-industrial-900 dark:bg-industrial-900 dark:text-white">
      <header className="border-b border-industrial-200 px-5 py-4 dark:border-white/10">
        <div className="mx-auto max-w-7xl">
          <Link href="/" aria-label="Ir al inicio de TXIRBIL">
            <TxirbilLogo />
          </Link>
        </div>
      </header>
      <main className="mx-auto flex min-h-[calc(100svh-89px)] w-full max-w-7xl items-center justify-center px-5 py-12">
        {children}
      </main>
    </div>
  );
}
