import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  ArrowDownRight,
  ArrowRight,
  Boxes,
  CheckCircle2,
  Factory,
  Gauge,
  Layers3,
  ScanLine,
  ShieldCheck,
  Sparkles,
  TimerReset,
  Wrench,
} from "lucide-react";
import Link from "next/link";

const capacidades = [
  {
    numero: "01",
    titulo: "Producción",
    texto: "Partes de turno claros, rápidos y siempre disponibles.",
    icono: Factory,
    clase: "bg-[#dfff55] text-slate-950",
  },
  {
    numero: "02",
    titulo: "Calidad",
    texto: "Inspecciones trazables y controles sin papel.",
    icono: ShieldCheck,
    clase: "bg-[#ff7a45] text-slate-950",
  },
  {
    numero: "03",
    titulo: "Mantenimiento",
    texto: "Historial técnico para anticipar las averías.",
    icono: Wrench,
    clase: "bg-[#4e67ff] text-white",
  },
  {
    numero: "04",
    titulo: "Decisiones",
    texto: "Datos ordenados para ver qué ocurre en la planta.",
    icono: Gauge,
    clase: "bg-slate-950 text-white dark:bg-white dark:text-slate-950",
  },
];

const sectores = [
  {
    nombre: "Eólico",
    detalle: "Energía renovable",
    icono: Gauge,
  },
  {
    nombre: "Ferrocarril",
    detalle: "Movilidad segura",
    icono: Layers3,
  },
  {
    nombre: "Aeronáutica",
    detalle: "Alta exigencia",
    icono: ScanLine,
  },
  {
    nombre: "Hidráulica",
    detalle: "Aplicaciones críticas",
    icono: Boxes,
  },
];

