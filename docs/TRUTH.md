# Fuente de Verdad — sstrato

> E6: Estado compacto de lo que existe en el proyecto. Actualizar con `sstrato update`.

---

## Comandos CLI (0 implementados / 5 objetivo)

Ninguno implementado aún.

| Comando | Estado | Archivo |
|---------|--------|---------|
| sstrato init | ⏳ Fase 2 | src/commands/init.ts |
| sstrato update | ⏳ Fase 3 | src/commands/update.ts |
| sstrato handoff | ⏳ Fase 3 | src/commands/handoff.ts |
| sstrato verify | ⏳ Fase 2 | src/commands/verify.ts |
| sstrato init --ai | ⏳ Fase 4 | src/commands/ai.ts |

---

## Templates (0 creados / 7 objetivo)

Ninguno creado aún.

| Template | Archivo | Variables principales |
|----------|---------|----------------------|
| E1 Contexto | docs/templates/CLAUDE.md.hbs | projectName, description, stack, rules |
| E2 Estado | docs/templates/ESTADO.md.hbs | phases, progress, bugs, metrics |
| E3 Especificación | docs/templates/FASE.md.hbs | phaseName, tasks, dependencies |
| E4 Autonomía | docs/templates/AUTONOMIA.md.hbs | canDecide, mustAsk, patterns |
| E5 Decisiones | docs/templates/DECISIONES.md.hbs | (vacío inicial, se llena con uso) |
| E6 Verdad | docs/templates/TRUTH.md.hbs | models, endpoints, pages |
| E7 Handoff | docs/templates/HANDOFF.md.hbs | date, completed, pending, blocked |

---

## Scanners (0 implementados / 4 objetivo)

| Scanner | Archivo | Qué extrae |
|---------|---------|-----------|
| Prisma | src/scanner/prisma.ts | Modelos, enums, relaciones |
| NestJS | src/scanner/nestjs.ts | Módulos, controllers, endpoints |
| React | src/scanner/react.ts | Páginas, componentes, rutas |
| Genérico | src/scanner/generic.ts | package.json, git log, LOC |

---

## Dependencias (previstas)

```json
{
  "dependencies": {
    "commander": "CLI framework",
    "handlebars": "Motor de templates",
    "inquirer": "Wizard interactivo",
    "chalk": "Colores en terminal",
    "ora": "Spinners"
  },
  "devDependencies": {
    "typescript": "Lenguaje",
    "tsup": "Bundler",
    "vitest": "Testing",
    "prettier": "Formato",
    "@anthropic-ai/sdk": "Fase 4 — generación IA"
  }
}
```
