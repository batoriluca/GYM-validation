-- Multiple roles per signup + one signup per email.
--
-- Run in the Supabase SQL editor BEFORE deploying the form change: the new
-- form sends a `roles` column, and inserts fail until it exists.
-- Run it one step at a time (select the step's text, then Run) and read
-- each result before moving on.
--
-- Assumes the table has an `id` primary key and a `created_at` timestamp
-- (Supabase's defaults). Check with step 0 first.
--
-- Emails are compared trimmed and case-insensitively, so "Ana@Gmail.com "
-- and "ana@gmail.com" count as the same person.

-- 0. Check the columns. Needed: id, created_at, email, role, city,
--    consent_launch_email, consent_at, boost_days.
select column_name, data_type, is_nullable
from information_schema.columns
where table_schema = 'public' and table_name = 'preregistrations'
order by ordinal_position;


-- 1. The new column. Every existing row gets its current role as a
--    one-item list. `role` stays and the form keeps filling it with the
--    first role picked, so existing exports and queries keep working.
alter table public.preregistrations
  add column if not exists roles text[];

update public.preregistrations
set roles = array[role]
where roles is null and role is not null;


-- 1b. Backup copy of the whole table, so step 3 can be undone.
--     Delete it a few days later, once everything looks right:
--     drop table public.preregistrations_backup_20261215;
--     RLS on with no policies: unreadable through the API (the anon key is
--     public), still usable from the SQL editor.
create table public.preregistrations_backup_20261215 as
  select * from public.preregistrations;
alter table public.preregistrations_backup_20261215 enable row level security;


-- 2. See who signed up more than once, and with which roles.
select lower(btrim(email)) as email,
       count(*) as signups,
       array_agg(role order by created_at) as roles,
       min(created_at) as first_signup
from public.preregistrations
group by lower(btrim(email))
having count(*) > 1
order by signups desc;


-- 3. Merge each group of duplicates into its EARLIEST row:
--    - roles: every role from every signup, no repeats, in signup order
--    - city: the first one given
--    - consent: kept if any of the signups gave it, with its earliest time
--    - boost_days: the highest (the earliest signup has the best offer)
--    - source, created_at: the earliest row's, unchanged
--    Updates don't fire the insert-only triggers, so nothing is overwritten.
--    Quiz answers live in quiz_responses, linked by email, and are untouched.
--    Run the whole step (the update AND the delete) in one go.

with ranked as (
  select p.*,
         lower(btrim(p.email)) as email_key,
         row_number() over (partition by lower(btrim(p.email)) order by p.created_at, p.id) as rn
  from public.preregistrations p
),
dupes as (
  select email_key from ranked group by email_key having count(*) > 1
),
merged as (
  select r.email_key,
         (select array_agg(x.role_value order by x.first_seen)
            from (select u.role_value, min(r2.created_at) as first_seen
                    from ranked r2
                    cross join lateral unnest(coalesce(r2.roles, array[r2.role])) as u(role_value)
                   where r2.email_key = r.email_key
                   group by u.role_value) x) as roles,
         (array_agg(r.city order by r.created_at) filter (where r.city is not null))[1] as city,
         bool_or(r.consent_launch_email) as consent_launch_email,
         min(r.consent_at) filter (where r.consent_launch_email) as consent_at,
         max(r.boost_days) as boost_days
  from ranked r
  join dupes d using (email_key)
  group by r.email_key
)
update public.preregistrations p
set roles = m.roles,
    role = m.roles[1],
    city = m.city,
    consent_launch_email = m.consent_launch_email,
    consent_at = coalesce(m.consent_at, p.consent_at),
    boost_days = m.boost_days
from ranked r
join merged m using (email_key)
where p.id = r.id and r.rn = 1;

delete from public.preregistrations p
using public.preregistrations keep
where lower(btrim(p.email)) = lower(btrim(keep.email))
  and (keep.created_at, keep.id) < (p.created_at, p.id);

-- Re-run step 2: it should now return no rows.
--
-- Undo, only if something looks wrong (puts the table back as it was at 1b):
-- (the insert triggers are switched off meanwhile, so they don't reset
--  boost_days to 7 or reject the old rows that have no consent)
-- alter table public.preregistrations disable trigger user;
-- delete from public.preregistrations;
-- insert into public.preregistrations overriding system value select * from public.preregistrations_backup_20261215;
-- alter table public.preregistrations enable trigger user;


-- 4. From now on: at least one role, and one row per email. A duplicate
--    insert fails with error 23505, which the form shows as "already on
--    the list".
alter table public.preregistrations
  drop constraint if exists preregistrations_roles_not_empty;
alter table public.preregistrations
  add constraint preregistrations_roles_not_empty
  check (roles is not null and cardinality(roles) >= 1) not valid;

create unique index if not exists preregistrations_email_unique
  on public.preregistrations (lower(btrim(email)));


-- Check: how many people picked each role (a person with 2 roles counts in both).
-- select r, count(*) from public.preregistrations, unnest(roles) r group by r order by 2 desc;
