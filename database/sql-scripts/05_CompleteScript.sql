/*
    VISHWA.DEV Portfolio - Complete SQL Script
    ============================================================
    MANUAL EXECUTION ONLY.
    Do NOT run this from the application.
    Safe to run in SSMS / Azure Data Studio as a single batch file.
    ============================================================
*/

IF DB_ID(N'VishwaPortfolioDb') IS NULL
BEGIN
    CREATE DATABASE VishwaPortfolioDb;
END
GO

USE VishwaPortfolioDb;
GO

IF OBJECT_ID(N'dbo.Projects', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Projects
    (
        Id INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_Projects PRIMARY KEY,
        Title NVARCHAR(200) NOT NULL,
        Role NVARCHAR(100) NOT NULL,
        Overview NVARCHAR(2000) NOT NULL,
        Technologies NVARCHAR(1000) NOT NULL,
        Features NVARCHAR(2000) NOT NULL,
        Architecture NVARCHAR(2000) NOT NULL,
        FrontendDetails NVARCHAR(2000) NOT NULL,
        BackendDetails NVARCHAR(2000) NOT NULL,
        DatabaseDetails NVARCHAR(2000) NOT NULL,
        ChallengesSolutions NVARCHAR(2000) NOT NULL,
        DisplayOrder INT NOT NULL CONSTRAINT DF_Projects_DisplayOrder DEFAULT (0),
        IsActive BIT NOT NULL CONSTRAINT DF_Projects_IsActive DEFAULT (1),
        CreatedAtUtc DATETIME2 NOT NULL CONSTRAINT DF_Projects_CreatedAtUtc DEFAULT (SYSUTCDATETIME()),
        CONSTRAINT UQ_Projects_Title UNIQUE (Title),
        CONSTRAINT CK_Projects_DisplayOrder CHECK (DisplayOrder >= 0)
    );
END
GO

IF OBJECT_ID(N'dbo.Skills', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Skills
    (
        Id INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_Skills PRIMARY KEY,
        Category NVARCHAR(100) NOT NULL,
        Name NVARCHAR(100) NOT NULL,
        DisplayOrder INT NOT NULL CONSTRAINT DF_Skills_DisplayOrder DEFAULT (0),
        IsActive BIT NOT NULL CONSTRAINT DF_Skills_IsActive DEFAULT (1),
        CreatedAtUtc DATETIME2 NOT NULL CONSTRAINT DF_Skills_CreatedAtUtc DEFAULT (SYSUTCDATETIME()),
        CONSTRAINT UQ_Skills_Category_Name UNIQUE (Category, Name),
        CONSTRAINT CK_Skills_DisplayOrder CHECK (DisplayOrder >= 0),
        CONSTRAINT CK_Skills_Category CHECK (Category IN (
            N'Frontend', N'Backend', N'Desktop', N'Database', N'Cloud/DevOps', N'Tools', N'Architecture'
        ))
    );
END
GO

IF OBJECT_ID(N'dbo.CareerHighlights', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.CareerHighlights
    (
        Id INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_CareerHighlights PRIMARY KEY,
        Title NVARCHAR(200) NOT NULL,
        Description NVARCHAR(2000) NOT NULL,
        RelatedProject NVARCHAR(200) NULL,
        DisplayOrder INT NOT NULL CONSTRAINT DF_CareerHighlights_DisplayOrder DEFAULT (0),
        IsActive BIT NOT NULL CONSTRAINT DF_CareerHighlights_IsActive DEFAULT (1),
        CreatedAtUtc DATETIME2 NOT NULL CONSTRAINT DF_CareerHighlights_CreatedAtUtc DEFAULT (SYSUTCDATETIME()),
        CONSTRAINT UQ_CareerHighlights_Title UNIQUE (Title),
        CONSTRAINT CK_CareerHighlights_DisplayOrder CHECK (DisplayOrder >= 0)
    );
END
GO

IF OBJECT_ID(N'dbo.ContactMessages', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.ContactMessages
    (
        Id INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_ContactMessages PRIMARY KEY,
        Name NVARCHAR(100) NOT NULL,
        Email NVARCHAR(256) NOT NULL,
        Subject NVARCHAR(200) NOT NULL,
        Message NVARCHAR(4000) NOT NULL,
        CreatedAtUtc DATETIME2 NOT NULL CONSTRAINT DF_ContactMessages_CreatedAtUtc DEFAULT (SYSUTCDATETIME()),
        EmailNotificationSent BIT NOT NULL CONSTRAINT DF_ContactMessages_EmailNotificationSent DEFAULT (0),
        CONSTRAINT CK_ContactMessages_Email CHECK (Email LIKE N'%@%.%')
    );
END
GO

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = N'IX_Projects_IsActive_DisplayOrder' AND object_id = OBJECT_ID(N'dbo.Projects'))
    CREATE INDEX IX_Projects_IsActive_DisplayOrder ON dbo.Projects (IsActive, DisplayOrder);
GO

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = N'IX_Skills_Category_IsActive_DisplayOrder' AND object_id = OBJECT_ID(N'dbo.Skills'))
    CREATE INDEX IX_Skills_Category_IsActive_DisplayOrder ON dbo.Skills (Category, IsActive, DisplayOrder);
GO

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = N'IX_CareerHighlights_IsActive_DisplayOrder' AND object_id = OBJECT_ID(N'dbo.CareerHighlights'))
    CREATE INDEX IX_CareerHighlights_IsActive_DisplayOrder ON dbo.CareerHighlights (IsActive, DisplayOrder);
GO

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = N'IX_ContactMessages_CreatedAtUtc' AND object_id = OBJECT_ID(N'dbo.ContactMessages'))
    CREATE INDEX IX_ContactMessages_CreatedAtUtc ON dbo.ContactMessages (CreatedAtUtc DESC);
