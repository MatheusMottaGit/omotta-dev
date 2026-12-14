import { ChangeDetectionStrategy, Component } from '@angular/core';
import { skills, socialLinks } from '../data/portfolio';
import { FRAMES, pick } from '../sketch/paths';
import { DrawDirective } from '../sketch/draw.directive';
import { RevealDirective } from '../sketch/reveal.directive';
import { TechIcon } from '../tech-icon/tech-icon';

@Component({
  selector: 'app-hero',
  imports: [DrawDirective, RevealDirective, TechIcon],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  protected readonly links = socialLinks;
  protected readonly skills = skills;
  protected readonly frame = (i: number) => pick(FRAMES, i);
}
