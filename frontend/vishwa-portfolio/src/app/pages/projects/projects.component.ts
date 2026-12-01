import { NgClass } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  inject
} from '@angular/core';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { assetUrl, onImageError } from '../../shared/utils/image-fallback';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [NgClass, SectionHeaderComponent, RevealDirective],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectsComponent implements AfterViewInit, OnDestroy {
  private readonly host = inject(ElementRef<HTMLElement>);
  private observer?: IntersectionObserver;

  readonly onImageError = onImageError;
  readonly imageSrc = assetUrl;
  readonly projects = [
    {
      id: 'askapollo',
      title: 'AskApollo Healthcare Platform',
      description:
        'Healthcare platform work spanning User Portal and Admin Portal features, appointment workflows, patient management, payment workflows, and migration from ASP.NET Web Forms/ASPX to Angular.',
      image: 'assets/images/project-askapollo.png',
      imageAlt: 'AskApollo Healthcare Platform',
      reverse: false,
      technologies: [
        'C#',
        'ASP.NET Core Web API',
        'Angular 18',
        'TypeScript',
        'SQL Server',
        'ADO.NET',
        'Entity Framework Core',
        'REST APIs',
        'HTML',
        'CSS',
        'Bootstrap'
      ],
      points: [
        'User and Admin Portal development',
        'Appointment booking, cancellation and rescheduling workflows',
        'Patient management and healthcare workflows',
        'REST API development using ASP.NET Core Web API',
        'SQL Server, Stored Procedures and EF Core implementation',
        'Migration of legacy ASP.NET Web Forms modules to Angular'
      ]
    },
    {
      id: 'buynext',
      title: 'GST BuyNext',
      description:
        'Seller order management platform with order processing, transaction workflows, and Razorpay payment gateway integration including server-side signature verification.',
      image: 'assets/images/project-buynext.png',
      imageAlt: 'GST BuyNext',
      reverse: true,
      technologies: [
        'C#',
        'ASP.NET Core',
        'Web API',
        'SQL Server',
        'Entity Framework',
        'Razorpay',
        'Angular',
        'HTML',
        'CSS',
        'Bootstrap',
        'AJAX'
      ],
      points: [
        'Seller Order Management',
        'Order and transaction workflows',
        'Razorpay payment gateway integration',
        'Server-side payment signature verification',
        'Refund and replacement workflows',
        'Role-based authentication and authorization'
      ]
    },
    {
      id: 'tickvibe',
      title: 'GST TICKVIBE',
      description:
        'Web-based ticketing platform with category and priority workflows, ticket lifecycle management, employee and customer modules, and real-time customer-agent messaging.',
      image: 'assets/images/project-tickvibe.png',
      imageAlt: 'GST TICKVIBE',
      reverse: false,
      technologies: ['C#', 'ASP.NET MVC', 'HTML', 'CSS', 'JavaScript', 'ADO.NET', 'SQL Server'],
      points: [
        'Web-based ticketing platform',
        'Category and priority-based workflows',
        'Assigned / In-Progress / Closed / Overdue ticket lifecycle',
        'Employee and customer modules',
        'Role-based authentication and authorization',
        'Real-time customer-agent messaging'
      ]
    }
  ];

  ngAfterViewInit(): void {
    const cards = Array.from(this.host.nativeElement.querySelectorAll('.project')) as HTMLElement[];
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealIfVisible = (card: HTMLElement) => {
      const rect = card.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        card.classList.add('is-visible');
      }
    };

    if (reducedMotion) {
      cards.forEach((card) => card.classList.add('is-visible'));
      return;
    }

    cards.forEach(revealIfVisible);

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle('is-visible', entry.isIntersecting);
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -5% 0px' }
    );

    cards.forEach((card) => this.observer?.observe(card));
    window.setTimeout(() => cards.forEach(revealIfVisible), 250);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
