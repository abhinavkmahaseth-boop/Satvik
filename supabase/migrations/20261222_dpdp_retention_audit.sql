-- DPDP: retention, archive, audit log and data requests (22 Dec 2026, applied to pawvsmmuajgtrfjtbwes)
-- Tables/columns: site_settings.enquiry_retention_days (365-1825), tax_retention_years (6-12);
--   enquiries.archived_at, last_activity_at; customers.nominee, erasure_requested_at, last_activity_at;
--   audit_log (admin read-only; no API writes). Audit triggers on enquiries, customers, bookings, quotations,
--   payments, reviews, corporate_accounts, corporate_invoices, site_settings, admin_users, packages, addons,
--   offers, gallery, blocked_dates. Admin can no longer hard-delete enquiries/customers (no DELETE policy).
--   submission_log kept 400 days. pg_cron job 'satvik-retention' runs public.run_retention() daily 03:00 IST.
-- Function definitions as deployed:

CREATE OR REPLACE FUNCTION public.audit_trigger()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare v_row text; v_fields text[];
begin
  if tg_op = 'DELETE' then v_row := (to_jsonb(old)->>'id');
  else v_row := coalesce(to_jsonb(new)->>'id', to_jsonb(new)->>'key', to_jsonb(new)->>'day'); end if;
  if tg_op = 'UPDATE' then
    select array_agg(k order by k) into v_fields
    from jsonb_each(to_jsonb(new)) n(k, v)
    where k not in ('last_activity_at','updated_at') and (to_jsonb(old)->k) is distinct from v;
    if v_fields is null then return new; end if;
  end if;
  perform audit_write(lower(tg_op), tg_table_name, v_row,
    case when tg_op = 'UPDATE' then jsonb_build_object('fields', v_fields)
         when tg_op = 'INSERT' and auth.uid() is null then jsonb_build_object('via', 'website') else null end);
  return coalesce(new, old);
end $function$
;

CREATE OR REPLACE FUNCTION public.audit_write(p_action text, p_table text, p_row text, p_detail jsonb)
 RETURNS void
 LANGUAGE sql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  insert into audit_log(actor, actor_email, action, table_name, row_id, detail)
  values (auth.uid(), (select email from auth.users where id = auth.uid()), p_action, p_table, p_row, p_detail);
$function$
;

CREATE OR REPLACE FUNCTION public.privacy_due(p_days_ahead integer DEFAULT 14)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if not is_admin() then raise exception 'forbidden'; end if;
  return coalesce((select jsonb_agg(to_jsonb(r)) from retention_candidates(p_days_ahead) r), '[]'::jsonb);
end $function$
;

