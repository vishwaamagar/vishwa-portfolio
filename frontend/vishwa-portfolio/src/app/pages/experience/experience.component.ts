import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [SectionHeaderComponent, RevealDirective],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExperienceComponent {
  readonly roles = [
    {
      company: 'Quad One Technologies',
      title: 'Software Engineer',
      location: 'Hyderabad',
      period: 'APR 2026 – PRESENT',
      bullets: [
        'Developed web applications using C#, ASP.NET Core, Web API, Angular, and SQL Server.',
        'Developed and integrated RESTful APIs.',
        'Worked on User Portal and Admin Portal features and workflows.',
        'Implemented ADO.NET, Entity Framework Core, LINQ, and Stored Procedures.',
        'Developed responsive Angular UI components.',
        'Performed API integration, debugging, testing, bug fixing, and performance optimization.',
        'Used Git, Visual Studio, SQL Server, Swagger, and Azure DevOps.'
      ]
    },
    {
      company: 'Gaya Software and Technology',
      title: 'Software Developer',
      location: 'Pune',
      period: 'AUG 2024 – APR 18, 2026',
      bullets: [
        'Developed applications using C#, ASP.NET MVC, ASP.NET Core, Web API, and SQL Server.',
        'Developed RESTful APIs and backend business logic.',
        'Worked with Angular, JavaScript, HTML, CSS, Bootstrap, jQuery, and AJAX.',
        'Implemented ADO.NET, Entity Framework, LINQ, and Stored Procedures.',
        'Worked on payment gateway integration and transaction workflows.',
        'Implemented authentication, authorization, and data validation.',
        'Performed debugging, testing, API integration, and production support.',
        'Followed Agile/Scrum practices.'
      ]
    }
  ];
}
