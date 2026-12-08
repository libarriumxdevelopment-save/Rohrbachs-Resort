begin;

create index if not exists bookings_phone_created on public.bookings
  ((regexp_replace(phone, '[^0-9]', '', 'g')), created_at desc);

-- Serialize requests for the same contact number across application instances.
create or replace function public.submit_booking(
  reference uuid, guest_name text, contact text, arrival date, departure date,
  party_size integer, stay text, note text
) returns text language plpgsql security invoker set search_path = '' as $$
declare
  digits text := regexp_replace(contact, '[^0-9]', '', 'g');
  existing public.bookings%rowtype;
begin
  perform pg_advisory_xact_lock(hashtextextended(digits, 0));
  select * into existing from public.bookings where id = reference;
  if found then
    if (existing.name, existing.phone, existing.check_in, existing.check_out,
        existing.guests, existing.accommodation, existing.message)
      is not distinct from (guest_name, contact, arrival, departure, party_size, stay, note) then
      return 'received';
    end if;
    return 'conflict';
  end if;
  if (select count(*) from public.bookings
      where regexp_replace(phone, '[^0-9]', '', 'g') = digits
        and created_at >= now() - interval '10 minutes') >= 5 then
    return 'limited';
  end if;
  insert into public.bookings(id,name,phone,check_in,check_out,guests,accommodation,message)
    values(reference,guest_name,contact,arrival,departure,party_size,stay,note)
    on conflict (id) do nothing;
  if not found then return 'conflict'; end if;
  return 'received';
end;
$$;
revoke all on function public.submit_booking(uuid,text,text,date,date,integer,text,text) from public,anon,authenticated;
grant execute on function public.submit_booking(uuid,text,text,date,date,integer,text,text) to service_role;
commit;