CREATE OR REPLACE FUNCTION public.privacy_erase(p_customer uuid, p_reason text DEFAULT 'request'::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare c customers; v_has_tax boolean; v_enq int; v_q int; v_r int;
begin
  if not is_admin() and current_user not in ('postgres','supabase_admin') then raise exception 'forbidden'; end if;
  select * into c from customers where id = p_customer;
  if c.id is null then raise exception 'not_found'; end if;
  v_has_tax := exists (select 1 from bookings where customer_id = c.id and status in ('confirmed','completed'))
            or exists (select 1 from payments p join bookings b on b.id = p.booking_id where b.customer_id = c.id);

  delete from reviews where booking_id in (select id from bookings where customer_id = c.id);
  get diagnostics v_r = row_count;
  update bookings set enquiry_id = null where customer_id = c.id;
  delete from enquiries where customer_id = c.id or phone = c.phone;
  get diagnostics v_enq = row_count;
  delete from quotations where customer_id = c.id and (booking_id is null or not v_has_tax);
  get diagnostics v_q = row_count;

  if v_has_tax then
    delete from bookings where customer_id = c.id and status in ('tentative','cancelled')
      and not exists (select 1 from payments p where p.booking_id = bookings.id);
    update customers set email = null, nominee = null, portal_token = gen_random_uuid(),
           erasure_requested_at = coalesce(erasure_requested_at, now())
     where id = c.id;
    update bookings set venue = null, menu_notes = null, notes = '[erased on request; kept for tax records]'
     where customer_id = c.id;
  else
    delete from bookings where customer_id = c.id;
    delete from customers where id = c.id;
  end if;

  perform audit_write('privacy_erasure', 'customers', c.id::text,
    jsonb_build_object('reason', left(p_reason, 40), 'enquiries', v_enq, 'quotations', v_q, 'reviews', v_r,
                       'kept_for_tax', v_has_tax));
  return jsonb_build_object('ok', true, 'keptForTax', v_has_tax, 'enquiries', v_enq, 'quotations', v_q, 'reviews', v_r);
end $function$
;

CREATE OR REPLACE FUNCTION public.privacy_find(p_phone text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare v_phone text := normalize_phone(p_phone); c customers; out jsonb;
begin
  if not is_admin() then raise exception 'forbidden'; end if;
  if v_phone is null then raise exception 'invalid_phone'; end if;
  select * into c from customers where phone = v_phone order by created_at limit 1;
  if c.id is null then
    return jsonb_build_object('found', false, 'phone', v_phone,
      'enquiries', coalesce((select jsonb_agg(to_jsonb(e) - 'customer_id' order by e.created_at) from enquiries e where e.phone = v_phone), '[]'::jsonb));
  end if;
  out := jsonb_build_object(
    'found', true,
    'customer', to_jsonb(c) - 'portal_token',
    'enquiries', coalesce((select jsonb_agg(to_jsonb(e) - 'customer_id' order by e.created_at) from enquiries e where e.customer_id = c.id or e.phone = v_phone), '[]'::jsonb),
    'bookings', coalesce((select jsonb_agg(to_jsonb(b) - 'customer_id' order by b.event_date) from bookings b where b.customer_id = c.id), '[]'::jsonb),
    'quotations', coalesce((select jsonb_agg(to_jsonb(q) - 'customer_id' order by q.created_at) from quotations q where q.customer_id = c.id), '[]'::jsonb),
    'payments', coalesce((select jsonb_agg(to_jsonb(p) order by p.created_at) from payments p join bookings b on b.id = p.booking_id where b.customer_id = c.id), '[]'::jsonb),
    'reviews', coalesce((select jsonb_agg(to_jsonb(r) order by r.created_at) from reviews r join bookings b on b.id = r.booking_id where b.customer_id = c.id), '[]'::jsonb)
  );
  perform audit_write('privacy_lookup', 'customers', c.id::text, null);
  return out;
end $function$
;

CREATE OR REPLACE FUNCTION public.privacy_update(p_customer uuid, p_name text, p_phone text, p_email text, p_nominee text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare v_phone text := normalize_phone(p_phone);
begin
  if not is_admin() then raise exception 'forbidden'; end if;
  if char_length(btrim(coalesce(p_name,''))) not between 2 and 80 then raise exception 'invalid_name'; end if;
  if v_phone is null then raise exception 'invalid_phone'; end if;
  update customers set name = btrim(p_name), phone = v_phone, email = nullif(btrim(coalesce(p_email,'')),''),
         nominee = nullif(btrim(coalesce(p_nominee,'')),''), last_activity_at = now()
   where id = p_customer;
  update enquiries set name = btrim(p_name), phone = v_phone where customer_id = p_customer;
  perform audit_write('privacy_correction', 'customers', p_customer::text, null);
end $function$
;

CREATE OR REPLACE FUNCTION public.retention_candidates(p_days_ahead integer DEFAULT 0)
 RETURNS TABLE(customer_id uuid, name text, phone text, last_activity timestamp with time zone, erase_on date)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  with s as (select enquiry_retention_days d from site_settings where id = 1),
  act as (
    select c.id, c.name, c.phone,
      greatest(c.created_at, c.last_activity_at,
        coalesce((select max(e.last_activity_at) from enquiries e where e.customer_id = c.id), c.created_at),
        coalesce((select max(q.created_at) from quotations q where q.customer_id = c.id), c.created_at)) as last_act
    from customers c
    where not exists (select 1 from bookings b where b.customer_id = c.id)
  )
  select id, name, phone, last_act, (last_act + make_interval(days => (select d from s)))::date
  from act
  where last_act + make_interval(days => (select d from s)) <= now() + make_interval(days => p_days_ahead)
  order by last_act
$function$
;

CREATE OR REPLACE FUNCTION public.run_retention()
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare r record; n_cust int := 0; n_tax int := 0; n_logs int; n_audit int; s site_settings;
begin
  select * into s from site_settings where id = 1;
  -- 1. customers with no booking, inactive beyond the retention period
  for r in select customer_id from retention_candidates(0) loop
    perform privacy_erase(r.customer_id, 'retention');
    n_cust := n_cust + 1;
  end loop;
  -- 2. stray enquiries with no customer row
  delete from enquiries e where e.customer_id is null
    and e.last_activity_at < now() - make_interval(days => s.enquiry_retention_days);
  -- 3. customers whose erasure waited for the tax period: remove once every booking is past it
  for r in select c.id from customers c where c.erasure_requested_at is not null
      and not exists (select 1 from bookings b where b.customer_id = c.id
                      and b.event_date > (current_date - make_interval(years => s.tax_retention_years))) loop
    delete from payments where booking_id in (select id from bookings where customer_id = r.id);
    delete from quotations where customer_id = r.id;
    delete from bookings where customer_id = r.id;
    delete from customers where id = r.id;
    n_tax := n_tax + 1;
  end loop;
  -- 4. logs: kept one year as the Rules require, then erased
  delete from submission_log where created_at < now() - interval '400 days';
  get diagnostics n_logs = row_count;
  delete from audit_log where at < now() - interval '3 years';
  get diagnostics n_audit = row_count;
  perform audit_write('retention_run', null, null,
    jsonb_build_object('customers_erased', n_cust, 'tax_expired_erased', n_tax, 'logs_pruned', n_logs, 'audit_pruned', n_audit));
  return jsonb_build_object('customers', n_cust, 'taxExpired', n_tax);
end $function$
;

CREATE OR REPLACE FUNCTION public.set_enquiry_archived(p_id uuid, p_archived boolean)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if not is_admin() then raise exception 'forbidden'; end if;
  update enquiries set archived_at = case when p_archived then now() else null end where id = p_id;
end $function$
;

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

CREATE OR REPLACE FUNCTION public.touch_activity()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
begin new.last_activity_at := now(); return new; end $function$
;
