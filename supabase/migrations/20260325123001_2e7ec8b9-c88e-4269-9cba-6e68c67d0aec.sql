
-- Create reservation status enum
CREATE TYPE public.reservation_status AS ENUM ('pending', 'confirmed', 'cancelled');

-- Create reservations table
CREATE TABLE public.reservations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  guests INTEGER NOT NULL DEFAULT 1,
  date DATE NOT NULL,
  time TIME NOT NULL,
  status reservation_status NOT NULL DEFAULT 'pending',
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.reservations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow full access to reservations" ON public.reservations FOR ALL USING (true) WITH CHECK (true);

-- Create reservation_settings table (key-value store)
CREATE TABLE public.reservation_settings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  key TEXT NOT NULL UNIQUE,
  value JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.reservation_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow full access to reservation_settings" ON public.reservation_settings FOR ALL USING (true) WITH CHECK (true);

-- Create schedule_rules table
CREATE TABLE public.schedule_rules (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  days TEXT[] NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.schedule_rules ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow full access to schedule_rules" ON public.schedule_rules FOR ALL USING (true) WITH CHECK (true);

-- Create schedule_exceptions table
CREATE TABLE public.schedule_exceptions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  exception_date DATE NOT NULL,
  start_time TIME,
  end_time TIME,
  note TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.schedule_exceptions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow full access to schedule_exceptions" ON public.schedule_exceptions FOR ALL USING (true) WITH CHECK (true);

-- Timestamp trigger function
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_reservations_updated_at
  BEFORE UPDATE ON public.reservations
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_reservation_settings_updated_at
  BEFORE UPDATE ON public.reservation_settings
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Seed default settings
INSERT INTO public.reservation_settings (key, value) VALUES
  ('early_bookings', '"any"'),
  ('late_bookings', '"1hour"'),
  ('date_pre_selection', '"today_valid"'),
  ('time_interval', '"30"'),
  ('min_party_size', '1'),
  ('max_party_size', '20'),
  ('max_per_slot', '0'),
  ('require_phone', 'false'),
  ('enable_fee', 'false'),
  ('fee_amount', '10'),
  ('fee_currency', '"€"');

-- Seed default schedule rules
INSERT INTO public.schedule_rules (days, start_time, end_time) VALUES
  (ARRAY['Tue','Wed','Thu','Fri','Sat','Sun'], '13:00', '16:00'),
  (ARRAY['Tue','Wed','Thu','Fri','Sat','Sun'], '20:00', '23:30');
