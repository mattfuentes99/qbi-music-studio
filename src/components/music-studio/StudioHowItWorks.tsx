import { steps, BOOKING_URL } from "@/data/music-studio";
import { useBooking } from "./booking-context";

export const StudioHowItWorks = () => {
  const booking = useBooking();
  return (
  <section id="how-it-works" className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20">
    <div className="mx-auto max-w-[1600px]">
      <p className="reveal text-[11px] font-medium uppercase tracking-[0.28em] text-accent">
        No Guesswork
      </p>
      <h2 className="display reveal mt-6 max-w-4xl text-4xl text-white sm:text-6xl lg:text-7xl">
        From order to release.
      </h2>
      <p className="reveal mt-8 max-w-2xl text-base leading-relaxed text-[#a1a1aa] sm:text-lg">
        You don't need to know BPMs, music theory, or studio jargon. You just need to know how you
        want your music to feel.
      </p>

      <ol className="relative mt-14 grid gap-10 lg:grid-cols-4 lg:gap-8">
        {/* timeline line */}
        <span
          aria-hidden="true"
          className="absolute left-[7px] top-2 bottom-2 w-px bg-white/15 lg:left-0 lg:right-0 lg:top-[7px] lg:h-px lg:w-auto lg:bottom-auto"
        />
        {steps.map((s) => (
          <li key={s.number} className="reveal relative pl-10 lg:pl-0 lg:pt-10">
            <span
              aria-hidden="true"
              className="absolute left-0 top-2 h-[15px] w-[15px] rounded-full border-2 border-accent bg-black lg:top-0"
            />
            <span className="display text-3xl text-accent">{s.number}</span>
            <h3 className="display mt-3 text-lg text-white sm:text-xl">{s.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#a1a1aa]">{s.description}</p>
          </li>
        ))}
      </ol>

      <div className="mt-12 flex flex-col items-start gap-4">
        <a
          href={BOOKING_URL}
          onClick={booking.cta()}
          className="reveal rounded-full bg-accent px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-black transition-colors duration-300 hover:bg-white"
        >
          Start My Order
        </a>
        <p className="reveal text-xs uppercase tracking-[0.2em] text-[#a1a1aa]">
          No pressure. Just your idea, our team, and a plan to make it happen.
        </p>
      </div>
    </div>
  </section>
);
};
