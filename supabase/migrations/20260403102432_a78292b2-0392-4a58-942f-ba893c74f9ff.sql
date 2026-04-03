DROP TRIGGER IF EXISTS on_new_reservation_push ON public.reservations;
DROP FUNCTION IF EXISTS public.notify_new_reservation();