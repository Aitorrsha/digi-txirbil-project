import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function LegalLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen flex-col bg-industrial-50 text-industrial-900 dark:bg-industrial-900 dark:text-white">
      <SiteHeader />
      <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-20 sm:px-8 lg:px-8">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
