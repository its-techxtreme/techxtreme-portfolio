/**
 * Lightweight conversion tracking. Events land in window.dataLayer, which GTM,
 * GA4 or any tag manager can pick up later — nothing is sent anywhere from here.
 */

type CtaPayload = {
  event: "cta_click";
  label: string;
  location: string;
  target?: string;
};

type FormPayload = {
  event: "form_submit";
  form: string;
  location: string;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

function push(payload: CtaPayload | FormPayload) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ ...payload, page_path: window.location.pathname });
  if (import.meta.env.DEV) {
    console.debug("[track]", payload);
  }
}

/** Records a call-to-action press. `label` reads best as the button's own words. */
export function trackCta(label: string, location: string, target?: string) {
  push({ event: "cta_click", label, location, target });
}

/** Records a conversion — the contact form going out. */
export function trackFormSubmit(form: string, location: string) {
  push({ event: "form_submit", form, location });
}