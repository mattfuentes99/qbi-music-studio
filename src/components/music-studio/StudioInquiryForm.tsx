import { useState, type MutableRefObject } from "react";
import { packages, ZCAL_URL } from "@/data/music-studio";
import { CONTACT_EMAIL } from "@/data/qbi";
import { cn } from "@/lib/utils";
import {
  emptyInquiry,
  submitStudioInquiry,
  validateInquiry,
  INQUIRY_LIMITS,
  type InquiryErrors,
  type InquiryValues,
} from "@/lib/studio-inquiry";

export const studioInputClass =
  "w-full border border-white/20 bg-transparent px-4 py-3.5 text-sm text-white placeholder:text-[#a1a1aa]/60 focus:border-accent focus:outline-none transition-colors";

const labelClass = "mb-2 block text-[10px] uppercase tracking-[0.22em] text-[#a1a1aa]";

type Props = {
  /** Prefix for field ids, so two copies of the form can sit on one page. */
  idPrefix: string;
  /** Stack the fields in one column (used in the popup). */
  compact?: boolean;
  /** Keeps what was typed while the form is unmounted (popup closed). */
  draft?: MutableRefObject<InquiryValues>;
  /** Called by the "book a call" link shown after a successful send. */
  onBookCall: (e: React.MouseEvent) => void;
  className?: string;
};

/** Inquiry form shared by the booking popup and the "Tell us about your project" section. */
export const StudioInquiryForm = ({ idPrefix, compact, draft, onBookCall, className }: Props) => {
  const [values, setValues] = useState<InquiryValues>(() => draft?.current ?? emptyInquiry);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [trap, setTrap] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const set = (key: keyof InquiryValues) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const next = { ...values, [key]: e.target.value };
    setValues(next);
    if (draft) draft.current = next;
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const result = validateInquiry(values);
    if (result.ok === false) {
      setErrors(result.errors);
      const first = (["name", "email", "phone", "message"] as const).find((k) => result.errors[k]);
      if (first) document.getElementById(`${idPrefix}-${first === "message" ? "refs" : first}`)?.focus();
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      await submitStudioInquiry(result.data, trap);
      setStatus("success");
      setValues(emptyInquiry);
      if (draft) draft.current = emptyInquiry;
    } catch {
      setStatus("error");
    }
  };

  const fieldError = (key: keyof InquiryValues, id: string) =>
    errors[key] ? (
      <p id={`${id}-error`} className="mt-2 text-xs text-accent">
        {errors[key]}
      </p>
    ) : null;

  const aria = (key: keyof InquiryValues, id: string) => ({
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${id}-error` : undefined,
  });

  const id = (name: string) => `${idPrefix}-${name}`;

  return (
    <div className={className}>
      {status === "success" ? (
        <div role="status" className="border border-accent p-6 sm:p-8">
          <p className="text-base leading-relaxed text-white sm:text-lg">
            Got it! We'll get back to you soon to talk about your track.
          </p>
          <a
            href={ZCAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onBookCall}
            className="link-underline mt-5 inline-block text-[11px] uppercase tracking-[0.25em] text-accent"
          >
            Or book a call now →
          </a>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="grid gap-5">
          <div className={cn("grid gap-5", !compact && "sm:grid-cols-3")}>
            <div>
              <label htmlFor={id("name")} className={labelClass}>
                Artist name *
              </label>
              <input
                id={id("name")}
                name="name"
                required
                maxLength={INQUIRY_LIMITS.name}
                autoComplete="name"
                value={values.name}
                onChange={set("name")}
                className={studioInputClass}
                placeholder="Your artist name"
                {...aria("name", id("name"))}
              />
              {fieldError("name", id("name"))}
            </div>
            <div>
              <label htmlFor={id("email")} className={labelClass}>
                Email *
              </label>
              <input
                id={id("email")}
                name="email"
                type="email"
                required
                maxLength={INQUIRY_LIMITS.email}
                autoComplete="email"
                value={values.email}
                onChange={set("email")}
                className={studioInputClass}
                placeholder="you@email.com"
                {...aria("email", id("email"))}
              />
              {fieldError("email", id("email"))}
            </div>
            <div>
              <label htmlFor={id("phone")} className={labelClass}>
                Phone (optional)
              </label>
              <input
                id={id("phone")}
                name="phone"
                type="tel"
                maxLength={INQUIRY_LIMITS.phone}
                autoComplete="tel"
                value={values.phone}
                onChange={set("phone")}
                className={studioInputClass}
                placeholder="+1 (555) 000-0000"
                {...aria("phone", id("phone"))}
              />
              {fieldError("phone", id("phone"))}
            </div>
          </div>
          <div className={cn("grid gap-5", !compact && "sm:grid-cols-2")}>
            <div>
              <label htmlFor={id("package")} className={labelClass}>
                Package (optional)
              </label>
              <select
                id={id("package")}
                name="package"
                value={values.package}
                onChange={set("package")}
                className={studioInputClass}
              >
                <option value="" className="bg-black">Not sure yet</option>
                {packages.map((p) => (
                  <option key={p.name} value={p.name} className="bg-black">
                    {p.name} — {p.price} USD
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label htmlFor={id("refs")} className={labelClass}>
              Music references or a short description (optional)
            </label>
            <textarea
              id={id("refs")}
              name="references"
              rows={4}
              maxLength={INQUIRY_LIMITS.message}
              value={values.message}
              onChange={set("message")}
              className={studioInputClass}
              placeholder="A playlist, songs you love, the vibe you're after…"
              {...aria("message", id("refs"))}
            />
            {fieldError("message", id("refs"))}
          </div>

          {/* Honeypot: hidden from people, left empty by them. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor={id("website")}>Website</label>
            <input
              id={id("website")}
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={trap}
              onChange={(e) => setTrap(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="submit"
              disabled={status === "sending"}
              aria-busy={status === "sending"}
              className="rounded-full bg-accent px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-black transition-colors duration-300 hover:bg-white disabled:cursor-wait disabled:opacity-60"
            >
              {status === "sending" ? "Sending…" : "Send Message"}
            </button>
            {status === "error" && (
              <p className="text-sm leading-relaxed text-accent" role="alert">
                Something went wrong. Try again or email{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            )}
          </div>
        </form>
      )}
    </div>
  );
};
