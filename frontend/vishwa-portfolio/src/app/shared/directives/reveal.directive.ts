import { Directive, ElementRef, OnDestroy, OnInit, inject } from '@angular/core';
import { RevealObserverService } from '../../services/reveal-observer.service';

@Directive({
  selector: '[appReveal]',
  standalone: true
})
export class RevealDirective implements OnInit, OnDestroy {
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly revealObserver = inject(RevealObserverService);

  ngOnInit(): void {
    const host = this.el.nativeElement;
    host.classList.add('reveal');
    this.revealObserver.observe(host, () => host.classList.add('in-view'));
  }

  ngOnDestroy(): void {
    this.revealObserver.unobserve(this.el.nativeElement);
  }
}
