import { useState } from "react";
import { ZCAL_URL } from "@/data/music-studio";

const HEIGHT = 820;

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
 */
export const StudioCalendar = () => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div>
      <div className="relative overflow-hidden rounded-xl bg-[#161b1e]" style={{ height: HEIGHT }}>
        {!loaded && (
          <p role="status" className="absolute inset-0 flex items-center justify-center text-sm text-white/60">
            Loading the calendar…
          </p>
        )}
        <iframe
          src={embedSrc()}
          title="Book a free call"
          onLoad={() => setLoaded(true)}
          className="relative block h-full w-full border-0"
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
