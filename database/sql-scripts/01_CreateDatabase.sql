/*
    VISHWA.DEV Portfolio - Create Database
    DO NOT auto-execute from the application.
    Run manually in SSMS / Azure Data Studio when ready.
*/

IF DB_ID(N'VishwaPortfolioDb') IS NULL
BEGIN
    CREATE DATABASE VishwaPortfolioDb;
END
GO

USE VishwaPortfolioDb;
GO
