// Scanner genérico → lee package.json, git log, cuenta LOC
// Implementación: Fase 3

export interface GenericScanResult {
  name: string;
  version: string;
  dependencies: number;
  lastCommit: string;
  linesOfCode: number;
}

export async function scanGeneric(projectPath: string): Promise<GenericScanResult | null> {
  // TODO: Implementar scanner genérico
  return null;
}
