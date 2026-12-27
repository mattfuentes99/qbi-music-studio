import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { team, BOOKING_URL } from "@/data/music-studio";
import { useBooking } from "./booking-context";

export const StudioTeam = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const booking = useBooking();

  const scrollBy = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>("[data-card]");
    const amount = card ? card.offsetWidth + 24 : track.clientWidth * 0.8;
    track.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <section id="team" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
        <p className="reveal text-[11px] font-medium uppercase tracking-[0.28em] text-accent">
          The People Behind the Sound
        </p>
        <h2 className="display reveal mt-6 max-w-3xl text-3xl text-white sm:text-5xl lg:text-6xl">
          Meet the crew.
        </h2>
        <p className="reveal mt-6 max-w-2xl text-base leading-relaxed text-[#a1a1aa] sm:text-lg">
          Our team brings together producers, recording engineers, and mixing and mastering
          specialists across different musical backgrounds and cities. We'll match you with the
          people best suited to your sound and your project.
        </p>
      </div>

      <div className="full-bleed relative mt-10">
        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-[15%] scroll-px-[15%] pb-4 [scrollbar-width:none] sm:px-24 sm:scroll-px-24 lg:px-[9.5%] lg:scroll-px-[9.5%] [&::-webkit-scrollbar]:hidden"
          role="region"
          aria-label="Team members carousel"
          tabIndex={0}
        >
          {team.map((m) => (
            <article
              key={m.name}
              data-card
              className="w-full shrink-0 snap-start border border-white/15 sm:w-[calc(34.2%+4.1rem)] lg:w-[28.9%]"
            >
              <div className="overflow-hidden">
                <img
                  src={m.photo}
                  alt={m.alt}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover grayscale transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="display text-xl text-white">{m.name}</h3>
                <p className="mt-2 text-[10px] uppercase tracking-[0.22em] text-accent">
                  {m.role}
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[#a1a1aa]">
                  {m.location}
                </p>
                <p className="mt-4 text-[13px] leading-relaxed text-[#a1a1aa]">{m.bio}</p>
                <p className="mt-4 border-t border-white/10 pt-3 text-[10px] uppercase tracking-[0.18em] text-white/70">
                  {m.specialties.join(" · ")}
                </p>
                {m.website && (
                  <a
                    href={m.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-[10px] uppercase tracking-[0.22em] text-white transition-colors hover:border-accent hover:text-accent"
                  >
                    Website ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollBy(-1)}
          aria-label="Previous team member"
          className="absolute left-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white backdrop-blur-sm transition-colors hover:border-accent hover:bg-accent hover:text-black sm:left-8"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => scrollBy(1)}
          aria-label="Next team member"
          className="absolute right-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white backdrop-blur-sm transition-colors hover:border-accent hover:bg-accent hover:text-black sm:right-8"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="mx-auto mt-8 max-w-[1600px] px-5 sm:px-8">
        <p className="reveal max-w-2xl text-sm leading-relaxed text-[#a1a1aa]">
          Artists are matched with the right producer based on their references, desired sound,
          genre, and creative goals. Mixing and mastering specialists are assigned according to the
          selected package and the needs of the track — we'll recommend the best fit during the
          discovery process.
        </p>
        <a
          href={BOOKING_URL}
          onClick={booking.cta()}
          className="link-underline reveal mt-8 inline-block text-[11px] uppercase tracking-[0.25em] text-white"
        >
          Find my sound →
        </a>
      </div>
    </section>
  );
};
