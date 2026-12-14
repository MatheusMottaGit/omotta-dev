/**
 * Geradores de traço "feito à mão".
 *
 * Os caminhos são construídos no tamanho real do elemento, em pixels, em vez
 * de um viewBox esticado. Dois motivos:
 *
 * 1. `preserveAspectRatio="none"` + `vector-effect="non-scaling-stroke"`
 *    quebra a animação de `stroke-dashoffset` no Chrome: o dash passa a ser
 *    medido em espaço de tela enquanto `pathLength` normaliza em espaço de
 *    usuário, e a linha aparece repetida em pedaços.
 * 2. Um retângulo esticado deforma o tremido: o mesmo desvio vira 2px de um
 *    lado e 12px do outro. Gerando em pixels, a mão treme igual em todo lugar.
 *
 * O ruído é pseudoaleatório com semente, então o mesmo elemento desenha
 * sempre o mesmo traço entre renders.
 */

function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const n = (v: number) => Math.round(v * 10) / 10

interface Point {
  x: number
  y: number
}

/** Cúbica entre dois pontos com os controles deslocados pela "mão trêmula". */
function wobblyEdge(a: Point, b: Point, wobble: () => number): string {
  const c1 = { x: a.x + (b.x - a.x) / 3 + wobble(), y: a.y + (b.y - a.y) / 3 + wobble() }
  const c2 = { x: a.x + ((b.x - a.x) * 2) / 3 + wobble(), y: a.y + ((b.y - a.y) * 2) / 3 + wobble() }
  return ` C ${n(c1.x)} ${n(c1.y)}, ${n(c2.x)} ${n(c2.y)}, ${n(b.x)} ${n(b.y)}`
}

/**
 * Moldura retangular à mão livre. O traço fecha passando um pouco do ponto
 * de partida, como quem não acerta o fechamento de primeira.
 */
export function roughRect(width: number, height: number, seed = 1, jitter = 2): string {
  if (width <= 0 || height <= 0) return ''

  const rand = mulberry32(seed)
  const w = () => (rand() - 0.5) * 2 * jitter
  const pad = jitter + 1.5

  const tl = { x: pad + w(), y: pad + w() }
  const tr = { x: width - pad + w(), y: pad + w() }
  const br = { x: width - pad + w(), y: height - pad + w() }
  const bl = { x: pad + w(), y: height - pad + w() }
  const close = { x: tl.x + jitter * 0.8, y: tl.y + Math.min(height * 0.06, 14) }

  return (
    `M ${n(tl.x)} ${n(tl.y)}` +
    wobblyEdge(tl, tr, w) +
    wobblyEdge(tr, br, w) +
    wobblyEdge(br, bl, w) +
    wobblyEdge(bl, close, w)
  )
}

/** Linha horizontal trêmula — sublinhado, régua de seção, divisórias. */
export function roughLine(width: number, y: number, seed = 1, amplitude = 2, segments = 4): string {
  if (width <= 0) return ''

  const rand = mulberry32(seed)
  const w = () => (rand() - 0.5) * 2 * amplitude
  const step = width / segments

  let d = `M ${n(2 + w() * 0.5)} ${n(y + w())}`
  for (let i = 1; i <= segments; i += 1) {
    const from = { x: 2 + step * (i - 1), y }
    const to = { x: i === segments ? width - 2 : 2 + step * i, y: y + w() }
    d += wobblyEdge(from, to, w)
  }
  return d
}
