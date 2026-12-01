/*
    VISHWA.DEV Portfolio - Tables, Constraints, Indexes
    Run after 01_CreateDatabase.sql
*/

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
BEGIN
    CREATE INDEX IX_Projects_IsActive_DisplayOrder
        ON dbo.Projects (IsActive, DisplayOrder);
END
GO

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = N'IX_Skills_Category_IsActive_DisplayOrder' AND object_id = OBJECT_ID(N'dbo.Skills'))
BEGIN
    CREATE INDEX IX_Skills_Category_IsActive_DisplayOrder
        ON dbo.Skills (Category, IsActive, DisplayOrder);
END
GO

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = N'IX_CareerHighlights_IsActive_DisplayOrder' AND object_id = OBJECT_ID(N'dbo.CareerHighlights'))
BEGIN
    CREATE INDEX IX_CareerHighlights_IsActive_DisplayOrder
        ON dbo.CareerHighlights (IsActive, DisplayOrder);
END
GO

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = N'IX_ContactMessages_CreatedAtUtc' AND object_id = OBJECT_ID(N'dbo.ContactMessages'))
BEGIN
    CREATE INDEX IX_ContactMessages_CreatedAtUtc
        ON dbo.ContactMessages (CreatedAtUtc DESC);
END
GO

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = N'IX_ContactMessages_Email' AND object_id = OBJECT_ID(N'dbo.ContactMessages'))
BEGIN
    CREATE INDEX IX_ContactMessages_Email
        ON dbo.ContactMessages (Email);
END
GO
