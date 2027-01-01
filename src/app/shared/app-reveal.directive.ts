import { Directive, ElementRef, OnDestroy, OnInit, Renderer2, inject } from '@angular/core';
import { RevealNavigationState } from './reveal-navigation-state';

@Directive({
  selector: '[appReveal]',
  standalone: true
})
export class AppReveal implements OnInit, OnDestroy {
  private readonly element = inject(ElementRef<HTMLElement>);
  private readonly renderer = inject(Renderer2);
  private readonly navigationState = inject(RevealNavigationState);
  private observer?: IntersectionObserver;

  ngOnInit(): void {
    const target = this.element.nativeElement;
    const reducedMotion = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (
      reducedMotion ||
      this.navigationState.shouldRevealImmediately() ||
      typeof IntersectionObserver === 'undefined'
    ) {
      this.renderer.addClass(target, 'is-visible');
      return;
    }

    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        this.renderer.addClass(target, 'is-visible');
        this.observer?.unobserve(target);
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );
    this.observer.observe(target);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
