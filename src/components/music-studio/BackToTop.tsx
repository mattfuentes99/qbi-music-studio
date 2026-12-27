import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

/** Mobile only: a floating arrow back to the top, shown once the visitor has scrolled past the first screen. */
export const BackToTop = () => {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={cn(
        "fixed right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/80 text-accent backdrop-blur-md transition-[opacity,transform,visibility] duration-300 md:hidden",
        shown ? "visible translate-y-0 opacity-100" : "invisible translate-y-3 opacity-0",
      )}
      style={{ bottom: "calc(1rem + env(safe-area-inset-bottom, 0px))" }}
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
};
