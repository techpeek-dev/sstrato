# sstrato

> Framework de documentación estratificada para desarrollo autónomo con IA.

**sstrato** toma la idea de tu proyecto y genera 7 archivos de documentación estructurada que permiten a cualquier agente de IA (Claude Code, Cursor, Copilot) trabajar de forma autónoma.

## El problema

Los agentes de IA pierden contexto entre sesiones. Les tienes que explicar todo de nuevo cada vez. Toman decisiones inconsistentes. Alucinan sobre el estado del proyecto.

## La solución

7 capas de documentación ("estratos") que cubren todo lo que un agente necesita. Lee 3 archivos (~23K tokens) y trabaja sin preguntar.

```
E1 Contexto         → Qué es, para quién, stack, reglas
E2 Estado           → Progreso, bugs, deuda técnica
E3 Especificaciones → Specs autocontenidos por fase
E4 Autonomía        → Qué decide la IA, qué escala
E5 Decisiones       → Por qué se eligió X sobre Y
E6 Verdad           → Fuente compacta: modelos, endpoints
E7 Continuidad      → Handoffs entre sesiones
```

## Inicio rápido

```bash
npx sstrato init
```

Responde las preguntas del wizard y sstrato genera los 7 archivos en tu proyecto.

## Comandos

```bash
sstrato init                      # Wizard interactivo
sstrato init --ai "mi proyecto"   # Generación con IA
sstrato update                    # Sincronizar estado desde código
sstrato handoff "qué hice"        # Generar handoff entre sesiones
sstrato verify                    # Validar estructura
```

## Origen

sstrato nace de patrones descubiertos construyendo un ERP real con Claude Code. Después de meses de iteración, estos 7 archivos son lo mínimo necesario para que un agente trabaje sin supervisión constante.

## Estado

🚧 En desarrollo activo — v0.1.0 próximamente.

## Licencia

MIT

## Autor

Pablo López — [@pablopez7](https://github.com/pablopez7)
