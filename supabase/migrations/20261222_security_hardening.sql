-- Security hardening, 22 Dec 2026 (applied to project pawvsmmuajgtrfjtbwes)
-- 1. site_settings no longer publicly readable; public site uses get_public_settings() (contact only when live).
-- 2. anon role: no direct writes anywhere; reads only packages, addons, gallery, offers, reviews (safe columns).
-- 3. offers follow Indian dates; offer links limited to #anchor, /path or https://.
-- 4. submit_enquiry: per-network + per-phone + overall limits, links in names rejected, log pruned after 2 days.
-- 5. rotate_portal_token() lets the admin replace a leaked customer/office link.

drop policy if exists settings_public_read on public.site_settings;
create policy settings_admin_read on public.site_settings for select to authenticated using (is_admin());
revoke insert, update, delete, truncate, references, trigger on all tables in schema public from anon;
revoke select on public.admin_users, public.site_settings, public.customers, public.enquiries, public.bookings,
  public.blocked_dates, public.quotations, public.payments, public.corporate_accounts, public.corporate_orders,
  public.corporate_invoices, public.submission_log from anon;
revoke truncate, references, trigger on all tables in schema public from authenticated;
alter default privileges in schema public revoke insert, update, delete, truncate on tables from anon;
revoke select on public.reviews from anon;
grant select (id, name, event_type, text, rating, language, approved, is_sample, created_at) on public.reviews to anon;
drop policy if exists offers_public_read on public.offers;
create policy offers_public_read on public.offers for select to anon, authenticated
  using ((active and (starts_on is null or starts_on <= ist_today()) and (ends_on is null or ends_on >= ist_today())) or is_admin());
alter table public.offers add constraint offers_link_safe
  check (link is null or link ~ '^(#[A-Za-z0-9_-]*|/[^/][^\s]*|https://[^\s]+)$' and char_length(link) <= 300);
create index if not exists submission_log_kind_time on public.submission_log(kind, created_at);

