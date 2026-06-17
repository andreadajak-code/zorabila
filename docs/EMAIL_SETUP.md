# Email Setup — How Zora Bila Does It

This is the exact pattern used in this project. It's a simple, self-contained
SMTP setup (Hostinger) wired through a single Supabase Edge Function, with
all subjects/bodies/toggles stored as rows in `reservation_settings` so the
admin dashboard can edit them without code changes.

No third-party email service (Resend/SendGrid/Lovable Emails) — just SMTP.

---

## 1. Architecture overview

```
Frontend / Admin Dashboard
        │
        │ supabase.functions.invoke("send-email", { to, subject, body, replyTo })
        ▼
Edge Function: send-email   ──►  Hostinger SMTP (smtp.hostinger.com:465, TLS)
        │
        └── reads SMTP_PASSWORD from Supabase secrets
```

Three places trigger emails:

1. **Contact form** (`src/pages/ContactPage.tsx`) — sends one email to the
   restaurant inbox.
2. **New reservation** (`src/pages/ReservationsPage.tsx`) — sends an admin
   notification + a customer confirmation when a booking is created.
3. **Reservation status change / manual message** (`src/components/admin/AdminBookings.tsx`)
   — sends customer email when admin confirms/cancels, plus a free-form
   "Send message" composer.

Push notifications (`send-push-notification`) run alongside email for new
reservations but are independent.

---

## 2. Prerequisites on the new project

1. **Lovable Cloud enabled** (Supabase backend).
2. **SMTP credentials.** This project uses Hostinger:
   - host: `smtp.hostinger.com`
   - port: `465` (TLS)
   - username: the mailbox you're sending from (e.g. `info@yourdomain.com`)
   - password: the mailbox password
3. Store the password as a Supabase secret named **`SMTP_PASSWORD`**
   (via `add_secret` / Cloud → Secrets). The username/host live in code,
   only the password is secret.

---

## 3. The Edge Function

File: `supabase/functions/send-email/index.ts`

```ts
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { SMTPClient } from "https://deno.land/x/denomailer@1.6.0/mod.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { to, subject, body, replyTo } = await req.json();

    if (!to || !subject || !body) {
      return new Response(
        JSON.stringify({ error: "Missing required fields: to, subject, body" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const smtpPassword = Deno.env.get("SMTP_PASSWORD");
    if (!smtpPassword) throw new Error("SMTP_PASSWORD is not configured");

    const client = new SMTPClient({
      connection: {
        hostname: "smtp.hostinger.com",
        port: 465,
        tls: true,
        auth: {
          username: "info@yourdomain.com",   // <- change per project
          password: smtpPassword,
        },
      },
    });

    await client.send({
      from: "info@yourdomain.com",           // <- change per project
      to,
      subject,
      content: body,   // plain-text fallback
      html: body,      // HTML body
      replyTo: replyTo || undefined,
    });

    await client.close();

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error: unknown) {
    console.error("Error sending email:", error);
    const msg = error instanceof Error ? error.message : "Unknown error";
    return new Response(JSON.stringify({ error: msg }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
```

Notes:
- `verify_jwt = false` is fine — the function only sends through your own
  SMTP and accepts no SQL or arbitrary host input. If you want to restrict
  to logged-in users, set `verify_jwt = true` and call from authenticated
  clients only.
- Body is sent as HTML; pass `body: text.replace(/\n/g, "<br>")` from the
  caller when you have plain-text templates with newlines.

---

## 4. Calling it from the frontend

Anywhere in the app:

```ts
await supabase.functions.invoke("send-email", {
  body: {
    to: "customer@example.com",
    subject: "Your reservation is confirmed",
    body: "<p>Dear Jane, ...</p>",
    replyTo: "info@yourdomain.com", // optional
  },
});
```

Always wrap in try/catch so a failed email never blocks the user's primary
action (saving a booking, etc.).

---

## 5. Template system (the key part)

All subjects, bodies, recipients, and on/off toggles are stored as rows in
the `reservation_settings` table (`key TEXT`, `value JSONB`). The admin
dashboard reads and writes them; the frontend reads them at submit time
and substitutes placeholders.

### Settings keys used

| Key                                    | Type    | Purpose                                          |
| -------------------------------------- | ------- | ------------------------------------------------ |
| `admin_notification_email`             | string  | Inbox that receives admin alerts                 |
| `notify_admin_new_reservation`         | bool    | Send admin email on new booking                  |
| `notify_admin_new_subject`             | string  | Subject template                                 |
| `notify_admin_new_body`                | string  | Body template                                    |
| `notify_customer_new`                  | bool    | Send customer confirmation on new booking        |
| `notify_customer_new_subject`          | string  | Subject template                                 |
| `notify_customer_new_body`             | string  | Body template                                    |
| `notify_customer_confirmed`            | bool    | Send customer email when admin confirms          |
| `notify_customer_confirmed_subject`    | string  | Subject template                                 |
| `notify_customer_confirmed_body`       | string  | Body template                                    |
| `notify_customer_cancelled`            | bool    | Send customer email when admin cancels           |
| `notify_customer_cancelled_subject`    | string  | Subject template                                 |
| `notify_customer_cancelled_body`       | string  | Body template                                    |

### Placeholders

`replacePlaceholders()` / `fillTemplate()` swap these tokens:

`{name}`, `{email}`, `{phone}`, `{party_size}`, `{date}`, `{time}`,
`{status}`, `{id}`, `{restaurant}`

