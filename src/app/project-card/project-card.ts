import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Project } from '../data/portfolio';
import { FRAMES, RULES, pick } from '../sketch/paths';
import { DrawDirective } from '../sketch/draw.directive';
import { RevealDirective } from '../sketch/reveal.directive';
import { TechIcon } from '../tech-icon/tech-icon';

@Component({
  selector: 'app-project-card',
  imports: [DrawDirective, RevealDirective, TechIcon],
  templateUrl: './project-card.html',
  styleUrl: './project-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectCard {
  readonly project = input.required<Project>();
  /** Número de exibição, começando em 1 ("Projeto 01"). */
  readonly number = input.required<number>();

  protected readonly label = computed(() => String(this.number()).padStart(2, '0'));
  protected readonly frame = computed(() => pick(FRAMES, this.number() - 1));
  protected readonly rule = (i: number) => pick(RULES, i);
  protected readonly pad = (i: number) => String(i + 1).padStart(2, '0');
}
