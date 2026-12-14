import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { DrawDirective } from '../sketch/draw.directive';
import { RevealDirective } from '../sketch/reveal.directive';

/** Título de seção seguido de uma linha roxa traçada à mão até a borda. */
@Component({
  selector: 'app-section-title',
  imports: [DrawDirective, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="row" appReveal>
      <h2>{{ heading() }}</h2>
      <svg viewBox="0 0 400 12" preserveAspectRatio="none" aria-hidden="true">
        <path appDraw [drawDelay]="200" stroke="var(--purple)" stroke-width="2"
          d="M2 6 C 100 3, 200 9, 300 5 S 390 7, 398 6" />
      </svg>
    </div>
  `,
  styles: `
    .row {
      display: flex;
      align-items: center;
      gap: 14px;
      margin-bottom: 28px;
    }
    h2 {
      margin: 0;
      font-family: var(--font-display);
      font-weight: 700;
      font-size: 24px;
      letter-spacing: -0.02em;
      white-space: nowrap;
    }
    svg {
      flex: 1;
      min-width: 0;
      height: 12px;
      overflow: visible;
    }
  `,
})
export class SectionTitle {
  readonly heading = input.required<string>();
}
