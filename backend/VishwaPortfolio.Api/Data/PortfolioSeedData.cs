using VishwaPortfolio.Api.Models;

namespace VishwaPortfolio.Api.Data;

/// <summary>
/// Resume-aligned seed content used when SQL Server is not yet configured.
/// Mirrors the SQL seed scripts in database/sql-scripts.
/// </summary>
public static class PortfolioSeedData
{
    public static IReadOnlyList<Project> Projects { get; } =
    [
        new Project
        {
            Id = 1,
            Title = "AskApollo Healthcare Platform",
            Role = "Developer",
            Overview = "Healthcare platform work spanning User Portal and Admin Portal features, appointment workflows, patient management, payment workflows, and migration from ASP.NET Web Forms/ASPX to Angular.",
            Technologies = "C#|ASP.NET Core Web API|Angular 18|TypeScript|SQL Server|ADO.NET|Entity Framework Core|HTML|CSS|Bootstrap|REST APIs",
            Features = "User Portal|Admin Portal|Healthcare workflows|Appointment booking|Appointment cancellation|Appointment rescheduling|Patient management|Payment workflows|RESTful APIs|SQL Stored Procedures|Entity Framework Core|ASP.NET Web Forms/ASPX to Angular migration|Reusable UI components|Performance optimization|Production issue resolution",
            Architecture = "Angular frontend consuming ASP.NET Core Web API services backed by SQL Server using Entity Framework Core and ADO.NET stored procedures.",
            FrontendDetails = "Angular 18 with TypeScript, HTML, CSS, and Bootstrap. Built responsive UI components and reusable UI patterns for User Portal and Admin Portal experiences.",
            BackendDetails = "ASP.NET Core Web API with RESTful endpoints supporting healthcare workflows, appointment operations, patient management, and payment workflows.",
            DatabaseDetails = "SQL Server with Stored Procedures, ADO.NET, and Entity Framework Core for data access and performance-focused operations.",
            ChallengesSolutions = "Migrated ASP.NET Web Forms/ASPX surfaces to Angular while maintaining healthcare workflows. Addressed production issues and applied performance optimization across API and UI layers.",
            DisplayOrder = 1
        },
        new Project
        {
            Id = 2,
            Title = "GST BuyNext",
            Role = "Team Member",
            Overview = "Seller order management platform with order processing, transaction workflows, and Razorpay payment gateway integration including server-side signature verification.",
            Technologies = "C#|ASP.NET Core|Web API|SQL Server|Entity Framework|Razorpay|Angular|HTML|CSS|Bootstrap|AJAX",
            Features = "Seller Order Management|Order processing|Transaction workflows|Razorpay integration|Server-side signature verification|Transaction validation|Refund/replacement workflows|Role-based authentication and authorization",
            Architecture = "ASP.NET Core Web API with Angular UI, Entity Framework data access, and Razorpay payment integration with server-side validation.",
            FrontendDetails = "Angular with HTML, CSS, Bootstrap, and AJAX for seller-facing order and transaction interfaces.",
            BackendDetails = "ASP.NET Core Web API handling order processing, transaction workflows, Razorpay integration, server-side signature verification, and role-based authentication and authorization.",
            DatabaseDetails = "SQL Server with Entity Framework for order, transaction, and workflow data.",
            ChallengesSolutions = "Implemented Razorpay integration with server-side signature verification and transaction validation, including refund and replacement workflows under role-based access control.",
            DisplayOrder = 2
        },
        new Project
        {
            Id = 3,
            Title = "GST TICKVIBE",
            Role = "Team Member",
            Overview = "Web-based ticketing platform with category and priority workflows, ticket lifecycle management, employee and customer modules, and real-time customer-agent messaging.",
            Technologies = "C#|ASP.NET MVC|HTML|CSS|JavaScript|ADO.NET|SQL Server",
            Features = "Web-based ticketing platform|Category-based workflows|Priority-based workflows|Assigned/In-Progress/Closed/Overdue lifecycle|Employee and customer modules|Role-based authentication and authorization|Real-time customer-agent messaging",
            Architecture = "ASP.NET MVC application with ADO.NET data access against SQL Server, supporting employee and customer modules with role-based access.",
            FrontendDetails = "HTML, CSS, and JavaScript interfaces for employee and customer ticketing modules.",
            BackendDetails = "ASP.NET MVC backend implementing category and priority workflows, ticket lifecycle states, authentication, authorization, and messaging support.",
            DatabaseDetails = "SQL Server accessed via ADO.NET for ticket, workflow, and messaging data.",
            ChallengesSolutions = "Delivered ticket lifecycle handling across Assigned, In-Progress, Closed, and Overdue states with category/priority workflows and real-time customer-agent messaging.",
            DisplayOrder = 3
        }
    ];

