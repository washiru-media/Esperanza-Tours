# ESPERANZA TOURISM

Luxury travel and booking platform starter built with Next.js, TypeScript, Tailwind CSS and Supabase.

## Requirements
- Node.js 20.9+
- npm
- Supabase project

## Run locally
1. Extract this ZIP.
2. Open the extracted folder in a terminal.
3. Run `npm install`.
4. Copy `.env.example` to `.env.local`.
5. Add your Supabase project URL and publishable/anon key.
6. Run `npm run dev`.
7. Open http://localhost:3000.

## Deploy
Push the project to GitHub, import the repository into Vercel, and add the same environment variables in Vercel Project Settings → Environment Variables.

## Security notes
- The browser key must be a Supabase publishable/anon key only.
- Never put a Supabase service-role key, M-Pesa passkey, consumer secret, PayPal secret or card-gateway secret in frontend code or `NEXT_PUBLIC_*` variables.
- Enable and test Row Level Security before storing real customer, booking or payment data.
- Payment confirmation must be based on verified server-side provider callbacks/webhooks, not a browser redirect.
- This starter includes a booking enquiry interface and database foundation. Live payment processing, transactional inventory locking, email/WhatsApp delivery and production admin workflows still require provider credentials and server-side integration/testing.

## Main routes
- `/` Home
- `/destinations`
- `/tour-packages`
- `/accommodation`
- `/transport`
- `/airport-transfers`
- `/safari`
- `/corporate-travel`
- `/international-holidays`
- `/custom-travel`
- `/about`
- `/contact`
- `/booking`
- `/admin` (protected placeholder; configure authentication before production)

## Database
Review and run `supabase/migrations/0001_initial_schema.sql` in the Supabase SQL Editor. The migration creates the core catalogue, profile, booking and payment tables with starter RLS policies. Review policies for your final authentication and business rules before launch.
