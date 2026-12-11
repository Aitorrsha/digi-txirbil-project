import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  ArrowRight,
  CheckCircle2,
  Cog,
  Factory,
  Gauge,
  Ruler,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import Link from "next/link";

const sectores = [
  {
    nombre: "Automoción",
    descripcion: "Componentes precisos para sistemas mecánicos exigentes.",
    icono: Cog,
  },
  {
    nombre: "Aeronáutica",
    descripcion: "Mecanizado trazable para aplicaciones críticas.",
    icono: ShieldCheck,
  },
  {
    nombre: "Máquina-herramienta",
    descripcion: "Piezas robustas para equipos de producción.",
    icono: Wrench,
  },
  {
    nombre: "Energía",
    descripcion: "Soluciones fiables para infraestructuras industriales.",
    icono: Gauge,
  },
];

const capacidades = [
  {
    titulo: "Centros CNC",
    descripcion: "Mecanizado 3 y 5 ejes para geometrías complejas.",
    etiqueta: "3 / 5 ejes",
  },
  {
    titulo: "Tornos CNC",
    descripcion: "Producción de piezas cilíndricas con gran repetibilidad.",
    etiqueta: "CNC",
  },
  {
    titulo: "Rectificado",
    descripcion: "Acabados y tolerancias exigentes en superficies críticas.",
    etiqueta: "Precisión",
  },
  {
    titulo: "Metrología",
    descripcion: "Control dimensional y trazabilidad de cada pieza.",
    etiqueta: "Calidad",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-industrial-50 text-industrial-900 dark:bg-industrial-900 dark:text-white">
      <SiteHeader />

      <section className="relative isolate border-b border-industrial-200 dark:border-white/10">
        <div className="absolute inset-0 -z-20 bg-[linear-gradient(to_right,#E2E8F0_1px,transparent_1px),linear-gradient(to_bottom,#E2E8F0_1px,transparent_1px)] bg-[size:64px_64px] opacity-55 dark:bg-[linear-gradient(to_right,rgba(255,255,255,.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.06)_1px,transparent_1px)]" />
        <div className="absolute right-[-8rem] top-[-8rem] -z-10 h-[34rem] w-[34rem] rounded-full border-[6rem] border-viruta-500/10" />

        <div className="mx-auto grid min-h-[680px] max-w-7xl items-center gap-14 px-5 py-20 lg:grid-cols-[1.12fr_0.88fr] lg:px-8">
          <div>
            <div className="inline-flex items-center gap-2 border-l-4 border-viruta-600 pl-3 font-mono text-xs font-bold uppercase tracking-[0.16em] text-industrial-700 dark:text-industrial-200">
              <Sparkles className="h-4 w-4 text-viruta-600" />
              Fabricación bajo plano desde 1994
            </div>
            <h1 className="mt-7 max-w-4xl text-5xl font-black leading-[0.95] tracking-[-0.05em] sm:text-6xl lg:text-7xl">
              Precisión que se
              <span className="block text-viruta-600">convierte en confianza.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-industrial-700 dark:text-industrial-200 sm:text-xl">
              Fabricamos piezas de mecanizado de precisión y digitalizamos la
              planta para controlar producción, calidad y mantenimiento desde
              una única plataforma.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/protected"
                className="group inline-flex min-h-12 items-center justify-between gap-8 bg-industrial-900 px-6 py-3 font-bold text-white shadow-lg shadow-industrial-900/15 transition hover:bg-viruta-600 dark:bg-white dark:text-industrial-900 dark:hover:bg-viruta-500 dark:hover:text-white"
              >
                Acceso a planta
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="#capacidad"
                className="inline-flex min-h-12 items-center justify-center border border-industrial-200 bg-white/70 px-6 py-3 font-bold transition hover:border-industrial-900 hover:bg-white dark:border-white/20 dark:bg-white/5 dark:hover:border-white"
              >
                Conocer capacidades
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold text-industrial-700 dark:text-industrial-200">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-viruta-600" />
                ISO 9001
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-viruta-600" />
                Trazabilidad
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-viruta-600" />
                Control de planta
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-4 -z-10 border border-viruta-500/25" />
            <div className="bg-industrial-900 p-6 text-white shadow-2xl shadow-industrial-900/20 sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-industrial-200">
                    Estado de planta
                  </p>
                  <p className="mt-2 text-xl font-bold">Operación conectada</p>
                </div>
                <span className="flex items-center gap-2 font-mono text-xs text-emerald-400">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  ONLINE
                </span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="border border-white/10 bg-white/[0.04] p-5">
                  <Factory className="h-6 w-6 text-viruta-500" />
                  <p className="mt-8 font-mono text-3xl font-bold">08</p>
                  <p className="mt-1 text-xs uppercase tracking-wider text-industrial-200">
                    Máquinas
                  </p>
                </div>
                <div className="border border-white/10 bg-white/[0.04] p-5">
                  <Ruler className="h-6 w-6 text-viruta-500" />
                  <p className="mt-8 font-mono text-3xl font-bold">03</p>
                  <p className="mt-1 text-xs uppercase tracking-wider text-industrial-200">
                    Turnos
                  </p>
                </div>
              </div>

              <div className="mt-3 border border-viruta-500/30 bg-viruta-600/10 p-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold">Seguimiento digital</span>
                  <span className="font-mono text-xs text-viruta-500">
                    TIEMPO REAL
                  </span>
                </div>
                <div className="mt-4 h-2 bg-white/10">
                  <div className="h-full w-[82%] bg-viruta-500" />
                </div>
                <p className="mt-4 text-xs leading-5 text-industrial-200">
                  Producción · Calidad · Mantenimiento
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="empresa" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-viruta-600">
              Quiénes somos
            </p>
            <h2 className="mt-4 text-4xl font-black tracking-[-0.04em] sm:text-5xl">
              Taller familiar.
              <br />
              Mentalidad industrial.
            </h2>
          </div>
          <div>
            <p className="text-xl leading-9 text-industrial-700 dark:text-industrial-200">
              TXIRBIL Mecanizados es un taller de precisión situado en Bizkaia.
              Fabricamos piezas a plano para sectores exigentes, combinando
              experiencia, control dimensional y una cultura de mejora continua.
            </p>
            <div className="mt-10 grid gap-px bg-industrial-200 dark:bg-white/10 sm:grid-cols-3">
              {[
                ["34", "personas"],
                ["8", "máquinas"],
                ["3", "turnos"],
              ].map(([valor, etiqueta]) => (
                <div
                  key={etiqueta}
                  className="bg-white p-6 dark:bg-industrial-800"
                >
                  <p className="font-mono text-4xl font-bold text-industrial-900 dark:text-white">
                    {valor}
                  </p>
                  <p className="mt-2 text-sm text-industrial-700 dark:text-industrial-200">
                    {etiqueta}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="sectores" className="border-y border-industrial-200 bg-white dark:border-white/10 dark:bg-industrial-800">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-viruta-600">
                Sectores
              </p>
              <h2 className="mt-4 text-4xl font-black tracking-[-0.04em] sm:text-5xl">
                Donde la precisión importa.
              </h2>
            </div>
            <p className="max-w-md text-industrial-700 dark:text-industrial-200">
              Soluciones de fabricación para aplicaciones técnicas y
              productivas.
            </p>
          </div>

          <div className="mt-12 grid gap-px bg-industrial-200 dark:bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {sectores.map(({ nombre, descripcion, icono: Icono }) => (
              <article
                key={nombre}
                className="group bg-industrial-50 p-7 transition-colors hover:bg-industrial-900 hover:text-white dark:bg-industrial-800"
              >
                <div className="flex h-11 w-11 items-center justify-center border border-viruta-600/30 text-viruta-600 group-hover:border-viruta-500 group-hover:text-viruta-500">
                  <Icono className="h-5 w-5" />
                </div>
                <h3 className="mt-10 text-xl font-bold">{nombre}</h3>
                <p className="mt-3 leading-7 text-industrial-700 group-hover:text-industrial-200 dark:text-industrial-200">
                  {descripcion}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="capacidad" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-viruta-600">
              Parque de máquinas
            </p>
            <h2 className="mt-4 text-4xl font-black tracking-[-0.04em] sm:text-5xl">
              Capacidad técnica para fabricar sin límites innecesarios.
            </h2>
          </div>
          <div className="grid gap-px bg-industrial-200 dark:bg-white/10 sm:grid-cols-2">
            {capacidades.map(({ titulo, descripcion, etiqueta }) => (
              <article
                key={titulo}
                className="flex min-h-56 flex-col justify-between bg-white p-7 dark:bg-industrial-800"
              >
                <span className="w-fit border border-industrial-200 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-industrial-700 dark:border-white/20 dark:text-industrial-200">
                  {etiqueta}
                </span>
                <div>
                  <h3 className="text-xl font-bold">{titulo}</h3>
                  <p className="mt-2 leading-7 text-industrial-700 dark:text-industrial-200">
                    {descripcion}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-viruta-600 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 py-16 lg:flex-row lg:items-center lg:px-8">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-orange-100">
              TXIRBIL Planta 4.0
            </p>
            <h2 className="mt-4 text-3xl font-black tracking-[-0.04em] sm:text-4xl">
              La planta, organizada y disponible.
            </h2>
          </div>
          <Link
            href="/protected"
            className="group inline-flex min-h-12 shrink-0 items-center justify-between gap-10 bg-white px-6 py-3 font-bold text-industrial-900 transition hover:bg-industrial-900 hover:text-white"
          >
            Entrar al panel
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