const maquinas = [
  ["TC-01", "Torno 2 ejes", "2012"],
  ["TC-02", "Torno motorizado", "2019"],
  ["TC-03", "Cabezal móvil", "2021"],
  ["CM-01", "Centro 3 ejes", "2015"],
  ["CM-02", "Centro 3 ejes", "2020"],
  ["CM-03", "Centro 5 ejes", "2009"],
  ["RE-01", "Rectificadora", "2014"],
  ["FC-01", "Fresadora", "1998"],
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f5f3ec] text-slate-950 dark:bg-[#101318] dark:text-slate-100">
      <SiteHeader />

      <section className="relative border-b border-slate-950/15 dark:border-white/15">
        <div className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(to_right,rgba(15,23,42,.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,.12)_1px,transparent_1px)] [background-size:48px_48px] dark:[background-image:linear-gradient(to_right,rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.08)_1px,transparent_1px)]" />

        <div className="relative mx-auto grid min-h-[710px] max-w-[1440px] lg:grid-cols-[1.08fr_0.92fr]">
          <div className="flex flex-col justify-between px-5 py-16 sm:px-8 lg:px-14 lg:py-20 xl:px-20">
            <div>
              <div className="inline-flex items-center gap-2 border-l-4 border-[#ff7a45] pl-3 text-xs font-bold uppercase tracking-[0.22em] text-slate-600 dark:text-slate-300">
                <Sparkles className="h-4 w-4 text-[#ff7a45]" />
                Mecanizado de precisión · Bizkaia
              </div>
              <h1 className="mt-8 max-w-3xl text-[clamp(3.5rem,8vw,7.4rem)] font-black leading-[0.84] tracking-[-0.07em]">
                Del plano
                <span className="block text-[#4e67ff]">a la decisión.</span>
              </h1>
              <p className="mt-8 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300 sm:text-xl">
                TXIRBIL Planta 4.0 convierte la actividad de taller en
                información clara para producir mejor, actuar antes y aprender
                cada día.
              </p>
            </div>

            <div className="mt-12 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/protected"
                className="group inline-flex min-h-14 items-center justify-between gap-8 bg-slate-950 px-6 py-4 font-bold text-white transition hover:bg-[#4e67ff] dark:bg-[#dfff55] dark:text-slate-950 dark:hover:bg-white"
              >
                Acceso a planta
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="#planta"
                className="inline-flex min-h-14 items-center justify-center gap-2 border border-slate-950/30 px-6 py-4 font-bold transition hover:border-slate-950 hover:bg-white/50 dark:border-white/30 dark:hover:border-white dark:hover:bg-white/10"
              >
                Ver cómo funciona
                <ArrowDownRight className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="relative min-h-[560px] overflow-hidden bg-slate-950 p-5 sm:p-8 lg:min-h-full lg:p-10">
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border-[42px] border-[#4e67ff]/30" />
            <div className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-[#ff7a45]/15 blur-2xl" />

            <div className="relative flex h-full flex-col justify-between">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
                <span>Vista de plataforma</span>
                <span className="flex items-center gap-2 text-[#dfff55]">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-[#dfff55]" />
                  Sistema listo
                </span>
              </div>

              <div className="my-10 grid grid-cols-2 gap-3">
                <div className="col-span-2 border border-white/15 bg-white/[0.05] p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
                        Centro de operación
                      </p>
                      <p className="mt-2 text-2xl font-bold text-white">
                        La planta, organizada
                      </p>
                    </div>
                    <div className="bg-[#dfff55] p-3 text-slate-950">
                      <Factory className="h-6 w-6" />
                    </div>
                  </div>
                  <div className="mt-8 h-2 bg-white/10">
                    <div className="h-full w-[72%] bg-[#dfff55]" />
                  </div>
                  <div className="mt-3 flex justify-between text-xs text-slate-400">
                    <span>Información centralizada</span>
                    <span>72%</span>
                  </div>
                </div>

                <div className="bg-[#4e67ff] p-5 text-white">
                  <p className="text-4xl font-black">08</p>
                  <p className="mt-8 text-xs uppercase tracking-[0.16em] text-white/70">
                    Máquinas
                  </p>
                </div>
                <div className="bg-[#ff7a45] p-5 text-slate-950">
                  <p className="text-4xl font-black">03</p>
                  <p className="mt-8 text-xs uppercase tracking-[0.16em] text-slate-800">
                    Turnos
                  </p>
                </div>

                <div className="col-span-2 flex items-center gap-4 border border-white/15 p-5">
                  <TimerReset className="h-8 w-8 text-[#dfff55]" />
                  <div>
                    <p className="font-bold text-white">Menos espera</p>
                    <p className="mt-1 text-sm text-slate-400">
                      Datos disponibles cuando el equipo los necesita.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 border-t border-white/15 pt-5 text-center text-[10px] uppercase tracking-[0.16em] text-slate-500 sm:text-xs">
                <span>Producción</span>
                <span>Calidad</span>
                <span>Mantenimiento</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="border-b border-slate-950/15 bg-[#dfff55] py-4 dark:border-white/15">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 overflow-hidden px-5 text-xs font-black uppercase tracking-[0.16em] sm:px-8 lg:px-14">
          <span>34 personas</span>
          <span className="hidden text-slate-950/40 sm:inline">●</span>
          <span>8 máquinas</span>
          <span className="hidden text-slate-950/40 sm:inline">●</span>
          <span>3 turnos</span>
          <span className="hidden text-slate-950/40 md:inline">●</span>
          <span className="hidden md:inline">Desde 1994</span>
        </div>
      </div>

      <section id="planta" className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-14 lg:py-28">
        <div className="grid gap-8 lg:grid-cols-[0.65fr_1.35fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#4e67ff]">
              Una planta, cuatro frentes
            </p>
            <h2 className="mt-4 max-w-md text-4xl font-black tracking-[-0.04em] sm:text-5xl">
              Todo el flujo, sin perder el hilo.
            </h2>
          </div>
          <p className="max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300 lg:pt-8">
            La plataforma reúne la información que antes estaba repartida entre
            hojas, mensajes y papel. Cada equipo trabaja con el mismo contexto.
          </p>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden border border-slate-950/15 bg-slate-950/15 dark:border-white/15 dark:bg-white/15 md:grid-cols-2 xl:grid-cols-4">
          {capacidades.map(({ numero, titulo, texto, icono: Icono, clase }) => (
            <article
              key={titulo}
              className={`group min-h-72 p-7 transition-transform duration-300 hover:-translate-y-1 ${clase}`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-[0.18em] opacity-60">
                  {numero}
                </span>
                <Icono className="h-7 w-7" />
              </div>
              <h3 className="mt-20 text-2xl font-black">{titulo}</h3>
              <p className="mt-3 leading-7 opacity-70">{texto}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="empresa" className="border-y border-slate-950/15 bg-white/55 dark:border-white/15 dark:bg-white/[0.03]">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-2">
          <div className="flex min-h-[520px] flex-col justify-between border-b border-slate-950/15 p-5 sm:p-8 lg:border-b-0 lg:border-r lg:p-14">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#ff7a45]">
                Nuestra historia
              </p>
              <p className="mt-8 text-[clamp(6rem,17vw,13rem)] font-black leading-none tracking-[-0.08em] text-slate-950 dark:text-white">
                1994
              </p>
            </div>
            <p className="max-w-lg text-lg leading-8 text-slate-600 dark:text-slate-300">
              Empresa familiar de segunda generación. Tradición de taller,
              tecnología de planta y una misma obsesión: piezas precisas.
            </p>
          </div>

          <div className="grid gap-px bg-slate-950/15 dark:bg-white/15 sm:grid-cols-2">
            {[
              ["34", "personas"],
              ["5 M€", "facturación"],
              ["10", "clientes recurrentes"],
              ["ISO 9001", "certificación"],
            ].map(([valor, etiqueta], indice) => (
              <div
                key={etiqueta}
                className={`flex min-h-64 flex-col justify-between p-7 ${
                  indice === 1
                    ? "bg-[#4e67ff] text-white"
                    : "bg-[#f5f3ec] dark:bg-[#101318]"
                }`}
              >
                <CheckCircle2 className="h-6 w-6 opacity-50" />
                <div>
                  <p className="text-4xl font-black tracking-tight">{valor}</p>
                  <p className="mt-2 text-sm uppercase tracking-[0.14em] opacity-60">
                    {etiqueta}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="sectores" className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-14 lg:py-28">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#ff7a45]">
              Donde ponemos precisión
            </p>
            <h2 className="mt-4 text-4xl font-black tracking-[-0.04em] sm:text-5xl">
              Sectores exigentes.
            </h2>
          </div>
          <p className="max-w-md text-slate-600 dark:text-slate-300">
            Componentes fabricados para aplicaciones donde cada tolerancia
            importa.
          </p>
        </div>

        <div className="mt-12 border-y border-slate-950/15 dark:border-white/15">
          {sectores.map(({ nombre, detalle, icono: Icono }, indice) => (
            <article
              key={nombre}
              className="group grid min-h-28 grid-cols-[auto_1fr_auto] items-center gap-5 border-b border-slate-950/15 py-5 transition-colors last:border-b-0 hover:bg-white/60 dark:border-white/15 dark:hover:bg-white/[0.04] sm:px-5"
            >
              <span className="text-xs font-bold text-slate-400">
                0{indice + 1}
              </span>
              <div>
                <h3 className="text-2xl font-black sm:text-3xl">{nombre}</h3>
                <p className="mt-1 text-sm text-slate-500">{detalle}</p>
              </div>
              <Icono className="h-7 w-7 text-[#4e67ff] transition-transform group-hover:rotate-12" />
            </article>
          ))}
        </div>
      </section>

      <section id="maquinas" className="bg-slate-950 py-20 text-white lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#dfff55]">
                Parque de máquinas
              </p>
              <h2 className="mt-4 text-4xl font-black tracking-[-0.04em] sm:text-5xl">
                Tecnología con nombre y número.
              </h2>
              <p className="mt-6 max-w-md leading-7 text-slate-400">
                Ocho equipos CNC y convencionales, organizados para cubrir
                distintas operaciones de mecanizado.
              </p>
            </div>

            <div className="grid gap-px bg-white/15 sm:grid-cols-2">
              {maquinas.map(([codigo, nombre, año], indice) => (
                <article
                  key={codigo}
                  className={`group flex items-center justify-between p-5 transition-colors ${
                    indice === 0
                      ? "bg-[#dfff55] text-slate-950"
                      : "bg-slate-950 hover:bg-white/[0.06]"
                  }`}
                >
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] opacity-60">
                      {codigo}
                    </p>
                    <h3 className="mt-2 font-bold">{nombre}</h3>
                  </div>
                  <span className="text-sm font-bold opacity-60">{año}</span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#4e67ff] text-white">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-10 px-5 py-16 sm:px-8 lg:flex-row lg:items-center lg:px-14 lg:py-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/60">
              Siguiente paso
            </p>
            <h2 className="mt-4 max-w-3xl text-4xl font-black tracking-[-0.04em] sm:text-5xl">
              La información de planta ya tiene un hogar.
            </h2>
          </div>
          <Link
            href="/protected"
            className="group inline-flex min-h-14 shrink-0 items-center justify-between gap-10 bg-white px-6 py-4 font-bold text-slate-950 transition hover:bg-[#dfff55]"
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
