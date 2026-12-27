import { z } from "zod";
import { trackLead } from "./google-ads";

/** Same backend as before the move: the inquiry function and table stay in the QBI! Records Lovable project. */
const INQUIRY_ENDPOINT =
  "https://c--bba184b9-ce01-489d-aa0e-514f47ed61e8-prod.lovable.cloud/functions/v1/studio-inquiry";
/** Publishable (public by design) key; it only identifies the project. */
const PUBLISHABLE_KEY = "sb_publishable_8Fk-IAjDq98j4PdRedtpWQ__Jwv0YiV";

export const INQUIRY_LIMITS = { name: 120, email: 255, phone: 40, message: 2000 };

/** Client-side rules for the Music Studio inquiry form; the backend function enforces the same. */
export const inquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please tell us your artist name.")
    .max(INQUIRY_LIMITS.name, `Keep it under ${INQUIRY_LIMITS.name} characters.`),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email.")
    .email("Please enter a valid email address.")
    .max(INQUIRY_LIMITS.email, `Keep it under ${INQUIRY_LIMITS.email} characters.`),
  phone: z.string().trim().max(INQUIRY_LIMITS.phone, `Keep it under ${INQUIRY_LIMITS.phone} characters.`),
  package: z.string(),
  message: z
    .string()
    .trim()
    .max(INQUIRY_LIMITS.message, `Keep it under ${INQUIRY_LIMITS.message} characters.`),
});

export type InquiryValues = { name: string; email: string; phone: string; package: string; message: string };
export type InquiryErrors = Partial<Record<keyof InquiryValues, string>>;

export const emptyInquiry: InquiryValues = { name: "", email: "", phone: "", package: "", message: "" };

export function validateInquiry(values: InquiryValues):
  | { ok: true; data: InquiryValues }
  | { ok: false; errors: InquiryErrors } {
  const result = inquirySchema.safeParse(values);
  if (result.success) return { ok: true, data: result.data as InquiryValues };
  const errors: InquiryErrors = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0] as keyof InquiryValues;
    if (!errors[key]) errors[key] = issue.message;
  }
  return { ok: false, errors };
}

/** Where the visitor came from: page, referrer and campaign tags in the address. */
export function collectSource(search: string, page: string, referrer: string) {
  const params = new URLSearchParams(search);
  const pick = (key: string, max: number) => (params.get(key) ?? "").slice(0, max);
  return {
    page: page.slice(0, 500),
    referrer: referrer.slice(0, 500),
    utm_source: pick("utm_source", 200),
    utm_medium: pick("utm_medium", 200),
    utm_campaign: pick("utm_campaign", 200),
    utm_term: pick("utm_term", 200),
    utm_content: pick("utm_content", 200),
    gclid: pick("gclid", 300),
  };
}

export async function submitStudioInquiry(values: InquiryValues, trap: string) {
  const response = await fetch(INQUIRY_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: PUBLISHABLE_KEY },
    body: JSON.stringify({
      ...values,
      trap,
      source: collectSource(
        window.location.search,
        window.location.origin + window.location.pathname,
        document.referrer,
      ),
    }),
  });
  const data = await response.json().catch(() => null);
  if (!response.ok || !data?.ok) throw new Error("Inquiry could not be sent");
  if (!trap) trackLead();
}