GO

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = N'IX_ContactMessages_Email' AND object_id = OBJECT_ID(N'dbo.ContactMessages'))
    CREATE INDEX IX_ContactMessages_Email ON dbo.ContactMessages (Email);
GO

CREATE OR ALTER PROCEDURE dbo.usp_Projects_GetAll
AS
BEGIN
    SET NOCOUNT ON;
    SELECT Id, Title, Role, Overview, Technologies, Features, Architecture,
           FrontendDetails, BackendDetails, DatabaseDetails, ChallengesSolutions, DisplayOrder, IsActive
    FROM dbo.Projects
    WHERE IsActive = 1
    ORDER BY DisplayOrder ASC, Id ASC;
END
GO

CREATE OR ALTER PROCEDURE dbo.usp_Projects_GetById
    @Id INT
AS
BEGIN
    SET NOCOUNT ON;
    SELECT Id, Title, Role, Overview, Technologies, Features, Architecture,
           FrontendDetails, BackendDetails, DatabaseDetails, ChallengesSolutions, DisplayOrder, IsActive
    FROM dbo.Projects
    WHERE Id = @Id AND IsActive = 1;
END
GO

CREATE OR ALTER PROCEDURE dbo.usp_Skills_GetAll
AS
BEGIN
    SET NOCOUNT ON;
    SELECT Id, Category, Name, DisplayOrder, IsActive
    FROM dbo.Skills
    WHERE IsActive = 1
    ORDER BY
        CASE Category
            WHEN N'Frontend' THEN 1
            WHEN N'Backend' THEN 2
            WHEN N'Desktop' THEN 3
            WHEN N'Database' THEN 4
            WHEN N'Cloud/DevOps' THEN 5
            WHEN N'Tools' THEN 6
            WHEN N'Architecture' THEN 7
            ELSE 99
        END,
        DisplayOrder ASC,
        Name ASC;
END
GO

CREATE OR ALTER PROCEDURE dbo.usp_CareerHighlights_GetAll
AS
BEGIN
    SET NOCOUNT ON;
    SELECT Id, Title, Description, RelatedProject, DisplayOrder, IsActive
    FROM dbo.CareerHighlights
    WHERE IsActive = 1
    ORDER BY DisplayOrder ASC, Id ASC;
END
GO

CREATE OR ALTER PROCEDURE dbo.usp_ContactMessages_Insert
    @Name NVARCHAR(100),
    @Email NVARCHAR(256),
    @Subject NVARCHAR(200),
    @Message NVARCHAR(4000),
    @CreatedAtUtc DATETIME2,
    @NewId INT OUTPUT
AS
BEGIN
    SET NOCOUNT ON;
    INSERT INTO dbo.ContactMessages (Name, Email, Subject, Message, CreatedAtUtc, EmailNotificationSent)
    VALUES (@Name, @Email, @Subject, @Message, @CreatedAtUtc, 0);
    SET @NewId = SCOPE_IDENTITY();
END
GO

