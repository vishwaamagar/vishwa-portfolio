import { NgClass } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  NgZone,
  OnDestroy,
  inject
} from '@angular/core';
import { ThemeService } from '../../../services/theme.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [NgClass],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NavbarComponent implements AfterViewInit, OnDestroy {
  private readonly zone = inject(NgZone);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly themeService = inject(ThemeService);

  menuOpen = false;
  scrolled = false;
  activeSection = 'home';
  readonly cvUrl = 'Vishwaraj_Magar_CV.pdf';
  readonly links = [
    { id: 'about', label: 'ABOUT' },
    { id: 'experience', label: 'EXPERIENCE' },
    { id: 'projects', label: 'PROJECTS' },
    { id: 'technologies', label: 'TECH STACK' },
    { id: 'education', label: 'EDUCATION' },
    { id: 'contact', label: 'GET IN TOUCH' }
  ];

  private readonly sectionIds = ['home', ...this.links.map((link) => link.id)];
  private scrollRaf = 0;
  private removeListeners?: () => void;
  private clicking = false;
  private clickTimer = 0;

  ngAfterViewInit(): void {
    this.setupScrollTracking();
    this.syncHashSection();
  }

  ngOnDestroy(): void {
    this.removeListeners?.();
    if (this.scrollRaf) {
      cancelAnimationFrame(this.scrollRaf);
    }
    if (this.clickTimer) {
      window.clearTimeout(this.clickTimer);
    }
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  onNavClick(event: Event, id: string): void {
    event.preventDefault();
    this.clicking = true;
    this.activeSection = id;
    this.closeMenu();
    this.cdr.markForCheck();

    const target = document.getElementById(id);
    if (target) {
      const top = window.scrollY + target.getBoundingClientRect().top - this.navOffset();
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      history.replaceState(null, '', `#${id}`);
    }

    if (this.clickTimer) {
      window.clearTimeout(this.clickTimer);
    }
    this.clickTimer = window.setTimeout(() => {
      this.clicking = false;
      this.updateActiveFromScroll();
    }, 1100);
  }

  toggleTheme(): void {
    this.themeService.toggle();
    this.cdr.markForCheck();
  }

  get isDark(): boolean {
    return this.themeService.theme() === 'dark';
  }

  private navOffset(): number {
    const raw = getComputedStyle(document.documentElement).getPropertyValue('--nav-h');
    const navHeight = Number.parseFloat(raw) || 84;
    return navHeight + 12;
  }

  private syncHashSection(): void {
    const hash = window.location.hash.replace('#', '');
    if (hash && (this.links.some((link) => link.id === hash) || hash === 'home')) {
      this.activeSection = hash;
      this.cdr.markForCheck();
      queueMicrotask(() => {
        const target = document.getElementById(hash);
        if (!target) {
          return;
        }
        const top = window.scrollY + target.getBoundingClientRect().top - this.navOffset();
        window.scrollTo({ top: Math.max(0, top), behavior: 'auto' });
      });
    }
  }

  private updateActiveFromScroll(): void {
    if (this.clicking) {
      return;
    }

    const probe = this.navOffset() + 8;
    let current = this.sectionIds[0];

    for (const id of this.sectionIds) {
      const el = document.getElementById(id);
      if (!el) {
        continue;
      }

      if (el.getBoundingClientRect().top - probe <= 0) {
        current = id;
      }
    }

    const doc = document.documentElement;
    if (window.innerHeight + window.scrollY >= doc.scrollHeight - 48) {
      current = 'contact';
    }

    const scrolled = window.scrollY > 12;
    if (current !== this.activeSection || scrolled !== this.scrolled) {
      this.activeSection = current;
      this.scrolled = scrolled;
      this.cdr.markForCheck();
    }
  }

  private setupScrollTracking(): void {
    this.zone.runOutsideAngular(() => {
      const onFrame = () => {
        this.scrollRaf = 0;
        this.zone.run(() => this.updateActiveFromScroll());
      };

      const schedule = () => {
        if (this.scrollRaf) {
          return;
        }
        this.scrollRaf = requestAnimationFrame(onFrame);
      };

      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule);
      this.removeListeners = () => {
        window.removeEventListener('scroll', schedule);
        window.removeEventListener('resize', schedule);
      };
      schedule();
    });
  }
}
