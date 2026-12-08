# J&J Septic Services — Wake County, NC

Multi-page, mobile-responsive React website for **J&J Septic Services** (Raleigh, NC & Wake County), featuring 24/7 emergency dispatch CTAs, Real Estate Transfer Inspection booking, transparent tank pumping pricing, an automated 3-year maintenance reminder signup, custom geometric SVG branding, and a central customer lead database layer.

## Pages & Features

- **`/` (Home)**: 24/7 Emergency Hero (`(919) 607-0150`), Core Services cards, Real Estate Transfer Inspection Booking Form, Tank Pumping Pricing Guide (`1,000` & `1,500` Gallon tiers) + System Anatomy SVG diagram, Automated 3-Year Reminder Program signup, and Google Customer Reviews widget.
- **`/services` (Pricing & Services)**: Full pricing guide, interactive bedroom-count tank size estimator, service breakdowns, and Wake County service towns.
- **`/inspections` (Real Estate)**: Realtor/Buyer/Seller workflow, closing-date inspection booking form with lid access notes (`Yes` / `No` / `Unknown`).
- **`/maintenance` (3-Yr Reminders)**: Educational drain-field guide and SMS/Email 3-year automated reminder enrollment.
- **`/reviews` (Reviews)**: Wake County Google Customer Reviews widget featuring verified homeowner & realtor testimonials.
- **`/contact` (Contact)**: 24/7 emergency dispatch card, non-urgent service scheduler, and Central Lead Database Log modal preview.

## Local Development

```bash
npm install
npm run dev
```

> **Windows Note:** If your local folder path contains `&` (such as `J&J Septic Services`), `npm run build` via `cmd.exe` shims may fail to parse `&`. Run `node "./node_modules/vite/bin/vite.js" build` locally on Windows, or place the repo in a path without `&`. On Linux/Vercel CI, `npm run build` runs cleanly.

## GitHub Push & Vercel Deployment

1. **Push to GitHub** (a local `main` branch commit is already prepared):
   ```bash
   git remote add origin https://github.com/<your-username>/jj-septic-services.git
   git push -u origin main
   ```
2. **Deploy on Vercel**:
   - Import the GitHub repository in [Vercel](https://vercel.com/new) (Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`).
   - SPA routing is already configured via `vercel.json` (`"rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]`) so all React Router routes (`/services`, `/inspections`, `/maintenance`, `/reviews`, `/contact`) resolve directly without 404 errors.
