import { NgClass } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [NgClass, SectionHeaderComponent, RevealDirective],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectsComponent {
  readonly projects = [
    {
      id: 'askapollo',
      title: 'AskApollo Healthcare Platform',
      role: 'Developer',
      description:
        'Healthcare platform work spanning User Portal and Admin Portal features, appointment workflows, patient management, payment workflows, and migration from ASP.NET Web Forms/ASPX to Angular.',
      image: 'Connected Care_ Healthcare Technology in Focus.png',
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
      role: 'Team Member',
      description:
        'Seller order management platform with order processing, transaction workflows, and Razorpay payment gateway integration including server-side signature verification.',
      image: 'E-commerce Dashboard with Shopping Essentials.png',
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
      role: 'Team Member',
      description:
        'Web-based ticketing platform with category and priority workflows, ticket lifecycle management, employee and customer modules, and real-time customer-agent messaging.',
      image: 'Modern Helpdesk Ticketing Workspace.png',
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
}
