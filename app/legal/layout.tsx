import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function LegalLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen flex-col bg-[#f5f3ec] text-slate-950 dark:bg-[#101318] dark:text-slate-100">
      <SiteHeader />
      <main className="mx-auto w-full max-w-[1440px] flex-1 px-5 py-20 sm:px-8 lg:px-14">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
