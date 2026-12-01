# VISHWA.DEV

A modern, responsive personal portfolio website built with Angular.

**Live site:** [https://vishwaamagar.github.io/vishwa-portfolio/](https://vishwaamagar.github.io/vishwa-portfolio/)

**GitHub:** [https://github.com/vishwaamagar/vishwa-portfolio](https://github.com/vishwaamagar/vishwa-portfolio)

## Overview

VISHWA.DEV is a frontend-only developer portfolio showcasing my professional experience, projects, technical background, education, and contact information.

The portfolio is designed with a premium dark modern interface and responsive layouts for desktop, tablet, and mobile devices.

## Features

- Responsive portfolio design
- Modern dark/light theme
- Smooth section navigation
- Responsive mobile navigation
- Animated initial introduction
- About section
- Professional experience
- Project showcase
- Technology stack
- Education timeline
- Get In Touch section
- Downloadable CV
- EmailJS-powered contact form
- Responsive 3D Tech Stack panels

## Tech Stack

### Frontend

- HTML
- CSS
- JavaScript
- TypeScript
- Angular
- Bootstrap
- jQuery
- AJAX

### Backend Technologies

- C#
- ASP.NET
- ASP.NET MVC
- ASP.NET Core
- ASP.NET Web API
- RESTful API
- Web Services
- WinForms
- WPF
- MVVM
- XAML

### Database

- SQL Server
- Stored Procedures
- ADO.NET
- Entity Framework
- LINQ

> **Important:** This repository is a frontend-only portfolio application.
>
> The listed backend/database technologies describe my professional technology experience. They are **not** deployed as backend services for this portfolio.

## Portfolio Sections

- Home
- About
- Experience
- Projects
- Tech Stack
- Education
- Get In Touch

## Contact

**Vishwaraj Magar**

Pune, Maharashtra

**Email:** vishwarajmagar09@gmail.com

**LinkedIn:** [https://www.linkedin.com/in/vishwaraj-magar-a16b543a1](https://www.linkedin.com/in/vishwaraj-magar-a16b543a1)

## CV

The portfolio includes my latest CV:

`Vishwaraj_Magar_CV.pdf`

## Contact Form

The contact form uses EmailJS directly from the Angular frontend.

No custom backend API or SQL database is required for sending contact messages.

Configure EmailJS placeholders in:

- `src/environments/environment.ts`
- `src/environments/environment.production.ts`

## Development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm start
```

Open:

```text
http://localhost:4200/
```

## Production Build

```bash
npm run build
```

Build output is generated in:

```text
dist/vishwa-portfolio
```

## Project Structure

```text
src/
  app/
    data/                 # Local static portfolio content
    pages/                # Portfolio sections
    services/             # EmailJS + analytics services
    shared/               # Shared UI components
  environments/           # Frontend configuration placeholders
  styles.scss             # Global theme styles
public/
  Vishwa_img.jpeg
  Vishwaraj_Magar_CV.pdf
  project images
  favicon.ico
```

## Architecture

```text
Angular
  ├── Local TypeScript / static data
  ├── Public assets
  ├── EmailJS (contact form)
  └── Optional GA4 measurement ID (frontend analytics)
```

No ASP.NET Core, Web API, or SQL Server runtime is required to run this portfolio.

## License

This project is for personal portfolio use.
