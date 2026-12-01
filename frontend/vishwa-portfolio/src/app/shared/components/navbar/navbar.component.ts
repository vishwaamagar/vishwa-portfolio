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

  private sectionObserver?: IntersectionObserver;
  private scrollRaf = 0;
  private removeScrollListener?: () => void;
  private clicking = false;
  private clickTimer = 0;

  ngAfterViewInit(): void {
    this.setupActiveSectionObserver();
    this.setupScrolledStateListener();
    this.syncHashSection();
  }

  ngOnDestroy(): void {
    this.sectionObserver?.disconnect();
    this.removeScrollListener?.();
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
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', `#${id}`);
    }

    if (this.clickTimer) {
      window.clearTimeout(this.clickTimer);
    }
    this.clickTimer = window.setTimeout(() => {
      this.clicking = false;
    }, 900);
  }

  toggleTheme(): void {
    this.themeService.toggle();
    this.cdr.markForCheck();
  }

  get isDark(): boolean {
    return this.themeService.theme() === 'dark';
  }

  private syncHashSection(): void {
    const hash = window.location.hash.replace('#', '');
    if (hash && (this.links.some((link) => link.id === hash) || hash === 'home')) {
      this.activeSection = hash;
      this.cdr.markForCheck();
      queueMicrotask(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'auto', block: 'start' });
      });
    }
  }

  private setupActiveSectionObserver(): void {
    this.sectionObserver = new IntersectionObserver(
      (entries) => {
        if (this.clicking) {
          return;
        }

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id && visible.target.id !== this.activeSection) {
          this.activeSection = visible.target.id;
          this.cdr.markForCheck();
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: [0.12, 0.28, 0.45] }
    );

    queueMicrotask(() => {
      for (const id of ['home', ...this.links.map((link) => link.id)]) {
        const el = document.getElementById(id);
        if (el) {
          this.sectionObserver?.observe(el);
        }
      }
    });
  }

  private setupScrolledStateListener(): void {
    this.zone.runOutsideAngular(() => {
      const onScroll = () => {
        if (this.scrollRaf) {
          return;
        }

        this.scrollRaf = requestAnimationFrame(() => {
          this.scrollRaf = 0;
          const scrolled = window.scrollY > 12;
          const nearBottom =
            window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 96;

          if (scrolled !== this.scrolled || (nearBottom && !this.clicking && this.activeSection !== 'contact')) {
            this.zone.run(() => {
              this.scrolled = scrolled;
              if (nearBottom && !this.clicking) {
                this.activeSection = 'contact';
              }
              this.cdr.markForCheck();
            });
          }
        });
      };

      window.addEventListener('scroll', onScroll, { passive: true });
      this.removeScrollListener = () => window.removeEventListener('scroll', onScroll);
      onScroll();
    });
  }
}
