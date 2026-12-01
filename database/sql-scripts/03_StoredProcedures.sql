/*
    VISHWA.DEV Portfolio - Stored Procedures
    Run after 02_CreateTables.sql
*/

USE VishwaPortfolioDb;
GO

CREATE OR ALTER PROCEDURE dbo.usp_Projects_GetAll
AS
BEGIN
    SET NOCOUNT ON;

    SELECT
        Id,
        Title,
        Role,
        Overview,
        Technologies,
        Features,
        Architecture,
        FrontendDetails,
        BackendDetails,
        DatabaseDetails,
        ChallengesSolutions,
        DisplayOrder,
        IsActive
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

    SELECT
        Id,
        Title,
        Role,
        Overview,
        Technologies,
        Features,
        Architecture,
        FrontendDetails,
        BackendDetails,
        DatabaseDetails,
        ChallengesSolutions,
        DisplayOrder,
        IsActive
    FROM dbo.Projects
    WHERE Id = @Id
      AND IsActive = 1;
END
GO

CREATE OR ALTER PROCEDURE dbo.usp_Skills_GetAll
AS
BEGIN
    SET NOCOUNT ON;

    SELECT
        Id,
        Category,
        Name,
        DisplayOrder,
        IsActive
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

    SELECT
        Id,
        Title,
        Description,
        RelatedProject,
        DisplayOrder,
        IsActive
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

    INSERT INTO dbo.ContactMessages
    (
        Name,
        Email,
        Subject,
        Message,
        CreatedAtUtc,
        EmailNotificationSent
    )
    VALUES
    (
        @Name,
        @Email,
        @Subject,
        @Message,
        @CreatedAtUtc,
        0
    );

    SET @NewId = SCOPE_IDENTITY();
END
GO

CREATE OR ALTER PROCEDURE dbo.usp_ContactMessages_MarkEmailSent
    @Id INT
AS
BEGIN
    SET NOCOUNT ON;

    UPDATE dbo.ContactMessages
    SET EmailNotificationSent = 1
    WHERE Id = @Id;
END
GO
