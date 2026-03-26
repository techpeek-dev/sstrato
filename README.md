# sstrato

[![npm version](https://img.shields.io/npm/v/sstrato.svg)](https://www.npmjs.com/package/sstrato)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Node.js >= 20](https://img.shields.io/badge/node-%3E%3D20-brightgreen.svg)](https://nodejs.org)

> Framework de documentacion estratificada para desarrollo autonomo con IA.

**sstrato** toma la idea de tu proyecto y genera 7 archivos de documentacion estructurada que permiten a cualquier agente de IA (Claude Code, Cursor, Copilot) trabajar de forma autonoma.

---

## El problema

Los agentes de IA pierden contexto entre sesiones. Les tienes que explicar todo de nuevo cada vez. Toman decisiones inconsistentes. Alucinan sobre el estado del proyecto. Necesitan supervision constante.

## La solucion

7 capas de documentacion ("estratos") que cubren todo lo que un agente necesita saber. El agente lee maximo 3 archivos (~23K tokens) al iniciar una sesion y puede trabajar sin preguntar.

| # | Estrato | Proposito |
|---|---------|-----------|
| E1 | **Contexto** | Que es, para quien, stack, reglas |
| E2 | **Estado** | Progreso, bugs, deuda tecnica, metricas |
| E3 | **Especificaciones** | Specs autocontenidos por fase/modulo |
| E4 | **Autonomia** | Que decide la IA, que escala al humano |
| E5 | **Decisiones** | ADRs: por que se eligio X sobre Y |
| E6 | **Verdad** | Fuente compacta: modelos, endpoints, paginas |
| E7 | **Continuidad** | Handoffs entre sesiones |

**Regla de oro:** El agente lee E1 + E2 + E3 al iniciar. Eso es todo.

## Inicio rapido

```bash
npx sstrato init
```

Responde las preguntas del wizard y sstrato genera los 7 archivos en tu proyecto.

## Comandos

| Comando | Descripcion |
|---------|------------|
| `sstrato init` | Wizard interactivo para generar los 7 estratos |
| `sstrato init --ai "descripcion"` | Generacion inteligente con Claude |
| `sstrato update` | Sincronizar estado desde el codigo fuente |
| `sstrato handoff "que hice"` | Generar handoff entre sesiones de trabajo |
| `sstrato verify` | Validar que la estructura este completa |

## Como funciona

```
Tu proyecto + sstrato init
        |
        v
  +-----------+
  | Wizard /  |     Escanea tu codigo
  | IA genera |---> (Prisma, NestJS, React...)
  +-----------+
        |
        v
  7 archivos Markdown
  listos para tu agente IA
```

1. **`sstrato init`** te hace preguntas sobre tu proyecto (o usa IA para inferir)
2. Escanea tu codigo fuente para extraer modelos, endpoints y paginas
3. Genera 7 archivos Markdown optimizados para consumo de agentes IA
4. Tu agente lee 3 archivos al iniciar y trabaja autonomamente

## Origen

sstrato nace de patrones descubiertos construyendo un ERP real con Claude Code. Despues de meses de iteracion, estos 7 archivos son lo minimo necesario para que un agente trabaje sin supervision constante.

El proyecto original: 39 modelos Prisma, 110+ endpoints REST, 37 paginas React — implementado con minima intervencion humana gracias a esta estructura de documentacion.

## Stack

- **TypeScript** + Node.js >= 20
- **Commander.js** para el CLI
- **Handlebars** para templates
- **Anthropic SDK** para generacion con IA (opcional)

## Contribuir

Las contribuciones son bienvenidas. Por favor abre un issue primero para discutir cambios grandes.

```bash
git clone https://github.com/techpeek-dev/sstrato.git
cd sstrato
npm install
npm run dev
```

## Estado del proyecto

En desarrollo activo — v0.1.0 proximamente.

## Licencia

[MIT](LICENSE)

## Autor

Pablo Lopez — [TechPeek](https://github.com/techpeek-dev)
