import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { CONTACT_EMAIL } from "@/data/qbi";
import { cn } from "@/lib/utils";
import { emptyInquiry, type InquiryValues } from "@/lib/studio-inquiry";
import { BookingContext, type BookingOptions, type BookingTab } from "./booking-context";
import { StudioInquiryForm } from "./StudioInquiryForm";
import { StudioCalendar } from "./StudioCalendar";

const DESKTOP_QUERY = "(min-width: 1024px)";

const useIsDesktop = () => {
  const [isDesktop, setIsDesktop] = useState(() => window.matchMedia(DESKTOP_QUERY).matches);
  useEffect(() => {
    const mql = window.matchMedia(DESKTOP_QUERY);
    const onChange = () => setIsDesktop(mql.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);
  return isDesktop;
};

const tabs: { id: BookingTab; label: string }[] = [
  { id: "message", label: "Send a message" },
  { id: "call", label: "Book a call" },
];

/** Provides the booking popup (one instance) to every call to action on the Music Studio page. */
export const StudioBookingProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [tab, setTab] = useState<BookingTab>("message");
  const [calendarShown, setCalendarShown] = useState(false);
  const draft = useRef<InquiryValues>(emptyInquiry);
  const trigger = useRef<HTMLElement | null>(null);
  const isDesktop = useIsDesktop();

  const open = useCallback((options?: BookingOptions) => {
    if (options?.pkg) draft.current = { ...draft.current, package: options.pkg };
    setTab(options?.tab ?? "message");
    setCalendarShown(false);
    setIsOpen(true);
  }, []);

  const value = useMemo(
    () => ({
      open,
      cta: (options?: BookingOptions) => (e: React.MouseEvent) => {
        e.preventDefault();
        trigger.current = e.currentTarget as HTMLElement;
        open(options);
      },
    }),
    [open],
  );

  // The calendar loads the first time its panel is visible, then stays until the popup closes.
  const showCalendar = isOpen && (calendarShown || isDesktop || tab === "call");
  useEffect(() => {
    if (showCalendar && !calendarShown) setCalendarShown(true);
  }, [showCalendar, calendarShown]);

  const onTabKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const next = tab === "message" ? "call" : "message";
    setTab(next);
    document.getElementById(`booking-tab-${next}`)?.focus();
  };

  const panelProps = (id: BookingTab) =>
    isDesktop
      ? { "aria-labelledby": `booking-heading-${id}` }
      : { role: "tabpanel", id: `booking-panel-${id}`, "aria-labelledby": `booking-tab-${id}`, hidden: tab !== id };

  return (
    <BookingContext.Provider value={value}>
      {children}
      <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
        <Dialog.Portal>
          {/* Portalled to <body>: re-apply the Music Studio colour scope (the page zoom only targets main > section). */}
          <div className="music-studio">
            <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm" />
            <Dialog.Content
              onCloseAutoFocus={(e) => {
                e.preventDefault();
                trigger.current?.focus({ preventScroll: true });
              }}
              className="fixed inset-2 z-[60] flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-black text-white shadow-2xl outline-none sm:inset-4 lg:inset-auto lg:left-1/2 lg:top-1/2 lg:max-h-[90vh] lg:w-[min(1080px,calc(100vw-3rem))] lg:-translate-x-1/2 lg:-translate-y-1/2"
            >
              <header className="flex shrink-0 items-start justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-8 sm:py-6">
                <div>
                  <Dialog.Title className="display text-2xl text-white sm:text-4xl">Start your order</Dialog.Title>
                  <Dialog.Description className="mt-3 text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
                    Send us a message or book a free call. Your pick.
                  </Dialog.Description>
                </div>
                <Dialog.Close
                  aria-label="Close"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:outline-none"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </Dialog.Close>
              </header>

              {!isDesktop && (
                <div
                  role="tablist"
                  aria-label="How would you like to start?"
                  className="grid shrink-0 grid-cols-2 gap-2 border-b border-white/10 p-3 sm:px-8"
                >
                  {tabs.map((t) => (
                    <button
                      key={t.id}
                      id={`booking-tab-${t.id}`}
                      type="button"
                      role="tab"
                      aria-selected={tab === t.id}
                      aria-controls={`booking-panel-${t.id}`}
                      tabIndex={tab === t.id ? 0 : -1}
                      onClick={() => setTab(t.id)}
                      onKeyDown={onTabKey}
                      className={cn(
                        "rounded-full px-3 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                        tab === t.id
                          ? "bg-accent text-black"
                          : "border border-white/20 text-white/70 hover:border-white hover:text-white",
                      )}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              )}

              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
                <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
                  <section {...panelProps("message")} className="p-5 sm:p-8">
                    {isDesktop && (
                      <h3 id="booking-heading-message" className="display mb-3 text-xl text-white">
                        Send a message
                      </h3>
                    )}
                    <p className="mb-6 text-sm leading-relaxed text-[#a1a1aa]">
                      Email us at{" "}
                      <a href={`mailto:${CONTACT_EMAIL}`} className="text-white underline underline-offset-4 hover:text-accent">
                        {CONTACT_EMAIL}
                      </a>{" "}
                      or fill in the form, and someone from our team will get back to you in the next few hours.
                    </p>
                    <StudioInquiryForm
                      idPrefix="booking"
                      compact
                      draft={draft}
                      onBookCall={(e) => {
                        e.preventDefault();
                        setTab("call");
                        document.getElementById("booking-calendar")?.scrollIntoView({ block: "nearest" });
                      }}
                    />
                  </section>

                  {isDesktop && (
                    <div className="flex flex-col items-center py-8" aria-hidden="true">
                      <span className="w-px flex-1 bg-white/15" />
                      <span className="my-4 text-[11px] font-medium uppercase tracking-[0.25em] text-[#a1a1aa]">
                        or
                      </span>
                      <span className="w-px flex-1 bg-white/15" />
                    </div>
                  )}

                  <section {...panelProps("call")} className="p-5 sm:p-8">
                    {isDesktop && (
                      <h3 id="booking-heading-call" className="display mb-6 text-xl text-white">
                        Book a free call
                      </h3>
                    )}
                    <div id="booking-calendar">{calendarShown && <StudioCalendar />}</div>
                  </section>
                </div>
              </div>
            </Dialog.Content>
          </div>
        </Dialog.Portal>
      </Dialog.Root>
    </BookingContext.Provider>
  );
};
