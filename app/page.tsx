import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  ArrowRight,
  BadgeCheck,
  Boxes,
  Cog,
  Factory,
  Gauge,
  Layers3,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import Link from "next/link";

const sectores = [
  {
    nombre: "Eólico",
    descripcion: "Componentes resistentes para energía renovable.",
    icono: Gauge,
    color: "text-cyan-600 dark:text-cyan-300",
    fondo: "bg-cyan-50 dark:bg-cyan-950/40",
  },
  {
    nombre: "Ferrocarril",
    descripcion: "Piezas precisas para movilidad segura.",
    icono: Layers3,
    color: "text-blue-600 dark:text-blue-300",
    fondo: "bg-blue-50 dark:bg-blue-950/40",
  },
  {
    nombre: "Aeronáutica",
    descripcion: "Mecanizado exigente con trazabilidad total.",
    icono: ShieldCheck,
    color: "text-violet-600 dark:text-violet-300",
    fondo: "bg-violet-50 dark:bg-violet-950/40",
  },
  {
    nombre: "Hidráulica y sanitaria",
    descripcion: "Fabricación fiable para aplicaciones críticas.",
    icono: Boxes,
    color: "text-orange-600 dark:text-orange-300",
    fondo: "bg-orange-50 dark:bg-orange-950/40",
  },
];

