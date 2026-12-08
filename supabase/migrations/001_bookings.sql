begin;
create table public.bookings (
  id uuid primary key,
  created_at timestamptz not null default now(),
  name text not null, phone text not null,
  check_in date not null, check_out date not null check (check_out > check_in),
  guests integer not null check (guests > 0), accommodation text not null,
  message text compression pglz not null default '',
  status text not null default 'requested' check (status in ('requested','confirmed','declined','cancelled')),
  notified_at timestamptz, retry_after timestamptz not null default now()
);
alter table public.bookings enable row level security;
revoke all on public.bookings from public, anon, authenticated;
grant select, insert, update on public.bookings to service_role;
create index bookings_mail_queue on public.bookings(retry_after) where notified_at is null;
create function public.claim_booking_mail(target uuid default null)
returns setof public.bookings language sql as $$
  update public.bookings set retry_after = now() + interval '15 minutes'
  where id in (select id from public.bookings where notified_at is null
    and retry_after <= now() and (target is null or id = target)
    order by retry_after limit 1 for update skip locked)
  returning *;
$$;
revoke all on function public.claim_booking_mail(uuid) from public, anon, authenticated;
grant execute on function public.claim_booking_mail(uuid) to service_role;
commit;