CREATE OR ALTER PROCEDURE dbo.usp_ContactMessages_MarkEmailSent
    @Id INT
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE dbo.ContactMessages SET EmailNotificationSent = 1 WHERE Id = @Id;
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Projects WHERE Title = N'AskApollo Healthcare Platform')
BEGIN
    INSERT INTO dbo.Projects
    (Title, Role, Overview, Technologies, Features, Architecture, FrontendDetails, BackendDetails, DatabaseDetails, ChallengesSolutions, DisplayOrder, IsActive)
    VALUES
    (
        N'AskApollo Healthcare Platform',
        N'Developer',
        N'Healthcare platform work spanning User Portal and Admin Portal features, appointment workflows, patient management, payment workflows, and migration from ASP.NET Web Forms/ASPX to Angular.',
        N'C#|ASP.NET Core Web API|Angular 18|TypeScript|SQL Server|ADO.NET|Entity Framework Core|HTML|CSS|Bootstrap|REST APIs',
        N'User Portal|Admin Portal|Healthcare workflows|Appointment booking|Appointment cancellation|Appointment rescheduling|Patient management|Payment workflows|RESTful APIs|SQL Stored Procedures|Entity Framework Core|ASP.NET Web Forms/ASPX to Angular migration|Reusable UI components|Performance optimization|Production issue resolution',
        N'Angular frontend consuming ASP.NET Core Web API services backed by SQL Server using Entity Framework Core and ADO.NET stored procedures.',
        N'Angular 18 with TypeScript, HTML, CSS, and Bootstrap. Built responsive UI components and reusable UI patterns for User Portal and Admin Portal experiences.',
        N'ASP.NET Core Web API with RESTful endpoints supporting healthcare workflows, appointment operations, patient management, and payment workflows.',
        N'SQL Server with Stored Procedures, ADO.NET, and Entity Framework Core for data access and performance-focused operations.',
        N'Migrated ASP.NET Web Forms/ASPX surfaces to Angular while maintaining healthcare workflows. Addressed production issues and applied performance optimization across API and UI layers.',
        1, 1
    );
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Projects WHERE Title = N'GST BuyNext')
BEGIN
    INSERT INTO dbo.Projects
    (Title, Role, Overview, Technologies, Features, Architecture, FrontendDetails, BackendDetails, DatabaseDetails, ChallengesSolutions, DisplayOrder, IsActive)
    VALUES
    (
        N'GST BuyNext',
        N'Team Member',
        N'Seller order management platform with order processing, transaction workflows, and Razorpay payment gateway integration including server-side signature verification.',
        N'C#|ASP.NET Core|Web API|SQL Server|Entity Framework|Razorpay|Angular|HTML|CSS|Bootstrap|AJAX',
        N'Seller Order Management|Order processing|Transaction workflows|Razorpay integration|Server-side signature verification|Transaction validation|Refund/replacement workflows|Role-based authentication and authorization',
        N'ASP.NET Core Web API with Angular UI, Entity Framework data access, and Razorpay payment integration with server-side validation.',
        N'Angular with HTML, CSS, Bootstrap, and AJAX for seller-facing order and transaction interfaces.',
        N'ASP.NET Core Web API handling order processing, transaction workflows, Razorpay integration, server-side signature verification, and role-based authentication and authorization.',
        N'SQL Server with Entity Framework for order, transaction, and workflow data.',
        N'Implemented Razorpay integration with server-side signature verification and transaction validation, including refund and replacement workflows under role-based access control.',
        2, 1
    );
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Projects WHERE Title = N'GST TICKVIBE')
BEGIN
    INSERT INTO dbo.Projects
    (Title, Role, Overview, Technologies, Features, Architecture, FrontendDetails, BackendDetails, DatabaseDetails, ChallengesSolutions, DisplayOrder, IsActive)
    VALUES
    (
        N'GST TICKVIBE',
        N'Team Member',
        N'Web-based ticketing platform with category and priority workflows, ticket lifecycle management, employee and customer modules, and real-time customer-agent messaging.',
        N'C#|ASP.NET MVC|HTML|CSS|JavaScript|ADO.NET|SQL Server',
        N'Web-based ticketing platform|Category-based workflows|Priority-based workflows|Assigned/In-Progress/Closed/Overdue lifecycle|Employee and customer modules|Role-based authentication and authorization|Real-time customer-agent messaging',
        N'ASP.NET MVC application with ADO.NET data access against SQL Server, supporting employee and customer modules with role-based access.',
        N'HTML, CSS, and JavaScript interfaces for employee and customer ticketing modules.',
        N'ASP.NET MVC backend implementing category and priority workflows, ticket lifecycle states, authentication, authorization, and messaging support.',
        N'SQL Server accessed via ADO.NET for ticket, workflow, and messaging data.',
        N'Delivered ticket lifecycle handling across Assigned, In-Progress, Closed, and Overdue states with category/priority workflows and real-time customer-agent messaging.',
        3, 1
    );
