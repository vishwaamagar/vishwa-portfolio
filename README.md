# VISHWA.DEV Portfolio

Local personal portfolio for **Vishwaraj Magar** — Full Stack .NET Developer.

Stack:

- Angular 18 frontend (`frontend/vishwa-portfolio`)
- ASP.NET Core Web API backend (`backend/VishwaPortfolio.Api`)
- SQL Server scripts (`database/sql-scripts`) — **generate only, not executed by this project setup**

---

## Project structure

```text
Portfolio/
├── README.md
├── backend/
│   ├── VishwaPortfolio.sln
│   └── VishwaPortfolio.Api/
├── frontend/
│   └── vishwa-portfolio/
└── database/
    └── sql-scripts/
        ├── 00_RunAll.sql
        ├── 01_CreateDatabase.sql
        ├── 02_CreateTables.sql
        ├── 03_StoredProcedures.sql
        └── 04_SeedData.sql
```

---

## Prerequisites

- Node.js 20+
- .NET 10 SDK
- Angular CLI 18 (optional; `npx` works)
- SQL Server (only when you decide to run the scripts manually)

---

## 1) Run the backend (ASP.NET Core)

```powershell
cd D:\Portfolio\backend\VishwaPortfolio.Api
dotnet restore
dotnet run --launch-profile http
```

- API base URL: `http://localhost:5143`
- Swagger UI: `http://localhost:5143/swagger`

### API endpoints

| Method | Route | Purpose |
|--------|-------|---------|
| GET | `/api/projects` | Projects |
| GET | `/api/projects/{id}` | Project by id |
| GET | `/api/skills` | Flat skills list |
| GET | `/api/skills/grouped` | Skills by category |
| GET | `/api/careerhighlights` | Career highlights |
| POST | `/api/contact` | Contact message |

### Local configuration

Edit `backend/VishwaPortfolio.Api/appsettings.Development.json`:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost;Database=VishwaPortfolioDb;Trusted_Connection=True;TrustServerCertificate=True;"
  },
  "SmtpSettings": {
    "Enabled": true,
    "Host": "smtp.yourprovider.com",
    "Port": 587,
    "EnableSsl": true,
    "Username": "your-smtp-username",
    "Password": "your-smtp-password",
    "FromEmail": "noreply@example.com",
    "FromName": "VISHWA.DEV Portfolio",
    "ToEmail": "you@example.com"
  }
}
```

Notes:

- Do **not** commit real passwords or secrets.
- Prefer .NET user secrets for credentials when ready:
  - `dotnet user-secrets init`
  - `dotnet user-secrets set "SmtpSettings:Password" "YOUR_PASSWORD"`
- If `DefaultConnection` is empty, Projects / Skills / Highlights fall back to resume-aligned seed data so the UI still works locally.
- Contact persistence requires SQL scripts + a valid connection string.
- Email notification requires `SmtpSettings.Enabled = true` and complete SMTP values.

---

## 2) Run the frontend (Angular)

```powershell
cd D:\Portfolio\frontend\vishwa-portfolio
npm install
npm start
```

- App URL: `http://localhost:4200`
- API URL is configured in `src/environments/environment.ts`

```ts
apiBaseUrl: 'http://localhost:5143/api'
```

---

## 3) SQL Server scripts (manual only)

**Do not auto-execute these from the app.**

When you are ready, run in SSMS / Azure Data Studio in this order:

1. `database/sql-scripts/01_CreateDatabase.sql`
2. `database/sql-scripts/02_CreateTables.sql`
3. `database/sql-scripts/03_StoredProcedures.sql`
4. `database/sql-scripts/04_SeedData.sql`

Or use `00_RunAll.sql` with SQLCMD mode (`:r` includes).

Then set `ConnectionStrings:DefaultConnection` in the API configuration.

---

## Website sections

1. Home (Build Flow)
2. About
3. Experience
4. Projects
5. Education
6. Get In Touch

CV download: `frontend/vishwa-portfolio/public/Vishwaraj_Magar_CV.pdf`

---

## Contact flow

`Angular form → ASP.NET Core Contact API → SQL Server (usp_ContactMessages_Insert) → SMTP email notification (optional)`

The UI does not show a Subject field. The frontend sends a default subject (`Portfolio Inquiry`) to satisfy the existing API contract.

---

## Live site

Frontend is published on GitHub Pages:

[https://vishwaamagar.github.io/vishwa-portfolio/](https://vishwaamagar.github.io/vishwa-portfolio/)

Source: [https://github.com/vishwaamagar/vishwa-portfolio](https://github.com/vishwaamagar/vishwa-portfolio)

---

## Out of scope for this local build

- Executing production SQL from the agent
- Invented awards, statistics, or experience
