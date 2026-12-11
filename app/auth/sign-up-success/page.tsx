import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Page() {
  return (
    <div className="w-full max-w-md">
      <div className="flex flex-col gap-6">
        <Card className="border-industrial-200 shadow-xl dark:border-white/10">
          <CardHeader>
            <CardTitle className="text-2xl">Cuenta creada correctamente</CardTitle>
            <CardDescription>Revisa tu correo electrónico</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-6 text-muted-foreground">
              Hemos enviado un enlace de confirmación. Abre el correo y confirma
              tu cuenta antes de iniciar sesión.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
