# sstrato — Framework de documentación estratificada para desarrollo autónomo con IA

---

## Qué es sstrato

Framework open source que toma la idea de un proyecto y genera documentación estructurada en 7 capas ("estratos") que permite a cualquier agente de IA (Claude Code, Cursor, Copilot) trabajar de forma autónoma.

**El problema:** Los agentes de IA pierden contexto entre sesiones, alucinan sobre el estado del proyecto, toman decisiones inconsistentes, y necesitan supervisión constante.

**La solución:** 7 archivos Markdown que cubren todo lo que un agente necesita saber. El agente lee máximo 3 archivos (~23K tokens) al iniciar una sesión y puede trabajar sin preguntar.

**Origen:** Patrones extraídos de un proyecto real (Tagging ERP) donde se logró que Claude Code implementara un sistema de 39 modelos Prisma, 110+ endpoints, y 37 páginas con mínima supervisión humana.

---

## Los 7 estratos

| # | Estrato | Archivo | Propósito | Cuándo se lee |
|---|---------|---------|-----------|---------------|
| E1 | Contexto | `CLAUDE.md` | Qué es, para quién, stack, reglas | SIEMPRE |
| E2 | Estado | `ESTADO.md` | Progreso, bugs, deuda técnica, métricas | SIEMPRE |
| E3 | Especificaciones | `docs/FASE_X.md` | Specs autocontenidos por fase/módulo | La fase activa |
| E4 | Autonomía | `docs/AUTONOMIA.md` | Qué decide la IA, qué escala al humano | Referencia |
| E5 | Decisiones | `docs/DECISIONES.md` | ADRs — por qué se eligió X sobre Y | Referencia |
| E6 | Verdad | `docs/TRUTH.md` | Fuente compacta: modelos, endpoints, páginas | Bajo demanda |
| E7 | Continuidad | `docs/handoffs/` | Handoffs, prompts, verificación | Entre sesiones |

**Regla de oro:** El agente lee E1 + E2 + E3 al iniciar. Eso es todo. Los demás estratos son referencia bajo demanda.

---

## Stack

| Capa | Tecnología |
|------|-----------|
| Lenguaje | TypeScript |
| Runtime | Node.js ≥ 20 |
| CLI framework | Commander.js |
| Templates | Handlebars (.hbs) |
| Generación IA | Anthropic SDK (Claude Sonnet) — Fase 4 |
| Empaquetado | tsup |
| Testing | Vitest |
| Publicación | npm (npx sstrato init) |

---

## Estructura del proyecto

```
sstrato/
├── CLAUDE.md                    # E1 Contexto (este archivo)
├── ESTADO.md                    # E2 Estado actual
├── README.md                    # Para GitHub (público)
├── package.json
├── tsconfig.json
├── tsup.config.ts
├── vitest.config.ts
├── docs/
│   ├── PLAN.md                  # Plan maestro de desarrollo
│   ├── AUTONOMIA.md             # E4 Reglas de autonomía
│   ├── DECISIONES.md            # E5 ADRs
│   ├── TRUTH.md                 # E6 Fuente de verdad
│   ├── templates/               # Templates Handlebars de los 7 estratos
│   │   ├── CLAUDE.md.hbs
│   │   ├── ESTADO.md.hbs
│   │   ├── FASE.md.hbs
│   │   ├── AUTONOMIA.md.hbs
│   │   ├── DECISIONES.md.hbs
│   │   ├── TRUTH.md.hbs
│   │   └── HANDOFF.md.hbs
│   ├── examples/                # Proyectos de ejemplo generados
│   └── handoffs/                # E7 Handoffs entre sesiones
├── src/
│   ├── index.ts                 # Entry point CLI
│   ├── commands/
│   │   ├── init.ts              # sstrato init
│   │   ├── update.ts            # sstrato update
│   │   ├── handoff.ts           # sstrato handoff
│   │   ├── verify.ts            # sstrato verify
│   │   └── ai.ts               # sstrato init --ai
│   ├── generator/
│   │   ├── engine.ts            # Motor de templates
│   │   ├── questions.ts         # Preguntas del wizard
│   │   └── ai-generator.ts     # Generación via Claude API
│   ├── scanner/
│   │   ├── prisma.ts            # Lee schema.prisma
│   │   ├── nestjs.ts            # Lee módulos NestJS
│   │   ├── react.ts             # Lee páginas React
│   │   └── generic.ts           # Scanner genérico
│   └── utils/
│       ├── files.ts             # Lectura/escritura
│       ├── markdown.ts          # Parser Markdown
│       └── tokens.ts            # Estimador tokens
├── tests/
└── .github/workflows/ci.yml
```

---

## Comandos

```bash
npx sstrato init                    # Wizard interactivo
npx sstrato init --ai "descripción" # Generación con IA
npx sstrato update                  # Sincronizar E2 y E6
npx sstrato handoff "descripción"   # Generar handoff
npx sstrato verify                  # Validar estructura
```

---

## Convenciones de desarrollo

- **Idioma del código**: inglés
- **Idioma de la documentación**: español primero, inglés después
- **Idioma del CLI**: bilingüe (español default, --lang=en)
- **Commits**: español, descriptivos
- **Testing**: Vitest, cobertura mínima 80%
- **Formato**: Prettier, 2 espacios, single quotes

---

## Infraestructura

- **Ubicación**: /opt/apps/sstrato (techpeek-dev, VM 907)
- **Host VM**: techpeek-dev, IP 192.168.100.21
- **Docker network**: `proxy` (externa, compartida con Traefik)
- **Repositorio**: github.com/pablopez7/sstrato
- **npm**: sstrato
- **Website**: sstrato.dev (futuro)

---

## Para agentes de IA

### Orden de lectura

```
1. CLAUDE.md    → este archivo (contexto general)
2. ESTADO.md    → estado actual, tareas pendientes
3. docs/PLAN.md → plan maestro y fase activa
```

### Reglas

- Lee SIEMPRE este archivo antes de hacer cambios
- **Progreso > Perfección**
- Si falla 3 veces → `// BLOCKED:`, documenta, sigue
- Si es decisión técnica → conservadora + `// DECISION:`
- Al terminar: actualiza ESTADO.md, crea handoff, commit + push
