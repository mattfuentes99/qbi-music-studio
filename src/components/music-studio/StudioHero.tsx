import { BOOKING_URL } from "@/data/music-studio";
import { useBooking } from "./booking-context";

const scrollTo = (href: string) => (e: React.MouseEvent) => {
  e.preventDefault();
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
};

/** Animated equalizer detail — decorative, respects reduced motion. */
const Equalizer = () => (
  <div className="flex h-6 items-end gap-1" aria-hidden="true">
    {[0.9, 0.5, 1, 0.35, 0.75, 0.55, 0.95, 0.4].map((d, i) => (
      <span
        key={i}
        className="w-[3px] origin-bottom animate-pulse bg-accent motion-reduce:animate-none"
        style={{ height: `${d * 100}%`, animationDelay: `${i * 150}ms`, animationDuration: "1.1s" }}
      />
    ))}
  </div>
);

export const StudioHero = () => {
  const booking = useBooking();
  return (
  <section className="studio-hero relative overflow-hidden px-5 pb-10 pt-32 text-center sm:px-8 sm:pt-36">
    <div className="mx-auto w-full max-w-5xl">
      <div>
        <div className="flex items-center justify-center gap-4">
          <Equalizer />
          <p className="text-xs font-medium text-muted-foreground">
            QBI! Music Studio — Custom Production
          </p>
        </div>
        <h1 className="display mt-6 text-5xl text-foreground sm:text-7xl lg:text-8xl">
          Beats made<br />
          <span className="text-accent">to order.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          No pre-made beats that anyone can buy. Tell us the sound in your head and we'll cook yours from scratch, from $100. And it's 100% yours.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href={BOOKING_URL}
            onClick={booking.cta()}
            className="rounded-full bg-accent px-7 py-4 text-sm font-bold text-accent-foreground transition-colors duration-300 hover:bg-foreground"
          >
            Start My Order
          </a>
          <a
            href="#services"
            onClick={scrollTo("#services")}
            className="rounded-full border border-foreground/25 px-7 py-4 text-sm font-bold text-foreground transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-background"
          >
            See the Menu
          </a>
        </div>
        <p className="mt-5 text-xs text-muted-foreground">
          Made from scratch. Never reheated.
        </p>
      </div>

    </div>
  </section>
);
};
