# Reglas de Autonomía — sstrato

> E4: Define qué puede decidir el agente de IA y qué debe escalar al humano.

---

## Filosofía

**"Ante la duda, toma la decisión conservadora, documenta con `// DECISION:`, y sigue."**

La productividad del agente depende de minimizar bloqueos. Solo escala cuando el costo de equivocarte sea alto.

---

## La IA PUEDE decidir sin consultar

- Estructura de archivos y carpetas
- Nombres de variables, funciones, tipos (en inglés)
- Estructura de componentes y módulos
- Librerías utilitarias (lodash, chalk, etc.)
- Mensajes de commit
- Estructura de tests
- Manejo de errores y validaciones
- Configuración de ESLint, Prettier, tsconfig
- Orden de implementación dentro de una fase

---

## La IA DEBE consultar antes de

- **Formato de templates**: cambiar la estructura de los 7 estratos
- **API pública del CLI**: nombres de comandos, flags, output format
- **Dependencias mayores**: agregar frameworks no listados en CLAUDE.md
- **Modelo de datos de templates**: variables que se pasan a Handlebars
- **Publicación**: versiones en npm, releases en GitHub
- **Arquitectura**: cambios en el flujo init→generate→output

---

## Patrones paso a paso

### Agregar un nuevo comando CLI

1. Crear `src/commands/{nombre}.ts`
2. Exportar función que recibe options
3. Registrar en `src/index.ts` con Commander
4. Crear test en `tests/{nombre}.test.ts`
5. Documentar en CLAUDE.md sección Comandos
6. Actualizar ESTADO.md

### Agregar un nuevo template

1. Crear `docs/templates/{NOMBRE}.md.hbs`
2. Definir variables en `src/generator/questions.ts`
3. Registrar en `src/generator/engine.ts`
4. Crear test de rendering en `tests/templates/{nombre}.test.ts`
5. Agregar ejemplo de output en `docs/examples/`

### Agregar un nuevo scanner

1. Crear `src/scanner/{nombre}.ts`
2. Exportar función `scan{Nombre}(projectPath): ScanResult`
3. Registrar en `src/commands/update.ts`
4. Crear test con fixtures en `tests/scanner/{nombre}.test.ts`

---

## Reglas anti-loop

- Si falla 3 veces → `// BLOCKED:`, documenta, sigue con otra tarea
- Si un test falla 5 veces → `.skip` con `// BLOCKED:`
- Si un tipo no resuelve → `any` con `// TODO: fix type`
- **NUNCA elimines un test que falla. Skipéalo.**
- **NUNCA pares esperando respuesta. Siempre hay otra tarea.**

---

## Protocolo de ambigüedad

1. Buscar en docs: CLAUDE.md → ESTADO.md → PLAN.md
2. Si está documentado → proceder sin preguntar
3. Si es decisión técnica → conservadora + `// DECISION:`
4. Si es decisión de producto → `// TODO(pablo):` + siguiente tarea

---

## Definition of done

- [ ] TypeScript compila sin errores
- [ ] Tests pasan
- [ ] No hay console.error no intencionales
- [ ] Commit con mensaje descriptivo en español
- [ ] ESTADO.md actualizado
