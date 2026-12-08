# Enable resort bookings

1. Execute the SQL files in `supabase/migrations` once, in numeric order, in the resort's Supabase SQL editor. Staff can review requests and set their status in the bookings table. Requests require manual availability confirmation.
2. Configure the Next.js server with `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `BOOKING_FROM` (authorized sender), and `BOOKING_TO` (resort reservations mailbox). Keep credentials in the host's secret settings or an ignored local .env.local.
3. Choose one mail transport. With `BOOKING_MAIL_PROVIDER=smtp`, supply `SMTP_HOST`, `SMTP_PORT` (465 for implicit TLS or 587 for STARTTLS), `SMTP_USER`, and `SMTP_PASSWORD`. With `BOOKING_MAIL_PROVIDER=gmail`, enable the Gmail API, authorize the sending mailbox with the gmail.send scope, and supply `GMAIL_CLIENT_ID`, `GMAIL_CLIENT_SECRET`, and an offline `GMAIL_REFRESH_TOKEN`.
4. Deploy using a Node.js host with outbound access to the selected mail provider. Configure a random server-side `CRON_SECRET`. In the GitHub repository, set an Actions secret with the same name and a variable `BOOKING_SITE_URL` with the deployed HTTPS origin. Enable Actions and place the workflow on the default branch. Alternatively schedule an authenticated GET to /api/booking-maintenance every four hours using the same bearer secret.
5. Submit a test request, compare its reference with the database row, and check the resort inbox. Run the workflow manually to verify the scheduler and credentials.

Requests are recorded before email delivery. The scheduled worker checks for pending mail even during quiet periods. Delivery retries use the original reference. A provider timeout after acceptance can result in a repeat notification for that reference.

Next.js response compression is enabled. PostgreSQL can compress larger booking messages with its native TOAST storage, keeping fields readable in the dashboard. Public resort photographs are WebP.

## Owner dashboard

Create the owner account in Supabase Authentication. Set BOOKING_OWNER_USER_ID to that single user's UUID and SUPABASE_ANON_KEY to the project's public anon key on the Next.js server. Open /owner over HTTPS and sign in with the account email and password. The dashboard checks the account identity before reading bookings or saving a decision. Sign in again after the Supabase access token expires.

New requests appear after a refresh. The active tab checks every 30 seconds while booking details are closed. Contact the guest by phone or text after recording a decision.

## Production routing

Use Node.js 22 or newer. Set NEXT_PUBLIC_SITE_URL to the public HTTPS origin before building to enable canonical URLs and the public sitemap. The public booking page is /book, guest receipts are under /dashboard, and the owner signs in at /owner/login. Existing installations must apply migration 002 before deploying this version. It makes retries idempotent and limits each contact number to five new requests per ten minutes.
