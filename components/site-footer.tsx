import { ThemeSwitcher } from "@/components/theme-switcher";

export function SiteFooter() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-5 px-5 py-8 text-center text-sm text-muted-foreground sm:flex-row sm:text-left lg:px-8">
        <div>
          <p className="font-semibold text-foreground">TXIRBIL Mecanizados S.L.</p>
          <p className="mt-1 text-xs">
            Empresa ficticia creada con fines educativos.
          </p>
        </div>
        <ThemeSwitcher />
      </div>
    </footer>
  );
}
