# Plan Maestro — sstrato

> Fuente de verdad del roadmap.
> Fecha: 2026-03-26 | Versión: 1.0

---

## Visión

**sstrato** convierte una idea de proyecto en documentación estructurada que cualquier agente de IA puede usar para trabajar autónomamente. Los 7 estratos son patrones extraídos de meses de desarrollo real con Claude Code.

---

## Principios de diseño

1. **Dogfooding**: sstrato se construye usando sstrato
2. **Pragmatismo**: Se productiza lo que funcionó en la práctica, no se inventa
3. **Mínimo viable primero**: Wizard + templates estáticos ANTES de IA generativa
4. **Opinado pero extensible**: 7 estratos fijos, templates personalizables
5. **Español primero**: Comunidad hispana de dev con IA desatendida

---

## Fases

### Fase 0 — Definición y estructura (~1 día)
- [x] Nombre: sstrato
- [x] Público: devs individuales + community open source
- [x] Idioma: español primero, inglés después
- [x] Stack: TypeScript, Commander.js, Handlebars
- [x] Crear carpeta con git
- [x] CLAUDE.md, ESTADO.md, PLAN.md
- [x] AUTONOMIA.md, DECISIONES.md
- [x] README.md
- [x] package.json, tsconfig.json, tsup.config.ts
- [x] Entry points vacíos en src/
- [ ] Publicar repo en GitHub

### Fase 1 — Templates de los 7 estratos (~3-4 días)
- [ ] Template E1: CLAUDE.md.hbs (contexto)
- [ ] Template E2: ESTADO.md.hbs (estado)
- [ ] Template E3: FASE.md.hbs (especificaciones)
- [ ] Template E4: AUTONOMIA.md.hbs (autonomía)
- [ ] Template E5: DECISIONES.md.hbs (decisiones)
- [ ] Template E6: TRUTH.md.hbs (verdad)
- [ ] Template E7: HANDOFF.md.hbs (continuidad)
- [ ] Motor de rendering (engine.ts)
- [ ] Tests de cada template

### Fase 2 — CLI: sstrato init (~1 semana)
- [ ] Preguntas del wizard (questions.ts)
- [ ] Comando init con wizard interactivo
- [ ] Generación de los 7 archivos desde templates
- [ ] Comando verify (valida estructura)
- [ ] Tests E2E del wizard
- [ ] Publicar v0.1.0 en npm

### Fase 3 — CLI: sstrato update + handoff (~1 semana)
- [ ] Scanner de Prisma (lee schema → extrae modelos)
- [ ] Scanner de NestJS (lee src → módulos/endpoints)
- [ ] Scanner de React (lee src → páginas/componentes)
- [ ] Scanner genérico (package.json, git log)
- [ ] Comando update (sincroniza E2 + E6)
- [ ] Comando handoff (genera E7)
- [ ] Tests de scanners
- [ ] Publicar v0.2.0

### Fase 4 — Generación con IA (~1 semana)
- [ ] Integración Anthropic SDK
- [ ] Prompt engineering para cada estrato
- [ ] Flag --ai en init
- [ ] Modo texto libre → 7 estratos
- [ ] Rate limiting y manejo de errores
- [ ] Tests con mocks
- [ ] Publicar v0.3.0

### Fase 5 — Docs, ejemplos, lanzamiento (~1 semana)
- [ ] Ejemplo ERP (basado en Tagging, anonimizado)
- [ ] Ejemplo SaaS (app de reservaciones)
- [ ] Ejemplo API (microservicio)
- [ ] Website en sstrato.dev
- [ ] Post en dev.to (español)
- [ ] Post en Reddit r/ClaudeAI
- [ ] Publicar v1.0.0

---

## Dependencias entre fases

```
Fase 0 → Fase 1 → Fase 2 → Fase 3 → Fase 5
                         ↘ Fase 4 ↗
```

Fase 4 (IA) puede ir en paralelo con Fase 3 (update/handoff).

---

## Métricas objetivo v1.0

| Métrica | Objetivo |
|---------|----------|
| Templates | 7 |
| Comandos CLI | 5 (init, update, handoff, verify, ai) |
| Scanners | 4 (prisma, nestjs, react, generic) |
| Tests | >30 |
| Ejemplos | 3 |
| Cobertura | >80% |
| npm descargas/semana (mes 1) | >50 |
| GitHub stars (mes 3) | >100 |
