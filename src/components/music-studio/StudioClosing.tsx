import { studioNavLinks, BOOKING_URL } from "@/data/music-studio";
import { CONTACT_EMAIL } from "@/data/qbi";
import { MAIN_URL } from "@/lib/site";
import wordmarkWhite from "@/assets/qbi-wordmark-white.png.asset.json";
import { useBooking } from "./booking-context";
import { StudioInquiryForm } from "./StudioInquiryForm";

/** Final CTA + inquiry form + footer — Music Studio page only. */
export const StudioClosing = () => {
  const booking = useBooking();

  return (
    <>
      {/* Final CTA */}
      <section className="px-5 py-24 sm:px-8 sm:py-36">
        <div className="mx-auto max-w-[1600px]">
          <h2 className="display reveal max-w-5xl text-5xl text-white sm:text-7xl lg:text-8xl">
            You bring the craving.<br />
            <span className="text-accent">We'll cook the beat.</span>
          </h2>
          <p className="reveal mt-8 max-w-xl text-base leading-relaxed text-[#a1a1aa] sm:text-lg">
            Your next track doesn't have to stay in your head. Tell us what it needs and we'll make it to order.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={BOOKING_URL}
              onClick={booking.cta()}
              className="reveal rounded-full bg-accent px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-black transition-colors duration-300 hover:bg-white"
            >
              Start My Order
            </a>
            <a
              href={BOOKING_URL}
              onClick={booking.cta({ tab: "call" })}
              className="link-underline reveal py-4 text-[11px] uppercase tracking-[0.25em] text-white"
            >
              Book a Discovery Call →
            </a>
          </div>
          <p className="reveal mt-6 text-xs uppercase tracking-[0.2em] text-[#a1a1aa]">
            Have a question first? That's fine. The first step is simply talking about your music.
          </p>
        </div>
      </section>

      {/* Inquiry form */}
      <section id="inquiry" className="scroll-mt-24 border-t border-white/10 px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto grid max-w-[1600px] gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="reveal text-[11px] font-medium uppercase tracking-[0.28em] text-accent">
              Start Here
            </p>
            <h2 className="display reveal mt-6 text-4xl text-white sm:text-5xl">
              Tell us about your project.
            </h2>
            <p className="reveal mt-6 max-w-md text-base leading-relaxed text-[#a1a1aa]">
              Fill this in and we'll get back to you to arrange a discovery call. No commitment —
              just the first conversation about your music.
            </p>
          </div>

          <StudioInquiryForm
            idPrefix="ms"
            className="reveal lg:col-span-7"
            onBookCall={booking.cta({ tab: "call" })}
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-5 pb-20 pt-9 sm:px-8 md:pb-9 lg:py-16">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid grid-cols-[1.45fr_0.95fr_1fr_1.3fr] gap-x-3 sm:gap-x-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <a href={`${MAIN_URL}/`} aria-label="QBI! Records — main website">
                <img src={wordmarkWhite.url} alt="QBI! Records" className="w-20 sm:w-32 lg:w-48" />
              </a>
              <p className="mt-3 text-[8px] uppercase tracking-[0.12em] text-[#a1a1aa] sm:text-[10px] lg:mt-5 lg:text-xs lg:tracking-[0.2em]">QBI! Music Studio</p>
              <p className="mt-1.5 text-[9px] leading-snug text-[#a1a1aa]/80 sm:text-xs lg:mt-2 lg:text-sm lg:text-[#a1a1aa]/70">Custom production. Your sound. Your record.</p>
            </div>

            <nav className="lg:col-span-3" aria-label="Footer">
              <p className="text-[8px] font-medium uppercase tracking-[0.1em] text-white/60 sm:text-[10px] lg:text-[11px] lg:tracking-[0.28em]">Navigate</p>
              <ul className="mt-2.5 grid gap-1.5 leading-4 lg:mt-5 lg:gap-2 lg:leading-normal">
                {studioNavLinks.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      onClick={(e) => {
                        e.preventDefault();
                        document.querySelector(l.href)?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="text-[10px] text-[#a1a1aa] sm:text-xs lg:text-sm transition-colors hover:text-white"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="lg:col-span-2">
              <p className="text-[8px] font-medium uppercase tracking-[0.1em] text-white/60 sm:text-[10px] lg:text-[11px] lg:tracking-[0.28em]">QBI! Records</p>
              <ul className="mt-2.5 grid gap-1.5 leading-4 lg:mt-5 lg:gap-2 lg:leading-normal">
                <li><a href="https://qbirecords.com/" className="text-[10px] text-[#a1a1aa] sm:text-xs lg:text-sm transition-colors hover:text-white">Who We Are</a></li>
                <li><a href={`${MAIN_URL}/work`} className="text-[10px] text-[#a1a1aa] sm:text-xs lg:text-sm transition-colors hover:text-white">Our Work</a></li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <p className="text-[8px] font-medium uppercase tracking-[0.1em] text-white/60 sm:text-[10px] lg:text-[11px] lg:tracking-[0.28em]">Contact</p>
              <a href={`mailto:${CONTACT_EMAIL}`} className="mt-2.5 block whitespace-nowrap text-[9px] text-[#a1a1aa] sm:text-xs lg:mt-5 lg:text-sm hover:text-white">{CONTACT_EMAIL}</a>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/10 pt-4 lg:mt-16 lg:pt-6">
            <p className="text-[9px] text-[#a1a1aa] sm:text-xs">© {Math.max(2027, new Date().getFullYear())} QBI! Records. All rights reserved.</p>
            <div className="flex shrink-0 gap-4 sm:gap-6">
              <a href="/privacy/" className="py-1 text-[10px] text-[#a1a1aa] hover:text-white sm:text-xs">Privacy</a>
              <a href="/legal/" className="py-1 text-[10px] text-[#a1a1aa] hover:text-white sm:text-xs">Legal</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
