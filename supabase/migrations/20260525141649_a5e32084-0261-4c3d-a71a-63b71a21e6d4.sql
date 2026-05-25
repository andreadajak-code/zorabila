
-- 1. Roles infrastructure
CREATE TYPE public.app_role AS ENUM ('admin');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role public.app_role NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own roles"
  ON public.user_roles FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  )
$$;

-- Seed the existing admin user
INSERT INTO public.user_roles (user_id, role)
VALUES ('00f48a64-ed31-4100-9836-ba470ac3606f', 'admin')
ON CONFLICT DO NOTHING;

-- 2. Replace permissive policies on reservations
DROP POLICY IF EXISTS "Allow full access to reservations" ON public.reservations;

CREATE POLICY "Anyone can submit a reservation"
  ON public.reservations FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Admins can view reservations"
  ON public.reservations FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update reservations"
  ON public.reservations FOR UPDATE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete reservations"
  ON public.reservations FOR DELETE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- Public-safe slot-availability helper (returns aggregated counts only, no PII)
CREATE OR REPLACE FUNCTION public.get_slot_counts(_date date)
RETURNS TABLE(slot_time time, slot_count bigint)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT time, COUNT(*)::bigint
  FROM public.reservations
  WHERE date = _date AND status <> 'cancelled'
  GROUP BY time
$$;

GRANT EXECUTE ON FUNCTION public.get_slot_counts(date) TO anon, authenticated;

-- 3. reservation_settings: public read, admin write
DROP POLICY IF EXISTS "Allow full access to reservation_settings" ON public.reservation_settings;

CREATE POLICY "Anyone can read reservation settings"
  ON public.reservation_settings FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admins can insert reservation settings"
  ON public.reservation_settings FOR INSERT
  TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update reservation settings"
  ON public.reservation_settings FOR UPDATE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete reservation settings"
  ON public.reservation_settings FOR DELETE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- 4. schedule_rules: public read, admin write
DROP POLICY IF EXISTS "Allow full access to schedule_rules" ON public.schedule_rules;

CREATE POLICY "Anyone can read schedule rules"
  ON public.schedule_rules FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admins can insert schedule rules"
  ON public.schedule_rules FOR INSERT
  TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update schedule rules"
  ON public.schedule_rules FOR UPDATE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete schedule rules"
  ON public.schedule_rules FOR DELETE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- 5. schedule_exceptions: public read, admin write
DROP POLICY IF EXISTS "Allow full access to schedule_exceptions" ON public.schedule_exceptions;

CREATE POLICY "Anyone can read schedule exceptions"
  ON public.schedule_exceptions FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admins can insert schedule exceptions"
  ON public.schedule_exceptions FOR INSERT
  TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update schedule exceptions"
  ON public.schedule_exceptions FOR UPDATE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete schedule exceptions"
  ON public.schedule_exceptions FOR DELETE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- 6. push_subscriptions: admin-only (subscriptions are only created from admin dashboard)
DROP POLICY IF EXISTS "Allow full access to push_subscriptions" ON public.push_subscriptions;

CREATE POLICY "Admins can view push subscriptions"
  ON public.push_subscriptions FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can insert push subscriptions"
  ON public.push_subscriptions FOR INSERT
  TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update push subscriptions"
  ON public.push_subscriptions FOR UPDATE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete push subscriptions"
  ON public.push_subscriptions FOR DELETE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));
