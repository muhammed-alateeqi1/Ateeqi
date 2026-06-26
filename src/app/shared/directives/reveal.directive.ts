import { Directive, ElementRef, OnDestroy, OnInit, inject, input, signal } from '@angular/core';

@Directive({
  selector: '[appReveal]',
  standalone: true,
  exportAs: 'appReveal',
  host: {
    '[class.reveal-visible]': 'visible()',
    class: 'reveal',
  },
})
export class RevealDirective implements OnInit, OnDestroy {
  readonly delay = input(0);

  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private observer?: IntersectionObserver;

  readonly visible = signal(false);

  ngOnInit(): void {
    const element = this.elementRef.nativeElement;
    element.style.setProperty('--reveal-delay', `${this.delay()}ms`);

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.visible.set(true);
            this.observer?.unobserve(element);
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' },
    );
    this.observer.observe(element);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
