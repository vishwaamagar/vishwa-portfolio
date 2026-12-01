import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { TechIconComponent } from '../../shared/components/tech-icon/tech-icon.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-technologies',
  standalone: true,
  imports: [SectionHeaderComponent, TechIconComponent, RevealDirective],
  templateUrl: './technologies.component.html',
  styleUrl: './technologies.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TechnologiesComponent {
  readonly groups = [
    {
      key: 'frontend',
      index: '01',
      category: 'FRONTEND',
      description: 'Interfaces & interaction',
      domainIcon: 'frontend',
      items: [
        { name: 'HTML', logo: 'html' },
        { name: 'CSS', logo: 'css' },
        { name: 'JavaScript', logo: 'javascript' },
        { name: 'TypeScript', logo: 'typescript' },
        { name: 'Angular', logo: 'angular' },
        { name: 'Bootstrap', logo: 'bootstrap' },
        { name: 'jQuery', logo: 'jquery' },
        { name: 'AJAX', logo: 'api' }
      ]
    },
    {
      key: 'backend',
      index: '02',
      category: 'BACKEND',
      description: 'Application logic & APIs',
      domainIcon: 'backend',
      items: [
        { name: 'C#', logo: 'csharp' },
        { name: 'ASP.NET', logo: 'dotnet' },
        { name: 'ASP.NET MVC', logo: 'dotnet' },
        { name: 'ASP.NET Core', logo: 'dotnet' },
        { name: 'ASP.NET Web API', logo: 'dotnet' },
        { name: 'RESTful API', logo: 'api' },
        { name: 'Web Services', logo: 'api' },
        { name: 'ASPX Pages', logo: 'aspx' },
        { name: 'WPF', logo: 'dotnet' }
      ]
    },
    {
      key: 'database',
      index: '03',
      category: 'DATABASE',
      description: 'Data & persistence',
      domainIcon: 'database',
      items: [
        { name: 'SQL', logo: 'sqlserver' },
        { name: 'SQL Server', logo: 'sqlserver' },
        { name: 'Stored Procedures', logo: 'database' },
        { name: 'ADO.NET', logo: 'dotnet' },
        { name: 'Entity Framework', logo: 'dotnet' },
        { name: 'LINQ', logo: 'code' }
      ]
    },
    {
      key: 'other',
      index: '04',
      category: 'OTHER',
      description: 'Tools & platform services',
      domainIcon: 'other',
      items: [
        { name: 'Visual Studio', logo: 'visualstudio' },
        { name: 'Postman', logo: 'postman' },
        { name: 'Dependency Injection (DI)', logo: 'architecture' },
        { name: 'Azure', logo: 'azure' },
        { name: 'Swagger', logo: 'swagger' },
        { name: 'Git', logo: 'git' }
      ]
    }
  ];
}