Example body template stored in DB:

```
Dear {name},

Your reservation at {restaurant} on {date} at {time} for {party_size} guest(s)
has been {status}.

— The team
```

### Substitution helper (frontend)

```ts
const fillTemplate = (tpl: string, vars: Record<string, string | number>) =>
  Object.entries(vars).reduce(
    (acc, [k, v]) => acc.replaceAll(`{${k}}`, String(v)),
    tpl
  );
```

In `AdminBookings.tsx` the equivalent is `replacePlaceholders(template, booking)`.

---

## 6. Wiring on new-reservation submit

Inside the reservation submit handler (`ReservationsPage.tsx`):

```ts
const vars = {
  name, email, phone, party_size: partySize,
  date, time: selectedTime, restaurant: restaurantName, status: defaultStatus,
};

try {
  if (settings.notify_admin_new_reservation !== false) {
    await supabase.functions.invoke("send-email", {
      body: {
        to: adminEmail,
        subject: fillTemplate(settings.notify_admin_new_subject ?? "New Reservation", vars),
        body: `<pre style="font-family:inherit;white-space:pre-wrap;margin:0">${
          fillTemplate(settings.notify_admin_new_body ?? defaultAdminBody, vars)
        }</pre>`,
        replyTo: email,   // so admin can reply directly to the guest
      },
    });
  }
  if (settings.notify_customer_new !== false) {
    await supabase.functions.invoke("send-email", {
      body: {
        to: email,
        subject: fillTemplate(settings.notify_customer_new_subject ?? defaultSubj, vars),
        body: `<pre style="font-family:inherit;white-space:pre-wrap;margin:0">${
          fillTemplate(settings.notify_customer_new_body ?? defaultCustBody, vars)
        }</pre>`,
      },
    });
  }
} catch {
  // non-blocking — booking is already saved
}
```

The `<pre>` wrapper preserves the line breaks authors type into the
template editor without needing them to write `<br>` tags.

---

## 7. Wiring on status change (confirm / cancel)

In `AdminBookings.tsx`:

```ts
const sendStatusEmail = async (booking, newStatus) => {
  const blockKey   = newStatus === "confirmed" ? "notify_customer_confirmed" : "notify_customer_cancelled";
  const subjectKey = `${blockKey}_subject`;
  const bodyKey    = `${blockKey}_body`;

  if (!getSettingBool(blockKey, true)) return;

  const updated = { ...booking, status: newStatus };
  await supabase.functions.invoke("send-email", {
    body: {
      to: booking.email,
      subject: replacePlaceholders(getSetting(subjectKey, `Your reservation has been ${newStatus}`), updated),
      body: replacePlaceholders(getSetting(bodyKey, defaultBody), updated).replace(/\n/g, "<br>"),
    },
  });
};
```

Call it from the status-update mutation after the DB row is updated.

---

## 8. Admin "Send custom message" composer

A small modal in `AdminBookings.tsx` lets the admin type a free subject +
body to a guest. It calls the same edge function with `replyTo` set to the
admin inbox so the guest's reply lands in your mailbox, not the noreply
sender.

---

## 9. Setup checklist for the new project

1. Create `supabase/functions/send-email/index.ts` (copy from §3, change
   `username` / `from` to your mailbox).
2. `add_secret SMTP_PASSWORD` with the mailbox password.
3. Create the `reservation_settings` table if it doesn't exist:
   ```sql
   CREATE TABLE public.reservation_settings (
     id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
     key text UNIQUE NOT NULL,
     value jsonb,
     updated_at timestamptz DEFAULT now()
   );
   GRANT SELECT ON public.reservation_settings TO anon, authenticated;
   GRANT ALL ON public.reservation_settings TO service_role;
   ALTER TABLE public.reservation_settings ENABLE ROW LEVEL SECURITY;
   CREATE POLICY "Public can read settings" ON public.reservation_settings
     FOR SELECT USING (true);
   CREATE POLICY "Admins can write settings" ON public.reservation_settings
     FOR ALL TO authenticated
     USING (public.has_role(auth.uid(), 'admin'))
     WITH CHECK (public.has_role(auth.uid(), 'admin'));
   ```
4. Seed default rows for the keys listed in §5 (subjects, bodies, toggles,
   admin email).
5. Build an admin settings screen that does a simple upsert per key (see
   `AdminNotifications.tsx` in this project for the pattern).
6. Wire `send-email` invocations in your reservation submit handler and
   status-update mutation (see §6, §7).
7. Test by submitting a real booking; check the recipient inbox and the
   edge-function logs if anything fails.

---

## 10. Troubleshooting

- **`SMTP_PASSWORD is not configured`** → add the secret in Cloud → Secrets.
- **`Invalid login` / 535 from SMTP** → wrong mailbox password, or the
  mailbox provider requires an app-specific password (Hostinger uses the
  normal mailbox password).
- **Emails land in spam** → make sure SPF/DKIM are set up at your DNS for
  the sending domain (Hostinger control panel does this automatically for
  mailboxes hosted with them).
- **Newlines disappearing** → wrap the body in `<pre style="white-space:pre-wrap">`
  or `.replace(/\n/g, "<br>")` before sending.
- **No email on new booking** → check `notify_admin_new_reservation` /
  `notify_customer_new` toggles in `reservation_settings`; they default
  to true only if explicitly `!== false`.
