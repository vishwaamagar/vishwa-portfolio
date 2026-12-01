import { Component } from '@angular/core';

@Component({
  selector: 'app-resume',
  standalone: true,
  imports: [],
  templateUrl: './resume.component.html',
  styleUrl: './resume.component.scss'
})
export class ResumeComponent {
  readonly profile = {
    name: 'Vishwaraj Magar',
    title: 'Software Developer',
    experience: '2 years',
    summary:
      'Full-Stack .NET Developer with 2 years of hands-on experience delivering scalable, secure, and performance-optimized web and desktop applications.'
  };

  readonly experience = [
    {
      company: 'Quad One Technologies',
      role: 'Software Engineer',
      location: 'Hyderabad',
      period: 'Apr 2026 – Present',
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
      role: 'Software Developer',
      location: 'Pune',
      period: 'Aug 2024 – Apr 18, 2026',
      bullets: [
        'Developed applications using C#, ASP.NET MVC, ASP.NET Core, Web API, and SQL Server.',
        'Developed RESTful APIs and backend business logic.',
        'Worked with Angular, JavaScript, HTML, CSS, Bootstrap, jQuery, and AJAX.',
        'Implemented database operations using ADO.NET, Entity Framework, LINQ, and Stored Procedures.',
        'Worked on payment gateway integration and transaction workflows.',
        'Implemented authentication, authorization, and data validation.',
        'Performed debugging, testing, API integration, and production support.',
        'Followed Agile/Scrum practices.'
      ]
    }
  ];
}
