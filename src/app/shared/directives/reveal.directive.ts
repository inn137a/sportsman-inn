import { afterNextRender, DestroyRef, Directive, ElementRef, inject, input } from '@angular/core';

/** Fades and slides an element in when it scrolls into view. Usage: <div appReveal [delay]="100"> */
@Directive({ selector: '[appReveal]' })
export class Reveal {
  readonly delay = input(0);
  constructor() {
    const el: HTMLElement = inject(ElementRef).nativeElement;
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      if (!('IntersectionObserver' in window)) return;
      el.style.transitionDelay = `${this.delay()}ms`;
      el.classList.add('reveal');
      const io = new IntersectionObserver(
        ([e]) => {
          if (!e.isIntersecting) return;
          el.classList.add('in');
          io.disconnect();
          // Drop the classes afterwards so hover effects keep their own timing.
          setTimeout(() => {
            el.classList.remove('reveal', 'in');
            el.style.transitionDelay = '';
          }, 900 + this.delay());
        },
        { threshold: 0.08 },
      );
      io.observe(el);
      destroy.onDestroy(() => io.disconnect());
    });
  }
}
