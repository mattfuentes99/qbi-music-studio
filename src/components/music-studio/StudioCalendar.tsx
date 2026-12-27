import { useEffect, useRef, useState } from "react";
import { ZCAL_URL } from "@/data/music-studio";

const HEIGHT = 820;

/**
 * Height of the photo, name and title zcal shows above "30 min". Measure it
 * again if the photo, name or description change in zcal.
 */
const INTRO_HEIGHT = 213;
/** Only with a mouse: there we can tell for sure when the visitor starts using the calendar. */
const CAN_HIDE_INTRO = "(min-width: 1024px) and (hover: hover) and (pointer: fine)";

/** Same address the zcal embed script builds for its inline widget. */
const embedSrc = () => {
  const url = new URL(ZCAL_URL);
  url.searchParams.set("embed", "1");
  url.searchParams.set("embedType", "inline");
  url.searchParams.set("embedVersion", "1.0.2");
  url.searchParams.set("embedDomain", window.location.hostname);
  return url.toString();
};

/**
 * zcal inline calendar. The official script only scans the page once, when it
 * loads, so we render the iframe it would create ourselves, at a fixed height
 * with its own scroll. Mounted only while the booking popup shows it.
 *
 * It opens with zcal's intro out of view. After a day is picked zcal shrinks
 * that intro and puts the times in its place, so the whole calendar has to be
 * back in view from the first click inside it.
 */
export const StudioCalendar = () => {
  const [loaded, setLoaded] = useState(false);
  const [introHidden, setIntroHidden] = useState(() => window.matchMedia(CAN_HIDE_INTRO).matches);
  const frameRef = useRef<HTMLIFrameElement>(null);

  // Clicks inside another site's frame are not visible from here, but the frame taking focus is.
  useEffect(() => {
    if (!introHidden) return;
    let reveal: number | undefined;
    const check = window.setInterval(() => {
      if (document.activeElement !== frameRef.current) return;
      window.clearInterval(check);
      // Let the click finish before anything moves under the pointer.
      reveal = window.setTimeout(() => setIntroHidden(false), 350);
    }, 100);
    return () => {
      window.clearInterval(check);
      window.clearTimeout(reveal);
    };
  }, [introHidden]);

  return (
    <div>
      <div className="relative overflow-hidden rounded-xl bg-[#161b1e]" style={{ height: introHidden ? HEIGHT - INTRO_HEIGHT : HEIGHT }}>
        {!loaded && (
          <p role="status" className="absolute inset-0 flex items-center justify-center text-sm text-white/60">
            Loading the calendar…
          </p>
        )}
        <iframe
          ref={frameRef}
          src={embedSrc()}
          title="Book a free call"
          onLoad={() => setLoaded(true)}
          className="relative block w-full border-0"
          style={{ height: HEIGHT, marginTop: introHidden ? -INTRO_HEIGHT : 0 }}
        />
      </div>
      <p className="mt-4 text-xs text-[#a1a1aa]">
        Calendar not loading?{" "}
        <a
          href={ZCAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-white underline underline-offset-4 hover:text-accent"
        >
          Open the calendar
        </a>
      </p>
    </div>
  );
};
