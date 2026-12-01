# VISHWA.DEV — Visitor Analytics & Monthly Report Setup

The portfolio is frontend-only. Analytics are collected by **Google Analytics 4 (GA4)** in the browser. Monthly email delivery is configured in GA4 / Looker Studio — never inside Angular timers.

## 1. Enable frontend tracking

1. Create a GA4 property for your portfolio domain.
2. Copy the Measurement ID (`G-XXXXXXXX`).
3. In `src/environments/environment.ts` and `environment.production.ts`:
   - set `analytics.measurementId` to your Measurement ID
   - set `analytics.enabled` to `true` (production is already `true`)
4. Deploy the Angular app. No ASP.NET Core or SQL Server is required.

GA4 automatically records visitors, sessions, page views, geography, devices, browsers, OS, referrers, traffic sources, landing pages, and session duration. Section and project events are sent from `VisitorAnalyticsService`:

- `section_view` with `section` (HOME, ABOUT, EXPERIENCE, PROJECTS, TECH STACK, EDUCATION, GET IN TOUCH)
- `project_view` with `project` (AskApollo Healthcare Platform, GST BuyNext, GST TICKVIBE)
- `session_start` / `session_end` (landing and exit section, duration)

IP addresses are processed by Google for geo only; do not store raw IPs in Angular or localStorage.

## 2. Monthly email report (managed schedule)

Destination: `vishwarajmagar09@gmail.com`  
Preferred send day: **30th of each month** for the previous complete month.

### Option A — GA4 scheduled email

1. Open a GA4 report (or Exploration) covering the metrics you need.
2. Set the date range to the previous month / last complete month.
3. Use **Share this report → Schedule Email**.
4. Add `vishwarajmagar09@gmail.com`.
5. Choose the first send date on the **30th**, frequency **Monthly**.

Suggested subject:

`VISHWA.DEV - Monthly Visitor Report - {Month} {Year}`

### Option B — Looker Studio (richer PDF)

1. Connect Looker Studio to the same GA4 property.
2. Build a dashboard with:
   - Visitor summary (users, sessions, views)
   - New vs returning
   - Top countries / cities
   - Devices, browsers, OS
   - Referrers / traffic sources
   - Section events (`section_view`)
   - Project events (`project_view`)
   - Engagement (avg session duration, landing/exit where available)
3. **Share → Schedule delivery → Monthly**, start on the 30th.
4. Send to `vishwarajmagar09@gmail.com`.

Do not put GA service-account keys, Looker credentials, or SMTP secrets in Angular source.

## 3. EmailJS contact form

1. Create an EmailJS service + template.
2. Template variables: `first_name`, `last_name`, `from_name`, `reply_to`, `email`, `subject`, `message`.
3. Replace placeholders in environment files:
   - `emailjs.serviceId`
   - `emailjs.templateId`
   - `emailjs.publicKey`
