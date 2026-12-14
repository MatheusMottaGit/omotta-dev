import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Tech } from '../data/portfolio';

/** Logo colorido da tecnologia (public/icons) ou, para AWS, a nuvem desenhada à mão. */
@Component({
  selector: 'app-tech-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display:contents' },
  template: `
    @if (tech().icon; as icon) {
      <img [src]="'icons/' + icon + '.svg'" alt="" [width]="size()" [height]="size()" />
    } @else {
      <svg viewBox="0 0 24 24" [attr.width]="size()" [attr.height]="size()" aria-hidden="true"
        fill="none" stroke="#FF9900" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
        <path d="M 6.6 17.4 C 4 17.3, 2.4 15.4, 2.9 13.2 C 3.3 11.3, 5.2 10.4, 6.8 10.8 C 6.6 7.6, 9.4 5.4, 12.4 6 C 14.8 6.5, 16.2 8.4, 16.3 10.6 C 19 10.1, 21.4 11.8, 21.2 14.2 C 21 16.4, 19 17.6, 16.6 17.4 C 13.4 17.6, 9.6 17.5, 6.6 17.4" />
      </svg>
    }
  `,
  styles: `
    img,
    svg {
      display: block;
      flex: none;
    }
  `,
})
export class TechIcon {
  readonly tech = input.required<Tech>();
  readonly size = input(15);
}
