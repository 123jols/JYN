# Connect customer accounts

1. Create a Supabase project and run `supabase/schema.sql` in the SQL editor. Row level security limits each customer to their own rows.
2. Under Authentication > URL Configuration, add `https://your-domain/account` and `http://localhost:3100/account` as redirect addresses.
3. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`, then restart.

The device-only profile is replaced by email sign-up, sign-in and password reset. This path has not been run against a live project yet.
