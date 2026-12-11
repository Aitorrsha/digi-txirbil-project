# TXIRBIL Planta 4.0

> Plataforma web de gestión de planta para **TXIRBIL Mecanizados S.L.** (empresa ficticia)
> Proyecto de **Digitalización aplicada a los sectores productivos** · 2ª evaluación

| | |
|---|---|
| **Autor/a** | _Nombre y apellidos_ |
| **Web publicada** | _https://....vercel.app_ |
| **Usuarios de prueba** | _Ver la entrega en el aula virtual (nunca pongas contraseñas aquí)_ |

---

## 1. Qué es
TXIRBIL Planta 4.0 es una plataforma web para digitalizar la gestión de
producción, calidad y mantenimiento de TXIRBIL Mecanizados S.L., un taller
de mecanizado de precisión. Sustituye el registro en papel y Excel por un
flujo único y seguro para dirección, calidad, operarios y clientes.

La aplicación ofrece una zona pública corporativa, acceso autenticado por
roles y una base preparada para paneles de analítica, órdenes de fabricación,
partes, incidencias y asistencia con IA. Está construida con Next.js App
Router, TypeScript, React, Tailwind CSS y componentes de shadcn/ui, con
Supabase como plataforma de autenticación y datos.

## 2. Funcionalidades
_Marca lo que está terminado y añade capturas en `docs/capturas/`._

- [ ] Portada e identidad visual
- [ ] Inicio de sesión y roles (dirección, calidad, operario, cliente)
- [ ] Consulta de órdenes de fabricación
- [ ] Formulario de parte de producción e incidencias
- [ ] Panel de control con KPI (OEE, rechazo, OTD, no calidad)
- [ ] Clasificador de incidencias con IA
- [ ] Asistente «Pregunta a la planta»
- [ ] Aviso legal, privacidad y cookies

## 3. Arquitectura
```mermaid
flowchart LR
    usuario["Usuario de planta"] --> navegador["Navegador"]

    subgraph next["Next.js App Router"]
        publica["Zona pública"]
        privada["Zona privada"]
        servidor["Rutas y componentes de servidor"]
    end

    navegador --> publica
    navegador --> privada
    privada --> servidor
    publica --> servidor

    subgraph supabase["Supabase"]
        auth["Autenticación"]
        datos[("Base de datos con RLS")]
    end

    servidor --> auth
    servidor --> datos

    subgraph ia["Módulo futuro de IA"]
        asistente["Asistente de planta"]
        gemini["Google Gemini"]
    end

    servidor --> asistente
    asistente --> gemini
    asistente --> datos

    secretos["Variables de entorno en Vercel y .env.local"]
    secretos -.-> servidor
    secretos -.-> asistente
```

## 4. Datos y analítica
_Tablas usadas, KPI calculados y las 3 conclusiones de negocio más importantes que has descubierto._

## 5. Seguridad
_Roles, políticas RLS, gestión de secretos y resumen de la auditoría (enlace a `docs/checklist-seguridad.md`)._

## 6. Inteligencia artificial
_Qué hace la IA, qué modelo se usa, qué datos se le envían y cuáles no, el system prompt, la precisión medida y la clasificación de riesgo según el AI Act._

## 7. Proceso
- Diario de prompts: [`docs/diario-de-prompts.md`](docs/diario-de-prompts.md)
- Fichas de sprint: [`docs/sprints/`](docs/sprints/)

## 8. Tecnologías
Next.js · TypeScript · Tailwind CSS · shadcn/ui · Supabase · Vercel · Recharts · Vercel AI SDK · Google Gemini · GitHub Copilot

---
<sub>Plantilla basada en el *Next.js + Supabase Starter* (MIT). Para la puesta en marcha, consulta [`docs/00-guia-de-arranque.md`](docs/00-guia-de-arranque.md).</sub>
