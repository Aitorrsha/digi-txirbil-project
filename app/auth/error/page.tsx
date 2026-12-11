import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Suspense } from "react";

async function ErrorContent({
  searchParams,
}: {
  searchParams: Promise<{ error: string }>;
}) {
  const params = await searchParams;

  return (
    <>
      {params?.error ? (
        <p className="text-sm text-muted-foreground">
          Código de error: {params.error}
        </p>
      ) : (
        <p className="text-sm text-muted-foreground">
          Se ha producido un error no especificado.
        </p>
      )}
    </>
  );
}

export default function Page({
  searchParams,
}: {
  searchParams: Promise<{ error: string }>;
}) {
  return (
    <div className="w-full max-w-md">
      <div className="flex flex-col gap-6">
        <Card className="border-industrial-200 shadow-xl dark:border-white/10">
          <CardHeader>
            <CardTitle className="text-2xl">
              No se ha podido completar la operación
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Suspense>
              <ErrorContent searchParams={searchParams} />
            </Suspense>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
