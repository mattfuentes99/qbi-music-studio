import { useEffect, useState } from "react";
import { studioNavLinks, BOOKING_URL } from "@/data/music-studio";
import { cn } from "@/lib/utils";
import { useBooking } from "./booking-context";
import circle from "@/assets/qbi-circle-white.png.asset.json";

/** Floating pill navigation — Music Studio page only. */
export const StudioNav = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const booking = useBooking();

  useEffect(() => {
    const ids = studioNavLinks.map((l) => l.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    if (!("IntersectionObserver" in window) || sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const scrollTo = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4 sm:top-6">
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between gap-3 rounded-full border border-white/15 bg-black/70 px-4 backdrop-blur-md sm:px-5">
        <a href="#top" onClick={scrollToTop} aria-label="Custom beat studio by QBI! Records — back to top" className="hidden shrink-0 items-center md:flex">
          <img src={circle.url} alt="" className="h-8 w-8" />
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Music Studio">
          {studioNavLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={scrollTo(l.href)}
              className={cn(
                "text-[10px] uppercase tracking-[0.22em] transition-colors",
                active === l.href ? "text-accent" : "text-white/70 hover:text-white"
              )}
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* On mobile the bar holds only these two: the button on the left, the menu on the right. */}
        <div className="contents md:flex md:items-center md:gap-2">
          <a
            href={BOOKING_URL}
            onClick={(e) => {
              setOpen(false);
              booking.cta()(e);
            }}
            className="rounded-full bg-accent px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-black transition-colors hover:bg-white"
          >
            Start My Order
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-9 w-9 flex-col items-center justify-center gap-[5px] md:hidden"
          >
            <span
              className={cn(
                "block h-px w-5 bg-white transition-transform duration-300",
                open && "translate-y-[3px] rotate-45"
              )}
            />
            <span
              className={cn(
                "block h-px w-5 bg-white transition-transform duration-300",
                open && "-translate-y-[3px] -rotate-45"
              )}
            />
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <div
        className={cn(
          "mx-auto mt-2 max-w-3xl origin-top overflow-hidden rounded-2xl border border-white/15 bg-black/90 backdrop-blur-md transition-[max-height,opacity] duration-300 md:hidden",
          open ? "max-h-72 opacity-100" : "max-h-0 border-transparent opacity-0"
        )}
      >
        <nav className="flex flex-col px-5 py-3" aria-label="Music Studio mobile">
          {studioNavLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={scrollTo(l.href)}
              className="border-b border-white/10 py-3.5 text-[11px] uppercase tracking-[0.22em] text-white/80 last:border-0 hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};
