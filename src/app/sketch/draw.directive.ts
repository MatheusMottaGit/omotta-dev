import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';
import { SketchService, StrokeKind } from './sketch.service';

/**
 * Marca um <path> como traço desenhado à mão.
 *
 *   <path appDraw [drawDelay]="300" d="…" />        → traço fino (sk-rough)
 *   <path appDraw="hl" d="…" />                      → marca-texto (sk-hl)
 *
 * O estado inicial (traço ainda não desenhado) vem do CSS global `.sk-draw`,
 * para não piscar antes de o Angular rodar.
 */
@Directive({
  selector: 'path[appDraw]',
  host: { class: 'sk-draw' },
})
export class DrawDirective implements OnInit, OnDestroy {
  readonly appDraw = input<StrokeKind | ''>('');
  readonly drawDelay = input(0);

  private readonly el = inject<ElementRef<SVGPathElement>>(ElementRef).nativeElement;
  private readonly sketch = inject(SketchService);

  ngOnInit(): void {
    this.el.setAttribute('pathLength', '1');
    this.sketch.register(this.el, this.appDraw() || 'rough', this.drawDelay());
  }

  ngOnDestroy(): void {
    this.sketch.unregister(this.el);
  }
}