CREATE OR REPLACE FUNCTION public.submit_enquiry(p jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  s site_settings;
  v_name text := btrim(coalesce(p->>'name',''));
  v_phone text := normalize_phone(p->>'phone');
  v_occasion text := nullif(p->>'occasion','');
  v_diet text := coalesce(nullif(p->>'diet',''),'none');
  v_guests int; v_date date;
  v_pkg text := nullif(p->>'package','');
  v_addons text[] := '{}';
  v_include boolean := coalesce((p->>'includeEstimate')::boolean, false);
  v_per int; v_total bigint; v_cust uuid; v_id uuid;
  v_ip text := 'ip:' || client_fingerprint();
begin
  if coalesce(p->>'website','') <> '' then return jsonb_build_object('ok', true); end if;  -- honeypot
  select * into s from site_settings where id = 1;

  if char_length(v_name) not between 2 and 80 then raise exception 'invalid_name'; end if;
  if v_name ~ '(https?://|www\.|<[a-z/])' then raise exception 'invalid_name'; end if;
  if v_phone is null then raise exception 'invalid_phone'; end if;
  if v_occasion is null or v_occasion not in ('wedding','pooja','family','corporate','bulk','other') then raise exception 'invalid_occasion'; end if;
  if v_diet not in ('none','jain','noOnionGarlic') then raise exception 'invalid_diet'; end if;
  begin v_guests := (p->>'guests')::int; exception when others then raise exception 'invalid_guests'; end;
  if v_guests is null or v_guests not between s.min_guests and s.enquiry_max_guests then raise exception 'invalid_guests'; end if;
  begin v_date := (p->>'date')::date; exception when others then raise exception 'invalid_date'; end;
  if v_date is null or v_date < ist_today() or v_date > ist_today() + 730 then raise exception 'invalid_date'; end if;
  if char_length(coalesce(p->>'notes','')) > 1000 then raise exception 'notes_too_long'; end if;

  -- rate limits: 5/phone/hour, 8/network/hour, 150 overall/hour
  if (select count(*) from submission_log where kind='enquiry' and fingerprint=v_phone and created_at > now() - interval '1 hour') >= 5
     or (select count(*) from submission_log where kind='enquiry' and fingerprint=v_ip and created_at > now() - interval '1 hour') >= 8
     or (select count(*) from submission_log where kind='enquiry' and fingerprint not like 'ip:%' and created_at > now() - interval '1 hour') >= 150 then
    raise exception 'rate_limited';
  end if;
  insert into submission_log(kind, fingerprint) values ('enquiry', v_phone), ('enquiry', v_ip);
  delete from submission_log where created_at < now() - interval '2 days';

  if jsonb_typeof(p->'addons') = 'array' then
    select coalesce(array_agg(a.key), '{}') into v_addons
    from addons a where a.active and a.key in (select jsonb_array_elements_text(p->'addons'));
  end if;
  if v_pkg is not null and not exists (select 1 from packages where key = v_pkg and active) then v_pkg := null; end if;
  if v_include and v_pkg is not null then
    select e.per_plate, e.total into v_per, v_total from compute_estimate(v_pkg, v_addons, v_guests) e;
  end if;

  select id into v_cust from customers where phone = v_phone order by created_at limit 1;
  if v_cust is null then
    insert into customers(name, phone) values (v_name, v_phone) returning id into v_cust;
  end if;

  insert into enquiries(name, phone, occasion, event_date, guests, diet, package_key, addons,
                        per_plate, total, menu_interest, notes, language, source, page_url, customer_id)
  values (v_name, v_phone, v_occasion, v_date, v_guests, v_diet, v_pkg, v_addons,
          v_per, v_total, left(nullif(p->>'menuInterest',''),40), left(nullif(p->>'notes',''),1000),
          left(coalesce(p->>'language','en'),5), left(nullif(p->>'source',''),120), left(nullif(p->>'pageUrl',''),300), v_cust)
  returning id into v_id;

  return jsonb_build_object('ok', true);
end $function$
;

CREATE OR REPLACE FUNCTION public.get_public_settings()
 RETURNS jsonb
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select jsonb_build_object(
    'demo_enabled', s.demo_enabled,
    'business_name', s.business_name,
    'min_guests', s.min_guests, 'estimate_max_guests', s.estimate_max_guests, 'enquiry_max_guests', s.enquiry_max_guests,
    'reviews_verified', s.reviews_verified, 'faq_verified', s.faq_verified,
    'prices_include_gst', s.prices_include_gst, 'cancellation_policy', s.cancellation_policy, 'about', s.about
  ) || case when s.demo_enabled then '{}'::jsonb else jsonb_build_object(
    'phone_display', s.phone_display, 'phone_raw', s.phone_raw, 'whatsapp_number', s.whatsapp_number,
    'email', s.email, 'street_address', s.street_address, 'city', s.city, 'region', s.region,
    'postal_code', s.postal_code, 'country', s.country, 'maps_link', s.maps_link, 'maps_embed_url', s.maps_embed_url,
    'fssai', s.fssai, 'instagram_url', s.instagram_url, 'facebook_url', s.facebook_url, 'hours', s.hours
  ) end
  from site_settings s where s.id = 1
$function$
;

CREATE OR REPLACE FUNCTION public.client_fingerprint()
 RETURNS text
 LANGUAGE sql
 STABLE
 SET search_path TO 'public'
AS $function$
  select coalesce(
    nullif(h->>'cf-connecting-ip',''),
    nullif(h->>'x-real-ip',''),
    nullif(btrim(split_part(h->>'x-forwarded-for', ',', 1)),''),
    'unknown')
  from (select coalesce(nullif(current_setting('request.headers', true),''),'{}')::json as h) x
$function$
;

CREATE OR REPLACE FUNCTION public.rotate_portal_token(p_kind text, p_id uuid)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare v uuid := gen_random_uuid();
begin
  if not is_admin() then raise exception 'forbidden'; end if;
  if p_kind = 'customer' then update customers set portal_token = v where id = p_id;
  elsif p_kind = 'corporate' then update corporate_accounts set portal_token = v where id = p_id;
  else raise exception 'invalid_kind'; end if;
  return v;
end $function$
;

grant execute on function public.get_public_settings() to anon, authenticated;
revoke execute on function public.client_fingerprint() from public, anon, authenticated;
revoke execute on function public.rotate_portal_token(text, uuid) from public, anon;
grant execute on function public.rotate_portal_token(text, uuid) to authenticated;
