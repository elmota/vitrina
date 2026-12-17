# Vitrina

SaaS de e-commerce multimarca: varias tiendas, cada una con su identidad visual, venden desde un mismo código y un mismo despliegue. Es un proyecto de práctica para aprender diseño de sistemas de diseño, front end y back end con herramientas actuales.

> Estado: en construcción. La planificación (historias, sprints y prioridades) vive en Linear, en el proyecto "Vitrina".

## Stack

| Capa | Herramienta |
| --- | --- |
| Monorepo | pnpm 12 + Turborepo 2 |
| Web | Next.js 16 (App Router, React Compiler), React 19 |
| API | NestJS 12 (ESM) |
| Lenguaje | TypeScript 6 |
| Pruebas | Vitest (API) |
| Calidad | ESLint 10 con configuración compartida |

Todavía no incluidos, y previstos en el plan: Prisma, Supabase, el sistema de diseño con tokens y Storybook.

## Requisitos

- Node 22 (el repositorio trae un `.nvmrc`; el mínimo es 20.19).
- pnpm 12. La versión exacta está fijada en `package.json`; con Corepack basta `corepack enable`.

## Empezar

```bash
git clone https://github.com/elmota/vitrina.git
cd vitrina
pnpm install
pnpm dev
```

`pnpm dev` levanta las dos apps a la vez:

| App | Dirección |
| --- | --- |
| Web | http://localhost:3000 |
| API | http://localhost:3001 |

## Comandos

Se ejecutan desde la raíz y Turborepo los corre en cada app y paquete, en el orden correcto.

| Comando | Qué hace |
| --- | --- |
| `pnpm dev` | Levanta web y API en modo desarrollo |
| `pnpm build` | Compila todo |
| `pnpm lint` | Revisa el código con ESLint |
| `pnpm typecheck` | Comprueba los tipos con TypeScript |

Pruebas de la API (Vitest):

```bash
pnpm --filter @vitrina/api test
```

Para ejecutar un comando solo en una app o paquete se usa `--filter`, por ejemplo `pnpm --filter @vitrina/web build`.

## Estructura

```
vitrina/
├── apps/
│   ├── web/                 Next.js (puerto 3000)
│   └── api/                 NestJS (puerto 3001)
├── packages/
│   ├── typescript-config/   tsconfig compartidos (base, nextjs, nestjs)
│   └── eslint-config/       reglas de ESLint compartidas (base, next, nest)
├── pnpm-workspace.yaml
└── turbo.json
```

Las apps usan los paquetes compartidos con `workspace:*`. Para agregar una dependencia a un paquete: `pnpm --filter <nombre> add <dependencia>`.

## Convenciones

- Cada commit lleva el código de la historia y qué se hizo, por ejemplo `VT-01: agrega apps/web con Next.js`.
- Commits pequeños, uno por cambio.
- No se suben secretos: los archivos `.env` están ignorados.
