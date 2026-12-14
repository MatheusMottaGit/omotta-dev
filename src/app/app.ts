import { ChangeDetectionStrategy, Component } from '@angular/core';
import { personalProjects, professionalProjects } from './data/portfolio';
import { Hero } from './hero/hero';
import { ProjectCard } from './project-card/project-card';
import { SectionTitle } from './section-title/section-title';
import { SketchDefs } from './sketch/sketch-defs';

@Component({
  selector: 'app-root',
  imports: [Hero, ProjectCard, SectionTitle, SketchDefs],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly professional = professionalProjects;
  protected readonly personal = personalProjects;
}
