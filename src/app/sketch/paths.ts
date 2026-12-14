/**
 * Traços feitos à mão, copiados do design v7c. Cada variante é um pouco
 * diferente da outra para que molduras e sublinhados vizinhos não fiquem
 * idênticos; quem usa escolhe pela posição (índice % tamanho).
 */

/** Molduras tortas (viewBox 0 0 200 60) para os blocos de contato e os prints. */
export const FRAMES = [
  'M10 3 C 70 1, 140 5, 190 2 Q 198 3, 198 10 C 199 28, 197 40, 198 50 Q 198 58, 190 58 C 130 59, 70 56, 10 58 Q 2 58, 2 50 C 1 36, 3 22, 2 10 Q 2 3, 12 4 C 40 3, 70 2, 95 4',
  'M9 4 C 65 5, 135 1, 191 3 Q 199 4, 198 11 C 197 26, 200 38, 198 50 Q 197 57, 190 57 C 135 56, 65 59, 9 57 Q 3 56, 2 49 C 3 36, 1 24, 3 10 Q 4 3, 11 3 C 45 2, 75 4, 105 2',
  'M11 2 C 75 4, 130 2, 190 3 Q 198 3, 199 11 C 198 24, 199 40, 197 51 Q 196 58, 189 57 C 130 57, 60 59, 10 56 Q 2 56, 2 49 C 2 38, 4 22, 2 10 Q 3 4, 10 4 C 35 5, 60 2, 88 3',
  'M10 5 C 60 2, 145 4, 190 3 Q 199 3, 199 11 C 199 28, 197 38, 199 49 Q 199 57, 191 58 C 145 58, 75 55, 9 58 Q 3 57, 3 50 C 4 36, 2 24, 4 11 Q 4 4, 11 3 C 45 2, 80 5, 115 3',
] as const;

/** Linhas sob cada resultado (viewBox 0 0 400 12). */
export const RULES = [
  'M2 6 C 90 3, 200 9, 300 5 S 390 7, 398 6',
  'M2 5 C 110 8, 210 3, 310 7 S 385 4, 398 6',
  'M2 7 C 80 4, 190 8, 290 4 S 380 8, 398 5',
  'M2 5 C 120 7, 220 4, 320 8 S 390 5, 398 6',
] as const;

export function pick<T>(list: readonly T[], index: number): T {
  return list[index % list.length];
}
