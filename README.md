# TanSheet

Turn Google Sheets into Professional Web Apps.

## Features
- Auto table view with virtual scrolling (100k+ rows)
- Embeddable widgets (iframe + JS snippet)
- JSON & CSV API endpoints
- Google Sheets sync via Service Account
- Product tables with M-Pesa payments
- SEO-friendly public pages
- Admin dashboard

## Tech Stack
- Next.js 15 App Router
- React 19 + TypeScript
- Tailwind CSS v4
- Supabase (Postgres + Auth)
- TanStack Table + Virtual
- Vercel deployment

## Getting Started
1. Clone the repo
2. `npm install`
3. Copy `.env.example` to `.env` and fill in credentials
4. `npm run dev`

## Environment Variables
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `GOOGLE_SERVICE_ACCOUNT_EMAIL`
- `GOOGLE_PRIVATE_KEY`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `LIPIA_API_KEY`