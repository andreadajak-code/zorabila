
-- Create a function to call the edge function on new reservations
CREATE OR REPLACE FUNCTION public.notify_new_reservation()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  payload jsonb;
BEGIN
  payload := jsonb_build_object(
    'title', 'New Reservation',
    'body', NEW.name || ' — ' || NEW.guests || ' guest(s) on ' || NEW.date || ' at ' || NEW.time,
    'tag', 'reservation-' || NEW.id
  );

  PERFORM net.http_post(
    url := (SELECT decrypted_secret FROM vault.decrypted_secrets WHERE name = 'SUPABASE_URL') || '/functions/v1/send-push-notification',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer ' || (SELECT decrypted_secret FROM vault.decrypted_secrets WHERE name = 'SUPABASE_SERVICE_ROLE_KEY')
    ),
    body := payload
  );

  RETURN NEW;
END;
$$;

CREATE TRIGGER on_new_reservation_push
AFTER INSERT ON public.reservations
FOR EACH ROW
EXECUTE FUNCTION public.notify_new_reservation();
