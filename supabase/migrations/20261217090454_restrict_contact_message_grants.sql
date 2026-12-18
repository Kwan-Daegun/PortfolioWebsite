/*
# Restrict contact message browser permissions

1. New Tables
- None.

2. Modified Tables
- `contact_messages` — Removes unnecessary SELECT, UPDATE, and DELETE grants from the anonymous and authenticated browser roles.

3. Security Changes
- The browser client retains only INSERT access, matching the existing RLS policies.
- Public roles cannot access contact message records through table privileges.

4. Important Notes
- This is a least-privilege follow-up to the contact form table.
- The public form can still submit new messages; inbox access is not exposed to the portfolio site.
*/

REVOKE SELECT, UPDATE, DELETE ON public.contact_messages FROM anon, authenticated;
GRANT INSERT ON public.contact_messages TO anon, authenticated;