// Scanner de proyecto NestJS → extrae módulos, controllers, endpoints
// Implementación: Fase 3

export interface NestJsScanResult {
  modules: string[];
  controllers: string[];
  endpoints: number;
}

export async function scanNestJs(projectPath: string): Promise<NestJsScanResult | null> {
  // TODO: Implementar scanner de src/ NestJS
  return null;
}
