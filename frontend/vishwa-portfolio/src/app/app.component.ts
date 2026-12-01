import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, inject } from '@angular/core';
import { AboutComponent } from './pages/about/about.component';
import { ContactComponent } from './pages/contact/contact.component';
import { EducationComponent } from './pages/education/education.component';
import { ExperienceComponent } from './pages/experience/experience.component';
import { HomeComponent } from './pages/home/home.component';
import { ProjectsComponent } from './pages/projects/projects.component';
import { TechnologiesComponent } from './pages/technologies/technologies.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { VisitorAnalyticsService } from './services/visitor-analytics.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent,
    HomeComponent,
    AboutComponent,
    ExperienceComponent,
    ProjectsComponent,
    TechnologiesComponent,
    EducationComponent,
    ContactComponent,
    FooterComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent implements OnInit, OnDestroy {
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly analytics = inject(VisitorAnalyticsService);

  private introTimer = 0;
  private hideTimer = 0;
  private analyticsTimer = 0;

  readonly introChars = [...'VISHWARAJ'];
  showIntro = true;
  introLeaving = false;
  introReducedMotion = false;

  ngOnInit(): void {
    this.introReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const charDelay = 95;
    const charDuration = 280;
    const hold = this.introReducedMotion ? 180 : 220;
    const fadeMs = this.introReducedMotion ? 0 : 320;
    const startLeave = this.introReducedMotion ? 0 : (this.introChars.length - 1) * charDelay + charDuration;

    this.introTimer = window.setTimeout(() => {
      this.introLeaving = true;
      this.cdr.markForCheck();
      this.hideTimer = window.setTimeout(() => {
        this.showIntro = false;
        this.cdr.markForCheck();
        this.analyticsTimer = window.setTimeout(() => {
          this.analytics.initializeAnalytics();
        }, 400);
      }, fadeMs);
    }, startLeave + hold);
  }

  ngOnDestroy(): void {
    if (this.introTimer) {
      window.clearTimeout(this.introTimer);
    }
    if (this.hideTimer) {
      window.clearTimeout(this.hideTimer);
    }
    if (this.analyticsTimer) {
      window.clearTimeout(this.analyticsTimer);
    }
  }
}
