# Lumière Salon Website

A modern, user-friendly salon website built with **React**, **Tailwind CSS**, and **Google Sheets** for online booking.

## Features

- **Services** — Hair, nails, skincare, and spa categories with detailed offerings
- **Pricing** — Tabbed price list with durations
- **Booking form** — Name, contact, service, date, time, and notes
- **Google Sheets** — Bookings saved automatically to a spreadsheet

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Google Sheets setup

1. **Create a Google Sheet** (any name).

2. **Open Apps Script**  
   Extensions → Apps Script → delete default code → paste contents of `google-apps-script/Code.gs` → Save.

3. **Deploy as web app**  
   - Deploy → New deployment → type: **Web app**  
   - Execute as: **Me**  
   - Who has access: **Anyone**  
   - Deploy → copy the **Web app URL**

4. **Configure the site**  
   ```bash
   cp .env.example .env
   ```  
   Edit `.env` and set:
   ```
   VITE_GOOGLE_SCRIPT_URL=your_web_app_url_here
   ```

5. **Restart dev server** (`npm run dev`) and submit a test booking. A **Bookings** sheet tab will be created with columns: Name, Email, Phone, Service, Date, Time, Notes, Submitted At.

> **Note:** The form uses `no-cors` mode so the browser cannot read the script response, but rows are still appended when the URL is correct. Open your sheet to verify.

## Build for production

```bash
npm run build
npm run preview
```

Deploy the `dist` folder to Netlify, Vercel, GitHub Pages, or any static host. Set `VITE_GOOGLE_SCRIPT_URL` in your host’s environment variables.

## Customize

- **Branding & copy:** `src/components/Hero.jsx`, `Header.jsx`, `Footer.jsx`
- **Services & prices:** `src/data/services.js`
- **Colors & fonts:** `tailwind.config.js`

## Tech stack

- React 18 + Vite
- Tailwind CSS 3
- Vanilla JavaScript (form logic, Google Sheets API helper)
- Google Apps Script (serverless backend for Sheets)
