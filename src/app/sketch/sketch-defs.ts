import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BOIL_FRAMES } from './sketch.service';

/**
 * Filtros que deixam os traços tortos, como lápis. Um filtro por quadro do
 * tremor (mesma textura, sementes diferentes); o SketchService alterna entre
 * eles. `sk-hl` é a versão para o marca-texto grosso de "Resultados".
 */
@Component({
  selector: 'app-sketch-defs',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg aria-hidden="true" width="0" height="0" style="position:absolute">
      <defs>
        @for (seed of seeds; track $index) {
          <filter [attr.id]="'sk-rough-' + $index" x="-12%" y="-12%" width="124%" height="124%">
            <feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves="2" [attr.seed]="seed" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="3.2" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter [attr.id]="'sk-hl-' + $index" filterUnits="userSpaceOnUse" x="-20" y="-40" width="260" height="120">
            <feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves="2" [attr.seed]="seed" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="3.2" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        }
      </defs>
    </svg>
  `,
})
export class SketchDefs {
  protected readonly seeds = Array.from({ length: BOIL_FRAMES }, (_, i) => (i + 1) * 7);
}
