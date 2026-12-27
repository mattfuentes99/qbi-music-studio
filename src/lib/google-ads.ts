declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** Google Ads conversion "Submit lead form". Fires once per inquiry the backend has saved. */
const LEAD_CONVERSION = "AW-18660141690/_baaCKaMrNYdEPrU7MFF";

export function trackLead() {
  // A blocked or missing tag must never break the form.
  try {
    window.gtag?.("event", "conversion", { send_to: LEAD_CONVERSION, value: 1.0, currency: "ARS" });
  } catch {
    /* ignore */
  }
}
