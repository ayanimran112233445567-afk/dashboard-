# Citywide Travels — Social Media Operations & Posting Dashboard

A strictly light-mode, corporate-grade Social Media Operations & Posting Dashboard built for **Citywide Travels** (Manchester Airport & UK Transfers).

## Tech Stack
- **Next.js (App Router)** + **TypeScript**
- **Tailwind CSS v4** (Strictly Light Mode corporate palette)
- **Lucide React** icons & **Recharts** analytics
- **Firebase** (Cloud Firestore real-time `onSnapshot` listeners + Firebase Authentication) with automatic local persistence fallback

## Dashboard Sections
1. **Executive Overview (`/`)** — KPI cards (Today's Target: 4 Platforms + 3 FB Groups, Total Posted This Month, Pending Posts, Fleet Coverage), Daily Progress Bar, 7-day Velocity Chart, Platform Breakdown, and quick AI log bar.
2. **Daily Posting Hub (`/hub`)** — Live checklist and inline logging cards for X (`@CWTravels93`), TikTok, Meta (Facebook & Instagram Page), and a dedicated tracker for 3+ daily Facebook Community Groups.
3. **AI Quick-Log & Auto-Save (`/ai-log`)** — Plain-English command parser that extracts platform(s), fleet vehicle, route/location, URL, and status and auto-saves directly to Firestore in real time.
4. **Fleet & Content Library (`/fleet`)** — Pre-configured filterable Citywide Travels fleet (Saloon: Toyota Corolla, VW Passat, Skoda Octavia; Estate: VW Passat Estate, Skoda Superb Estate; Van: Ford Tourneo Custom, Mercedes Vito) with ready-to-copy captions & hashtags.
5. **Post History & Data Table (`/history`)** — Sortable/filterable table with search, date range, platform/vehicle/status filters, inline status toggles (`Draft`, `Scheduled`, `Posted`), inline Edit/Delete, clickable live URLs, and CSV export.
6. **Boss Reporting Center (`/reports`)** — One-click **"Generate Daily Report"**, **"Copy for WhatsApp"**, and **"Copy for Email"** formatted for Manager **Muhammad Mudassar Tabussam**.
7. **FB Groups Manager (`/groups`)** — Save, toggle active status, edit, and manage reusable Facebook community groups.
8. **Settings (`/settings`)** — Live Firebase connection indicator, Firebase Auth sign-in, `Admin` vs `Read-Only Viewer` role switch, and CSV/Excel & JSON exports.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. (Optional) Connect Firebase Cloud Firestore by copying `.env.local.example` to `.env.local` and filling in your Firebase Web SDK keys. Without `.env.local`, the dashboard runs immediately using local cloud-ready mock data.

3. Start the development server:
   ```bash
   npm run dev
   ```
