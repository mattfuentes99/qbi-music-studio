import { packages, BOOKING_URL } from "@/data/music-studio";
import { cn } from "@/lib/utils";
import { useBooking } from "./booking-context";

export const StudioPackages = () => {
  const booking = useBooking();
  return (
  <section id="services" className="scroll-mt-24 px-5 py-24 sm:px-8 sm:py-36">
    <div className="mx-auto max-w-[1600px]">
      <p className="reveal text-[11px] font-medium uppercase tracking-[0.28em] text-accent">
        Pick Your Finish
      </p>
      <h2 className="display reveal mt-6 max-w-4xl text-4xl text-white sm:text-6xl lg:text-7xl">
        Three ways to get your track out there.
      </h2>
      <p className="reveal mt-8 max-w-2xl text-base leading-relaxed text-[#a1a1aa] sm:text-lg">
        Start with the sound. Choose how far you want to take it. We'll take care of the music.
      </p>

      <div className="mt-16 grid gap-6 lg:grid-cols-3">
        {packages.map((pkg) => (
          <article
            key={pkg.name}
            className={cn(
              "reveal relative flex flex-col rounded-3xl border p-8 sm:p-10",
              pkg.popular ? "border-accent" : "border-white/15"
            )}
          >
            {pkg.popular && (
              <span className="absolute -top-3 left-8 rounded-full bg-accent px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.22em] text-black">
                Most Popular
              </span>
            )}
            <p className="text-center text-[11px] font-medium uppercase tracking-[0.25em] text-accent">
              {pkg.label}
            </p>
            <img
              src={pkg.icon}
              alt={pkg.iconAlt}
              loading="lazy"
              className="mx-auto mt-6 h-20 w-auto object-contain sm:h-24"
            />
            <h3 className="display mt-6 flex min-h-[4rem] items-center justify-center text-center text-2xl text-white sm:min-h-[6.75rem] sm:text-3xl">
              {pkg.name}
            </h3>
            <p className="mt-3 flex min-h-[3.25rem] items-center justify-center text-center text-sm leading-relaxed text-[#a1a1aa]">
              {pkg.tagline}
            </p>
            <p className="mt-8 text-center">
              <span className="display text-5xl text-white sm:text-6xl">{pkg.price}</span>
              <span className="ml-2 text-[11px] uppercase tracking-[0.22em] text-[#a1a1aa]">USD</span>
            </p>
            <ul className="mt-8 flex-1 space-y-3 border-t border-white/10 pt-8">
              {pkg.features.map((f) => (
                <li key={f} className="flex gap-3 text-sm leading-relaxed text-[#a1a1aa]">
                  <span className="mt-0.5 shrink-0 text-accent" aria-hidden="true">✓</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            {pkg.note && (
              <p className="mt-6 border-t border-white/10 pt-5 text-xs leading-relaxed text-[#a1a1aa]">
                {pkg.note}
              </p>
            )}
            <a
              href={BOOKING_URL}
              onClick={booking.cta({ pkg: pkg.name })}
              className={cn(
                "mt-8 block rounded-full py-4 text-center text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors duration-300",
                pkg.popular
                  ? "bg-accent text-black hover:bg-white"
                  : "border border-white/25 text-white hover:border-white hover:bg-white hover:text-black"
              )}
            >
              {pkg.cta}
            </a>
          </article>
        ))}
      </div>

      <div className="mt-14 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="reveal max-w-xl text-sm leading-relaxed text-[#a1a1aa]">
          Need something different? Tell us about your project and we'll help you choose the right
          setup.
        </p>
        <a
          href={BOOKING_URL}
          onClick={booking.cta()}
          className="link-underline reveal shrink-0 text-[11px] uppercase tracking-[0.25em] text-white"
        >
          Let's talk about my project →
        </a>
      </div>
    </div>
  </section>
);
};
