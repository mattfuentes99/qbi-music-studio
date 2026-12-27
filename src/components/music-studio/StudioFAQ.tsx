import { useState } from "react";
import { Plus } from "lucide-react";
import { faqs, BOOKING_URL } from "@/data/music-studio";
import { cn } from "@/lib/utils";
import { useBooking } from "./booking-context";

export const StudioFAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [showAll, setShowAll] = useState(false);
  const booking = useBooking();
  const visible = showAll ? faqs : faqs.slice(0, 4);

  return (
    <section id="faq" className="scroll-mt-24 px-5 py-24 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="reveal text-[11px] font-medium uppercase tracking-[0.28em] text-accent">
              Good Questions
            </p>
            <h2 className="display reveal mt-6 text-4xl text-white sm:text-6xl">
              Before we hit record.
            </h2>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-white/10 border-y border-white/10">
              {visible.map((f, i) => {
                const open = openIndex === i;
                return (
                  <div key={f.question}>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(open ? null : i)}
                      aria-expanded={open}
                      aria-controls={`faq-panel-${i}`}
                      className="flex w-full items-center justify-between gap-6 py-6 text-left"
                    >
                      <span className="text-base font-medium text-white sm:text-lg">
                        {f.question}
                      </span>
                      <Plus
                        className={cn(
                          "h-4 w-4 shrink-0 text-accent transition-transform duration-300",
                          open && "rotate-45"
                        )}
                        aria-hidden="true"
                      />
                    </button>
                    <div
                      id={`faq-panel-${i}`}
                      className={cn(
                        "grid transition-[grid-template-rows] duration-300",
                        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-2xl whitespace-pre-line pb-6 text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
                          {f.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {faqs.length > 4 && (
              <button
                type="button"
                onClick={() => setShowAll((v) => !v)}
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.25em] text-white transition-colors hover:border-accent hover:text-accent"
              >
                {showAll ? "Show less" : "Load more"}
              </button>
            )}

            <div />
            <a
              href={BOOKING_URL}
              onClick={booking.cta()}
              className="link-underline reveal mt-10 inline-block text-[11px] uppercase tracking-[0.25em] text-white"
            >
              Still have questions? Let's talk →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