    public static IReadOnlyList<Skill> Skills { get; } =
    [
        new Skill { Id = 1, Category = "Frontend", Name = "HTML", DisplayOrder = 1 },
        new Skill { Id = 2, Category = "Frontend", Name = "CSS", DisplayOrder = 2 },
        new Skill { Id = 3, Category = "Frontend", Name = "JavaScript", DisplayOrder = 3 },
        new Skill { Id = 4, Category = "Frontend", Name = "TypeScript", DisplayOrder = 4 },
        new Skill { Id = 5, Category = "Frontend", Name = "Angular", DisplayOrder = 5 },
        new Skill { Id = 6, Category = "Frontend", Name = "Bootstrap", DisplayOrder = 6 },
        new Skill { Id = 7, Category = "Frontend", Name = "jQuery", DisplayOrder = 7 },
        new Skill { Id = 8, Category = "Frontend", Name = "AJAX", DisplayOrder = 8 },

        new Skill { Id = 9, Category = "Backend", Name = "C#", DisplayOrder = 1 },
        new Skill { Id = 10, Category = "Backend", Name = "ASP.NET", DisplayOrder = 2 },
        new Skill { Id = 11, Category = "Backend", Name = "ASP.NET MVC", DisplayOrder = 3 },
        new Skill { Id = 12, Category = "Backend", Name = "ASP.NET Core", DisplayOrder = 4 },
        new Skill { Id = 13, Category = "Backend", Name = "ASP.NET Web API", DisplayOrder = 5 },
        new Skill { Id = 14, Category = "Backend", Name = "RESTful API", DisplayOrder = 6 },
        new Skill { Id = 15, Category = "Backend", Name = "Web Services", DisplayOrder = 7 },

        new Skill { Id = 16, Category = "Desktop", Name = "WinForms", DisplayOrder = 1 },
        new Skill { Id = 17, Category = "Desktop", Name = "WPF", DisplayOrder = 2 },
        new Skill { Id = 18, Category = "Desktop", Name = "MVVM", DisplayOrder = 3 },
        new Skill { Id = 19, Category = "Desktop", Name = "XAML", DisplayOrder = 4 },

        new Skill { Id = 20, Category = "Database", Name = "SQL Server", DisplayOrder = 1 },
        new Skill { Id = 21, Category = "Database", Name = "Stored Procedures", DisplayOrder = 2 },
        new Skill { Id = 22, Category = "Database", Name = "ADO.NET", DisplayOrder = 3 },
        new Skill { Id = 23, Category = "Database", Name = "Entity Framework", DisplayOrder = 4 },
        new Skill { Id = 24, Category = "Database", Name = "LINQ", DisplayOrder = 5 },

        new Skill { Id = 25, Category = "Cloud/DevOps", Name = "Microsoft Azure", DisplayOrder = 1 },
        new Skill { Id = 26, Category = "Cloud/DevOps", Name = "Azure DevOps", DisplayOrder = 2 },
        new Skill { Id = 27, Category = "Cloud/DevOps", Name = "CI/CD", DisplayOrder = 3 },
        new Skill { Id = 28, Category = "Cloud/DevOps", Name = "Git", DisplayOrder = 4 },

        new Skill { Id = 29, Category = "Tools", Name = "Visual Studio", DisplayOrder = 1 },
        new Skill { Id = 30, Category = "Tools", Name = "VS Code", DisplayOrder = 2 },
        new Skill { Id = 31, Category = "Tools", Name = "SSMS", DisplayOrder = 3 },
        new Skill { Id = 32, Category = "Tools", Name = "Swagger", DisplayOrder = 4 },
        new Skill { Id = 33, Category = "Tools", Name = "IIS", DisplayOrder = 5 },

        new Skill { Id = 34, Category = "Architecture", Name = "MVC", DisplayOrder = 1 },
        new Skill { Id = 35, Category = "Architecture", Name = "N-Tier", DisplayOrder = 2 },
        new Skill { Id = 36, Category = "Architecture", Name = "Layered Architecture", DisplayOrder = 3 },
        new Skill { Id = 37, Category = "Architecture", Name = "Dependency Injection", DisplayOrder = 4 }
    ];

    public static IReadOnlyList<CareerHighlight> CareerHighlights { get; } =
    [
        new CareerHighlight
        {
            Id = 1,
            Title = "Full Stack .NET Development",
            Description = "Delivered scalable web applications using C#, ASP.NET Core, Web API, Angular, and SQL Server across Agile teams.",
            RelatedProject = null,
            DisplayOrder = 1
        },
        new CareerHighlight
        {
            Id = 2,
            Title = "AskApollo Healthcare Platform",
            Description = "Contributed as Developer on healthcare User Portal and Admin Portal features, appointment workflows, patient management, and payment workflows.",
            RelatedProject = "AskApollo Healthcare Platform",
            DisplayOrder = 2
        },
        new CareerHighlight
        {
            Id = 3,
            Title = "ASPX to Angular Migration",
            Description = "Supported migration from ASP.NET Web Forms/ASPX to Angular with reusable UI components and performance-focused updates.",
            RelatedProject = "AskApollo Healthcare Platform",
            DisplayOrder = 3
        },
        new CareerHighlight
        {
            Id = 4,
            Title = "REST API Development",
            Description = "Developed and integrated RESTful APIs with backend business logic, validation, debugging, and testing.",
            RelatedProject = null,
            DisplayOrder = 4
        },
        new CareerHighlight
        {
            Id = 5,
            Title = "Payment Gateway / Razorpay Integration",
            Description = "Worked on payment gateway integration and Razorpay flows including server-side signature verification, transaction validation, and refund/replacement workflows.",
            RelatedProject = "GST BuyNext",
            DisplayOrder = 5
        },
        new CareerHighlight
        {
            Id = 6,
            Title = "Admin and User Portal Development",
            Description = "Built and enhanced User Portal and Admin Portal features and workflows for production applications.",
            RelatedProject = "AskApollo Healthcare Platform",
            DisplayOrder = 6
        },
        new CareerHighlight
        {
            Id = 7,
            Title = "SQL Server and Stored Procedures",
            Description = "Implemented database operations using SQL Server, Stored Procedures, ADO.NET, Entity Framework, and LINQ.",
            RelatedProject = null,
            DisplayOrder = 7
        },
        new CareerHighlight
        {
            Id = 8,
            Title = "Production Support",
            Description = "Performed production issue resolution, debugging, testing, API integration, and production support.",
            RelatedProject = null,
            DisplayOrder = 8
        },
        new CareerHighlight
        {
            Id = 9,
            Title = "Performance Optimization",
            Description = "Applied performance optimization across APIs, UI components, and database-backed workflows.",
            RelatedProject = null,
            DisplayOrder = 9
        }
    ];
}
