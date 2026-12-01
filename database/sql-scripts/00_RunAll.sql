/*
    VISHWA.DEV Portfolio - Master script
    ------------------------------------------------
    IMPORTANT:
    - Run these scripts MANUALLY in SSMS / Azure Data Studio.
    - Do NOT execute automatically from the application.
    - Recommended order is already reflected below.
*/

:r .\01_CreateDatabase.sql
:r .\02_CreateTables.sql
:r .\03_StoredProcedures.sql
:r .\04_SeedData.sql
