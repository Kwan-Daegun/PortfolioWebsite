/*
# Create contact messages table

1. New Tables
- `contact_messages`
- `id` (uuid, primary key) — Unique message identifier.
- `name` (text) — Visitor name.
- `email` (text) — Visitor reply address.
- `message` (text) — Visitor's message.
- `created_at` (timestamptz) — Time the message was submitted.

2. Modified Tables
- None.

3. Security Changes
- Row level security is enabled on `contact_messages`.
- Anonymous and authenticated visitors may submit messages.
- Messages cannot be read, edited, or deleted through the public browser client.
- Only INSERT is granted to the public client roles.

4. Important Notes
- This is a single-tenant portfolio contact inbox with no sign-in flow.
- The public form stores only the fields needed to reply to a visitor.
*/

CREATE TABLE IF NOT EXISTS public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON public.contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "Visitors can submit contact messages" ON public.contact_messages;
CREATE POLICY "Visitors can submit contact messages"
ON public.contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Public cannot read contact messages" ON public.contact_messages;
CREATE POLICY "Public cannot read contact messages"
ON public.contact_messages FOR SELECT
TO anon, authenticated
USING (false);

DROP POLICY IF EXISTS "Public cannot update contact messages" ON public.contact_messages;
CREATE POLICY "Public cannot update contact messages"
ON public.contact_messages FOR UPDATE
TO anon, authenticated
USING (false)
WITH CHECK (false);

DROP POLICY IF EXISTS "Public cannot delete contact messages" ON public.contact_messages;
CREATE POLICY "Public cannot delete contact messages"
ON public.contact_messages FOR DELETE
TO anon, authenticated
USING (false);