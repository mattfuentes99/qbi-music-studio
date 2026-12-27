import { BOOKING_URL } from "@/data/music-studio";
import { useBooking } from "./booking-context";

const benefits = [
  {
    title: "COOKED FROM SCRATCH",
    description: "Every beat starts at zero. No templates, no leftovers.",
  },
  {
    title: "YOUR RECIPE",
    description: "Your references, your influences, your taste. We shape the sound together.",
  },
  {
    title: "NO SURPRISES ON THE BILL",
    description: "Clear prices, clear timelines, unlimited revisions.",
  },
];

export const StudioValue = () => {
  const booking = useBooking();
  return (
    <section className="px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-[1600px]">
        <h2 className="display reveal max-w-6xl text-4xl text-white sm:text-6xl lg:text-7xl">
          No reheated beats. <span className="text-accent">Yours is made fresh.</span>
        </h2>
        <p className="reveal mt-8 max-w-3xl text-base leading-relaxed text-[#a1a1aa] sm:text-lg">
          A catalog beat can end up in a hundred other songs. Yours starts with your references, your ideas, even a voice note, and it's made only for you.
        </p>

        <div className="mt-14 grid gap-px rounded-2xl bg-white/10 sm:grid-cols-3">
          {benefits.map((b) => (
            <div key={b.title} className="reveal bg-black p-8 sm:p-10">
              <h3 className="display text-xl text-white sm:text-2xl">{b.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-[#a1a1aa]">{b.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <a
            href={BOOKING_URL}
            onClick={booking.cta()}
            className="link-underline reveal inline-block text-[11px] uppercase tracking-[0.25em] text-white"
          >
            Tell us what you're craving →
          </a>
        </div>
      </div>
    </section>
  );
};
