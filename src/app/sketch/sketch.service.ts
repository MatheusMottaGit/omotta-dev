import { Injectable } from '@angular/core';

export type StrokeKind = 'rough' | 'hl';

/** Quantos filtros prontos existem por tipo (ver SketchDefs). */
export const BOIL_FRAMES = 4;
/** Intervalo entre os quadros do tremor, igual ao do design. */
const BOIL_INTERVAL_MS = 130;

interface Stroke {
  el: SVGPathElement;
  kind: StrokeKind;
  delay: number;
  drawn: boolean;
}

/**
 * Coordena os traços desenhados à mão: anima o desenho quando o traço entra na
 * tela e faz a linha "tremer" enquanto ela está visível.
 *
 * O tremor do design trocava o `seed` de um único <feTurbulence> compartilhado.
 * O Chrome não repinta os traços que usam um filtro definido em outro <svg>
 * quando só o filtro muda, então o efeito só aparecia ao passar o mouse. Aqui
 * cada quadro é um filtro pronto (`sk-rough-0`…`sk-rough-3`) e o que muda é o
 * atributo `filter` do próprio traço, o que sempre força o repaint.
 */
@Injectable({ providedIn: 'root' })
export class SketchService {
  readonly reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  private readonly strokes = new Map<Element, Stroke>();
  private readonly visible = new Set<Stroke>();
  private readonly observer = new IntersectionObserver((entries) => this.onIntersect(entries), {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px',
  });

  private frame = 0;
  private lastTick = 0;
  private rafId = 0;

  register(el: SVGPathElement, kind: StrokeKind, delay: number): void {
    el.setAttribute('filter', filterUrl(kind, 0));
    if (this.reducedMotion) {
      // Sem animação: o traço aparece pronto e parado.
      el.style.strokeDashoffset = '0';
      return;
    }
    this.strokes.set(el, { el, kind, delay, drawn: false });
    this.observer.observe(el);
  }

  unregister(el: SVGPathElement): void {
    const stroke = this.strokes.get(el);
    if (!stroke) return;
    this.observer.unobserve(el);
    this.strokes.delete(el);
    this.visible.delete(stroke);
    if (this.visible.size === 0) this.stopBoil();
  }

  private onIntersect(entries: IntersectionObserverEntry[]): void {
    for (const entry of entries) {
      const stroke = this.strokes.get(entry.target);
      if (!stroke) continue;

      if (!entry.isIntersecting) {
        this.visible.delete(stroke);
        continue;
      }

      this.visible.add(stroke);
      if (!stroke.drawn) {
        stroke.drawn = true;
        this.draw(stroke);
      }
    }

    if (this.visible.size > 0) this.startBoil();
    else this.stopBoil();
  }

  private draw({ el, delay }: Stroke): void {
    const animation = el.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
      duration: 1000,
      delay,
      easing: 'cubic-bezier(.65,.05,.36,1)',
      fill: 'forwards',
    });
    animation.onfinish = () => {
      el.style.strokeDashoffset = '0';
      animation.cancel();
    };
  }

  /**
   * requestAnimationFrame em vez de setInterval: o navegador pausa sozinho em
   * abas ocultas, e o laço só roda enquanto houver algum traço na tela.
   */
  private startBoil(): void {
    if (this.rafId) return;
    const tick = (now: number) => {
      if (now - this.lastTick >= BOIL_INTERVAL_MS) {
        this.lastTick = now;
        this.frame = (this.frame + 1) % BOIL_FRAMES;
        for (const stroke of this.visible) {
          stroke.el.setAttribute('filter', filterUrl(stroke.kind, this.frame));
        }
      }
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  private stopBoil(): void {
    cancelAnimationFrame(this.rafId);
    this.rafId = 0;
  }
}

function filterUrl(kind: StrokeKind, frame: number): string {
  return `url(#sk-${kind}-${frame})`;
}
