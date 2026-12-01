# SQL Scripts (Manual Execution Only)

These scripts create the VISHWA.DEV portfolio database objects.

## Important

- **Do not auto-execute** these scripts from the application or tooling.
- Run them yourself in SSMS / Azure Data Studio when ready.

## Order

1. `01_CreateDatabase.sql`
2. `02_CreateTables.sql`
3. `03_StoredProcedures.sql`
4. `04_SeedData.sql`

Optional SQLCMD master file: `00_RunAll.sql` (requires SQLCMD mode for `:r`).

## Objects created

- Tables: `Projects`, `Skills`, `CareerHighlights`, `ContactMessages`
- Stored procedures:
  - `usp_Projects_GetAll`
  - `usp_Projects_GetById`
  - `usp_Skills_GetAll`
  - `usp_CareerHighlights_GetAll`
  - `usp_ContactMessages_Insert`
  - `usp_ContactMessages_MarkEmailSent`
