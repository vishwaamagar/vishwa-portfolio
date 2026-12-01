import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class RevealObserverService {
  private observer?: IntersectionObserver;
  private readonly observed = new Map<Element, () => void>();

  observe(el: Element, onReveal: () => void): void {
    this.ensureObserver();
    this.observed.set(el, onReveal);
    this.observer?.observe(el);
  }

  unobserve(el: Element): void {
    this.observer?.unobserve(el);
    this.observed.delete(el);
  }

  private ensureObserver(): void {
    if (this.observer) {
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue;
          }
          const onReveal = this.observed.get(entry.target);
          if (onReveal) {
            onReveal();
            this.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -6% 0px' }
    );
  }
}
