import { Injectable, NgZone, OnDestroy, inject } from '@angular/core';
import { environment } from '../../environments/environment';

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const SECTION_IDS = ['home', 'about', 'experience', 'projects', 'technologies', 'education', 'contact'] as const;

const SECTION_LABELS: Record<string, string> = {
  home: 'HOME',
  about: 'ABOUT',
  experience: 'EXPERIENCE',
  projects: 'PROJECTS',
  technologies: 'TECH STACK',
  education: 'EDUCATION',
  contact: 'GET IN TOUCH'
};

@Injectable({ providedIn: 'root' })
export class VisitorAnalyticsService implements OnDestroy {
  private readonly zone = inject(NgZone);

  private initialized = false;
  private scriptLoading = false;
  private sectionObserver?: IntersectionObserver;
  private projectObserver?: IntersectionObserver;
  private visibilityHandler?: () => void;
  private pageHideHandler?: () => void;
  private readonly trackedSections = new Set<string>();
  private readonly trackedProjects = new Set<string>();
  private landingSection = 'HOME';
  private lastActiveSection = 'HOME';
  private sessionStartedAt = 0;
  private sessionEndSent = false;

  initializeAnalytics(): void {
    if (this.initialized || this.scriptLoading) {
      return;
    }

    const { enabled, measurementId } = environment.analytics;
    if (!enabled || !measurementId || measurementId === 'YOUR_GA_MEASUREMENT_ID') {
      return;
    }

    this.scriptLoading = true;
    this.sessionStartedAt = Date.now();

    this.zone.runOutsideAngular(() => {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function (...args: unknown[]) {
        window.dataLayer.push(args);
      };
      window.gtag('js', new Date());
      window.gtag('config', measurementId, {
        send_page_view: true,
        anonymize_ip: true
      });

      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
      script.onload = () => {
        this.initialized = true;
        this.scriptLoading = false;
        this.trackEvent('session_start', { landing_section: this.landingSection });
        this.bindSessionEnd();
        this.observeSections();
        this.observeProjects();
      };
      script.onerror = () => {
        this.scriptLoading = false;
      };
      document.head.appendChild(script);
    });
  }

  trackPageView(section: string): void {
    this.trackSectionView(section);
  }

  trackSectionView(section: string): void {
    const label = section.trim().toUpperCase();
    if (!label || this.trackedSections.has(label)) {
      return;
    }

    this.trackedSections.add(label);
    this.lastActiveSection = label;
    if (this.trackedSections.size === 1) {
      this.landingSection = label;
    }

    this.trackEvent('section_view', { section: label });
  }

  trackProjectView(project: string): void {
    const name = project.trim();
    if (!name || this.trackedProjects.has(name)) {
      return;
    }

    this.trackedProjects.add(name);
    this.trackEvent('project_view', { project: name });
  }

  ngOnDestroy(): void {
    this.sectionObserver?.disconnect();
    this.projectObserver?.disconnect();
    if (this.visibilityHandler) {
      document.removeEventListener('visibilitychange', this.visibilityHandler);
    }
    if (this.pageHideHandler) {
      window.removeEventListener('pagehide', this.pageHideHandler);
    }
  }

  private canTrack(): boolean {
    return this.initialized && typeof window.gtag === 'function';
  }

  private trackEvent(name: string, params: Record<string, unknown> = {}): void {
    if (!this.canTrack() || !name) {
      return;
    }

    const payload: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined) {
        payload[key] = value;
      }
    }

    window.gtag?.('event', name, payload);
  }

  private trackSessionEnd(): void {
    if (this.sessionEndSent || !this.canTrack()) {
      return;
    }

    this.sessionEndSent = true;
    const duration =
      this.sessionStartedAt > 0
        ? Math.max(1, Math.round((Date.now() - this.sessionStartedAt) / 1000))
        : 0;

    this.trackEvent('session_end', {
      session_duration_sec: duration,
      landing_section: this.landingSection,
      exit_section: this.lastActiveSection
    });
  }

  private observeSections(): void {
    if (this.sectionObserver || typeof IntersectionObserver === 'undefined') {
      return;
    }

    this.sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue;
          }
          const label = SECTION_LABELS[entry.target.id];
          if (label) {
            this.trackSectionView(label);
          }
        }
      },
      { threshold: 0.35, rootMargin: '0px 0px -10% 0px' }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) {
        this.sectionObserver.observe(el);
      }
    }
  }

  private observeProjects(): void {
    if (this.projectObserver || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const cards = document.querySelectorAll('[data-project-name]');
    if (!cards.length) {
      return;
    }

    this.projectObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue;
          }
          const name = entry.target.getAttribute('data-project-name');
          if (name) {
            this.trackProjectView(name);
            this.projectObserver?.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.45 }
    );

    cards.forEach((card) => this.projectObserver?.observe(card));
  }

  private bindSessionEnd(): void {
    this.visibilityHandler = () => {
      if (document.visibilityState === 'hidden') {
        this.trackSessionEnd();
      }
    };
    this.pageHideHandler = () => this.trackSessionEnd();
    document.addEventListener('visibilitychange', this.visibilityHandler);
    window.addEventListener('pagehide', this.pageHideHandler);
  }
}
