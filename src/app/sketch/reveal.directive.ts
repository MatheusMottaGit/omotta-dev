import { Directive, ElementRef, OnDestroy, afterNextRender, inject } from '@angular/core';
import { SketchService } from './sketch.service';

/**
 * Blocos que começam abaixo da dobra sobem e aparecem quando entram na tela.
 * O que já está visível ao carregar a página fica parado.
 */
@Directive({ selector: '[appReveal]' })
export class RevealDirective implements OnDestroy {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private observer?: IntersectionObserver;

  constructor() {
    const reduced = inject(SketchService).reducedMotion;
    afterNextRender(() => {
      if (reduced || this.el.getBoundingClientRect().top <= innerHeight * 0.92) return;

      this.el.style.opacity = '0';
      this.el.style.transform = 'translateY(24px)';
      this.observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          this.observer?.disconnect();
          this.el.style.opacity = '';
          this.el.style.transform = '';
          this.el.animate(
            [
              { opacity: 0, transform: 'translateY(24px)' },
              { opacity: 1, transform: 'none' },
            ],
            { duration: 800, easing: 'cubic-bezier(.22,1,.36,1)' },
          );
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
      );
      this.observer.observe(this.el);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
