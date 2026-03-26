// Scanner de schema.prisma → extrae modelos, enums, relaciones
// Implementación: Fase 3

export interface PrismaScanResult {
  models: string[];
  enums: string[];
  relations: string[];
}

export async function scanPrisma(projectPath: string): Promise<PrismaScanResult | null> {
  // TODO: Implementar parser de schema.prisma
  return null;
}