END
GO

MERGE dbo.Skills AS target
USING (VALUES
    (N'Frontend', N'HTML', 1), (N'Frontend', N'CSS', 2), (N'Frontend', N'JavaScript', 3), (N'Frontend', N'TypeScript', 4),
    (N'Frontend', N'Angular', 5), (N'Frontend', N'Bootstrap', 6), (N'Frontend', N'jQuery', 7), (N'Frontend', N'AJAX', 8),
    (N'Backend', N'C#', 1), (N'Backend', N'ASP.NET', 2), (N'Backend', N'ASP.NET MVC', 3), (N'Backend', N'ASP.NET Core', 4),
    (N'Backend', N'ASP.NET Web API', 5), (N'Backend', N'RESTful API', 6), (N'Backend', N'Web Services', 7),
    (N'Desktop', N'WinForms', 1), (N'Desktop', N'WPF', 2), (N'Desktop', N'MVVM', 3), (N'Desktop', N'XAML', 4),
    (N'Database', N'SQL Server', 1), (N'Database', N'Stored Procedures', 2), (N'Database', N'ADO.NET', 3),
    (N'Database', N'Entity Framework', 4), (N'Database', N'LINQ', 5),
    (N'Cloud/DevOps', N'Microsoft Azure', 1), (N'Cloud/DevOps', N'Azure DevOps', 2), (N'Cloud/DevOps', N'CI/CD', 3), (N'Cloud/DevOps', N'Git', 4),
    (N'Tools', N'Visual Studio', 1), (N'Tools', N'VS Code', 2), (N'Tools', N'SSMS', 3), (N'Tools', N'Swagger', 4), (N'Tools', N'IIS', 5),
    (N'Architecture', N'MVC', 1), (N'Architecture', N'N-Tier', 2), (N'Architecture', N'Layered Architecture', 3), (N'Architecture', N'Dependency Injection', 4)
) AS source (Category, Name, DisplayOrder)
ON target.Category = source.Category AND target.Name = source.Name
WHEN NOT MATCHED THEN
    INSERT (Category, Name, DisplayOrder, IsActive)
    VALUES (source.Category, source.Name, source.DisplayOrder, 1);
GO

IF NOT EXISTS (SELECT 1 FROM dbo.CareerHighlights WHERE Title = N'Full Stack .NET Development')
BEGIN
    INSERT INTO dbo.CareerHighlights (Title, Description, RelatedProject, DisplayOrder, IsActive)
    VALUES
    (N'Full Stack .NET Development', N'Delivered scalable web applications using C#, ASP.NET Core, Web API, Angular, and SQL Server across Agile teams.', NULL, 1, 1),
    (N'AskApollo Healthcare Platform', N'Contributed as Developer on healthcare User Portal and Admin Portal features, appointment workflows, patient management, and payment workflows.', N'AskApollo Healthcare Platform', 2, 1),
    (N'ASPX to Angular Migration', N'Supported migration from ASP.NET Web Forms/ASPX to Angular with reusable UI components and performance-focused updates.', N'AskApollo Healthcare Platform', 3, 1),
    (N'REST API Development', N'Developed and integrated RESTful APIs with backend business logic, validation, debugging, and testing.', NULL, 4, 1),
    (N'Payment Gateway / Razorpay Integration', N'Worked on payment gateway integration and Razorpay flows including server-side signature verification, transaction validation, and refund/replacement workflows.', N'GST BuyNext', 5, 1),
    (N'Admin and User Portal Development', N'Built and enhanced User Portal and Admin Portal features and workflows for production applications.', N'AskApollo Healthcare Platform', 6, 1),
    (N'SQL Server and Stored Procedures', N'Implemented database operations using SQL Server, Stored Procedures, ADO.NET, Entity Framework, and LINQ.', NULL, 7, 1),
    (N'Production Support', N'Performed production issue resolution, debugging, testing, API integration, and production support.', NULL, 8, 1),
    (N'Performance Optimization', N'Applied performance optimization across APIs, UI components, and database-backed workflows.', NULL, 9, 1);
END
GO
