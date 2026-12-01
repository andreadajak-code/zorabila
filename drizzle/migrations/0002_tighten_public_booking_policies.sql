DROP POLICY IF EXISTS "Anyone can submit a reservation" ON public.reservations;
CREATE POLICY "Anyone can submit a valid reservation" ON public.reservations
FOR INSERT TO anon, authenticated
WITH CHECK (
  (select public.has_role((select auth.uid()), 'admin'))
  OR (
    status IN ('pending','confirmed')
    AND guests BETWEEN 1 AND 50
    AND date >= current_date
    AND length(name) BETWEEN 1 AND 200
    AND length(email) BETWEEN 3 AND 320 AND email LIKE '%@%'
    AND (phone IS NULL OR length(phone) <= 50)
    AND (notes IS NULL OR length(notes) <= 2000)
  )
);

DROP POLICY IF EXISTS "Anyone can read reservation settings" ON public.reservation_settings;
CREATE POLICY "Public can read booking settings" ON public.reservation_settings
FOR SELECT TO anon, authenticated
USING (
  key IN ('date_pre_selection','default_reservation_status','early_bookings','late_bookings','max_party_size','max_per_slot','min_party_size','require_phone','restaurant_name','success_message','time_interval','admin_notification_email','notify_admin_new_body','notify_admin_new_reservation','notify_admin_new_subject','notify_customer_new','notify_customer_new_body','notify_customer_new_subject','working_hours','whatsapp_phone')
  OR (select public.has_role((select auth.uid()), 'admin'))
);

DROP POLICY IF EXISTS "Anyone can read schedule exceptions" ON public.schedule_exceptions;
CREATE POLICY "Public can read upcoming schedule exceptions" ON public.schedule_exceptions
FOR SELECT TO anon, authenticated
USING (exception_date >= current_date - 1 OR (select public.has_role((select auth.uid()), 'admin')));

DROP POLICY IF EXISTS "Anyone can read schedule rules" ON public.schedule_rules;
CREATE POLICY "Public can read active schedule rules" ON public.schedule_rules
FOR SELECT TO anon, authenticated
USING (cardinality(days) > 0 OR (select public.has_role((select auth.uid()), 'admin')));