const maquinas = [
  ["TC-01", "Torno CNC 2 ejes", "2012", "45 €/h"],
  ["TC-02", "Torno CNC con herramienta motorizada", "2019", "55 €/h"],
  ["TC-03", "Torno CNC de cabezal móvil", "2021", "60 €/h"],
  ["CM-01", "Centro vertical 3 ejes", "2015", "50 €/h"],
  ["CM-02", "Centro vertical 3 ejes", "2020", "55 €/h"],
  ["CM-03", "Centro de mecanizado 5 ejes", "2009", "85 €/h"],
  ["RE-01", "Rectificadora cilíndrica CNC", "2014", "60 €/h"],
  ["FC-01", "Fresadora convencional", "1998", "35 €/h"],
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-background">
      <SiteHeader />

      <section className="relative isolate">
        <div className="absolute inset-0 -z-20 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:42px_42px] opacity-50" />
        <div className="absolute left-[8%] top-20 -z-10 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl dark:bg-cyan-500/10" />
        <div className="absolute right-[6%] top-52 -z-10 h-80 w-80 rounded-full bg-orange-400/20 blur-3xl dark:bg-orange-500/10" />

        <div className="mx-auto grid min-h-[690px] w-full max-w-7xl items-center gap-14 px-5 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-800 dark:bg-cyan-950/50 dark:text-cyan-200">
              <Sparkles className="h-4 w-4" />
              Mecanizado de precisión desde 1994
            </div>
            <h1 className="text-balance text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              La planta conectada,
              <span className="block bg-gradient-to-r from-cyan-600 via-blue-600 to-violet-600 bg-clip-text text-transparent">
                cada dato cuenta.
              </span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
              TXIRBIL Planta 4.0 reúne producción, calidad y mantenimiento en
              una sola herramienta para tomar decisiones rápidas y acertadas.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/protected"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 py-3 font-bold text-white shadow-lg shadow-slate-950/20 transition hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-cyan-400 dark:text-slate-950 dark:hover:bg-cyan-300"
              >
                Acceso a planta
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="#quienes-somos"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-border bg-background/80 px-6 py-3 font-bold backdrop-blur transition hover:border-cyan-500 hover:text-cyan-700 dark:hover:text-cyan-300"
              >
                Conoce TXIRBIL
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium text-muted-foreground">
              <span className="flex items-center gap-2">
                <BadgeCheck className="h-5 w-5 text-emerald-500" />
                ISO 9001
              </span>
              <span className="flex items-center gap-2">
                <BadgeCheck className="h-5 w-5 text-emerald-500" />
                Datos en tiempo real
              </span>
              <span className="flex items-center gap-2">
                <BadgeCheck className="h-5 w-5 text-emerald-500" />
                Acceso por rol
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg lg:mx-0 lg:ml-auto">
            <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-cyan-400/25 via-blue-400/10 to-orange-400/25 blur-xl" />
            <div className="overflow-hidden rounded-[2rem] border border-white/60 bg-slate-950 shadow-2xl shadow-slate-900/30 dark:border-slate-700">
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
                  Estado de planta
                </span>
              </div>
              <div className="p-6 sm:p-8">
                <div className="mb-8 flex items-start justify-between">
                  <div>
                    <p className="text-sm text-slate-400">Operación actual</p>
                    <p className="mt-1 text-2xl font-bold text-white">
                      Producción activa
                    </p>
                  </div>
                  <div className="rounded-full bg-emerald-400/15 p-3 text-emerald-300">
                    <Factory className="h-7 w-7" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-white/[0.06] p-4">
                    <p className="text-xs uppercase tracking-wider text-slate-400">
                      Máquinas
                    </p>
                    <p className="mt-2 text-3xl font-bold text-cyan-300">8</p>
                    <p className="mt-1 text-xs text-slate-400">Conectadas</p>
                  </div>
                  <div className="rounded-2xl bg-white/[0.06] p-4">
                    <p className="text-xs uppercase tracking-wider text-slate-400">
                      Turnos
                    </p>
                    <p className="mt-2 text-3xl font-bold text-orange-300">3</p>
                    <p className="mt-1 text-xs text-slate-400">Operativos</p>
                  </div>
                </div>
                <div className="mt-3 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.07] p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-200">
                      Seguimiento digital
                    </span>
                    <span className="text-sm font-bold text-cyan-300">
                      En tiempo real
                    </span>
                  </div>
                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full w-[84%] rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" />
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
                    <Cog className="h-4 w-4 animate-[spin_8s_linear_infinite]" />
                    Producción · Calidad · Mantenimiento
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="quienes-somos" className="border-y bg-slate-50/80 py-20 dark:bg-slate-950/50">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
                Quiénes somos
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                Precisión industrial,
                <br />
                visión digital.
              </h2>
            </div>
            <div className="grid gap-5 sm:grid-cols-3">
              {[
                ["34", "personas"],
                ["5 M€", "facturación anual"],
                ["10", "clientes recurrentes"],
              ].map(([valor, etiqueta]) => (
                <div
                  key={etiqueta}
                  className="rounded-2xl border bg-background p-5 shadow-sm"
                >
                  <p className="text-3xl font-black text-slate-900 dark:text-white">
                    {valor}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">{etiqueta}</p>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-10 max-w-4xl text-lg leading-8 text-muted-foreground">
            Somos un taller familiar de mecanizado de precisión situado en
            Bizkaia. Fabricamos piezas a plano para sectores exigentes y estamos
            dando el salto desde el papel y Excel hacia una planta conectada,
            segura y fácil de usar.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600 dark:text-orange-400">
                Experiencia
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                Sectores que atendemos
              </h2>
            </div>
            <p className="max-w-md text-muted-foreground">
              Piezas fiables para aplicaciones donde la precisión no admite
              errores.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {sectores.map(({ nombre, descripcion, icono: Icono, color, fondo }) => (
              <article
                key={nombre}
                className="group rounded-2xl border bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/60 hover:shadow-xl"
              >
                <div className={`inline-flex rounded-xl p-3 ${fondo} ${color}`}>
                  <Icono className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-bold">{nombre}</h3>
                <p className="mt-2 leading-7 text-muted-foreground">
                  {descripcion}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <div className="inline-flex rounded-xl bg-cyan-400/10 p-3 text-cyan-300">
                <Wrench className="h-7 w-7" />
              </div>
              <p className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">
                Parque de máquinas
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                Tecnología preparada para producir
              </h2>
              <p className="mt-5 leading-7 text-slate-400">
                Ocho máquinas CNC y convencionales organizadas para responder a
                diferentes necesidades de fabricación.
              </p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[620px] text-left">
                  <thead className="border-b border-white/10 text-xs uppercase tracking-wider text-slate-400">
                    <tr>
                      <th className="px-5 py-4 font-semibold">Código</th>
                      <th className="px-5 py-4 font-semibold">Máquina</th>
                      <th className="px-5 py-4 font-semibold">Año</th>
                      <th className="px-5 py-4 font-semibold">Coste</th>
                    </tr>
                  </thead>
                  <tbody>
                    {maquinas.map(([codigo, nombre, año, coste], indice) => (
                      <tr
                        key={codigo}
                        className={indice % 2 === 0 ? "bg-white/[0.025]" : ""}
                      >
                        <td className="px-5 py-4 font-bold text-cyan-300">
                          {codigo}
                        </td>
                        <td className="px-5 py-4 text-slate-200">{nombre}</td>
                        <td className="px-5 py-4 text-slate-400">{año}</td>
                        <td className="px-5 py-4 font-medium">{coste}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600" />
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 text-white lg:flex-row lg:items-center lg:px-8">
          <div>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
              Toda la planta, en una sola pantalla.
            </h2>
            <p className="mt-3 max-w-2xl text-lg text-white/80">
              Accede con tu usuario y empieza a trabajar con información
              centralizada y segura.
            </p>
          </div>
          <Link
            href="/protected"
            className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-slate-950 shadow-lg transition hover:-translate-y-0.5 hover:bg-cyan-50"
          >
            Entrar al panel
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
