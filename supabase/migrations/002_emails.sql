-- Welcome series + weekly verse email. Run once in Supabase: SQL Editor > New query > paste > Run.
alter table public.subscribers add column if not exists welcome_step integer not null default 0;
alter table public.subscribers add column if not exists unsubscribed_at timestamptz;

-- Everyone who signed up before this change already got email 1; start them at step 1
-- only if they joined in the last 5 days, so nobody gets old welcome emails.
update public.subscribers set welcome_step = 1 where welcome_step = 0 and newsletter and created_at > now() - interval '5 days';
update public.subscribers set welcome_step = 3 where welcome_step = 0;

create table if not exists public.email_sends (
  key text primary key,
  recipients integer,
  sent_at timestamptz not null default now()
);
alter table public.email_sends enable row level security;
