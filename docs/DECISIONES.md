# Decisiones de Arquitectura — sstrato

> E5: Log de decisiones técnicas y de producto. Formato ADR.

---

## ADR-001: Nombre sstrato con doble S (2026-03-26)

**Contexto:** Necesitábamos un nombre que funcione bilingüe, sea memorable, y tenga dominio disponible.
**Decisión:** sstrato — doble S para diferenciarse de "estrato" como palabra común.
**Razón:** La metáfora de capas/estratos refleja la arquitectura del framework. La doble S le da identidad de marca.
**Consecuencia:** Fácil de buscar, único en tech, funciona en español e inglés.

## ADR-002: TypeScript + Commander.js sobre Python/Click (2026-03-26)

**Contexto:** Elegir stack para la CLI.
**Decisión:** TypeScript con Commander.js, empaquetado con tsup.
**Razón:** El público objetivo usa Node.js. npx funciona sin instalación. TypeScript da tipos en los templates.
**Consecuencia:** Requiere Node.js ≥ 20. Publicación en npm.

## ADR-003: Handlebars sobre EJS/Liquid (2026-03-26)

**Contexto:** Motor de templates para generar los estratos.
**Decisión:** Handlebars con templates .hbs.
**Razón:** Sintaxis simple ({{variable}}), helpers custom, sin lógica compleja en templates. Los templates son Markdown con variables, no código.
**Consecuencia:** Templates legibles para no-programadores. Helpers para lógica condicional.

## ADR-004: 7 estratos fijos, no configurables (2026-03-26)

**Contexto:** ¿Permitir al usuario elegir qué estratos generar?
**Decisión:** Siempre se generan los 7. El contenido varía, la estructura no.
**Razón:** La fortaleza del framework es la estructura opinada. Si cada quien elige sus capas, pierde el valor. Basado en experiencia real: los 7 se necesitan.
**Consecuencia:** Menos flexibilidad, más consistencia. El contenido de cada estrato se adapta al proyecto, pero los 7 siempre existen.

## ADR-005: Español primero, bilingüe después (2026-03-26)

**Contexto:** ¿En qué idioma publicar?
**Decisión:** Documentación y CLI en español por defecto. Flag --lang=en para inglés. README bilingüe.
**Razón:** Comunidad hispana de dev con IA desatendida. Diferenciador vs BMAD-METHOD y otros (todos en inglés).
**Consecuencia:** Los templates tienen versiones es/en. La CLI detecta locale o usa --lang.

## ADR-006: Scanners por stack, no genéricos (2026-03-26)

**Contexto:** ¿Cómo lee `sstrato update` el código fuente para actualizar E2 y E6?
**Decisión:** Scanners específicos: prisma.ts, nestjs.ts, react.ts, generic.ts.
**Razón:** Un scanner genérico no puede contar modelos Prisma ni endpoints NestJS. Los stacks tienen convenciones predecibles.
**Consecuencia:** Soportamos Prisma+NestJS+React de inicio. Otros stacks usan generic.ts (git log, package.json). Extensible via plugins futuro.
