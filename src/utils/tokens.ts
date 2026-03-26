// Estimador de tokens (aproximado, sin dependencia de tiktoken)

export function estimateTokens(text: string): number {
  // Aproximación: 1 token ≈ 4 caracteres en inglés, ~3.5 en español
  return Math.ceil(text.length / 3.7);
}

export function formatTokenCount(tokens: number): string {
  if (tokens < 1000) return `${tokens} tokens`;
  return `~${(tokens / 1000).toFixed(1)}K tokens`;
}
