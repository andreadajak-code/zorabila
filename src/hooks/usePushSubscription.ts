import { useEffect, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";

const VAPID_PUBLIC_KEY =
  "BIX4kEmgBfEGuBkSibdAYsGaBw4f5MC1SrjywI5oZzqRkMPwTZ5gficDzvfGMMfofO1Y3JkrUDo9jNo-PH8d0Pg";

function urlBase64ToUint8Array(base64String: string) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding)
    .replace(/-/g, "+")
    .replace(/_/g, "/");
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

export function usePushSubscription() {
  const subscribed = useRef(false);

  useEffect(() => {
    if (subscribed.current) return;

    const isInIframe = (() => {
      try {
        return window.self !== window.top;
      } catch {
        return true;
      }
    })();

    const isPreviewHost =
      window.location.hostname.includes("id-preview--") ||
      window.location.hostname.includes("lovableproject.com");

    // Don't register service worker in iframe/preview
    if (isInIframe || isPreviewHost) return;

    async function subscribe() {
      try {
        if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
          console.log("Push notifications not supported");
          return;
        }

        const permission = await Notification.requestPermission();
        if (permission !== "granted") return;

        const registration = await navigator.serviceWorker.register("/sw.js");
        await navigator.serviceWorker.ready;

        let subscription = await registration.pushManager.getSubscription();

        if (!subscription) {
          subscription = await registration.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY),
          });
        }

        const subJSON = subscription.toJSON();
        const endpoint = subJSON.endpoint!;
        const p256dh = subJSON.keys!.p256dh!;
        const auth = subJSON.keys!.auth!;

        // Upsert subscription to database
        await supabase.from("push_subscriptions").upsert(
          { endpoint, p256dh, auth },
          { onConflict: "endpoint" }
        );

        subscribed.current = true;
        console.log("Push subscription registered");
      } catch (err) {
        console.error("Push subscription failed:", err);
      }
    }

    subscribe();
  }, []);
}
