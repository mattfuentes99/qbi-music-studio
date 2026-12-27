import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import beat1 from "@/assets/beats/beat-1-boom-bap.wav.asset.json";
import beat2 from "@/assets/beats/beat-2-pop-experimental.wav.asset.json";
import beat3 from "@/assets/beats/beat-3-melodic-techno.wav.asset.json";
import beat4 from "@/assets/beats/beat-4-trap.wav.asset.json";
import { cn } from "@/lib/utils";

const beats = [
  { number: "01", title: "Trap", src: beat4.url },
  { number: "02", title: "Boom Bap", src: beat1.url },
  { number: "03", title: "Pop / Experimental", src: beat2.url },
  { number: "04", title: "Melodic Techno", src: beat3.url },
];

const formatTime = (seconds: number) => {
  if (!Number.isFinite(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
};

export const StudioBeats = () => {
  const audioRefs = useRef<(HTMLAudioElement | null)[]>([]);
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const [progress, setProgress] = useState<number[]>(beats.map(() => 0));
  const [duration, setDuration] = useState<number[]>(beats.map(() => 0));

  const toggle = (i: number) => {
    audioRefs.current.forEach((audio, j) => {
      if (!audio) return;
      if (j === i) {
        if (audio.paused) {
          audio.play();
          setPlayingIndex(i);
        } else {
          audio.pause();
          setPlayingIndex(null);
        }
      } else {
        audio.pause();
      }
    });
  };

  const seek = (i: number, value: number) => {
    const audio = audioRefs.current[i];
    if (!audio || !Number.isFinite(audio.duration)) return;
    audio.currentTime = (value / 100) * audio.duration;
    setProgress((prev) => prev.map((p, j) => (j === i ? value : p)));
  };

  return (
    <section id="beats" className="px-5 py-24 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-[1600px]">
        <p className="reveal text-[11px] font-medium uppercase tracking-[0.28em] text-accent">
          Beat Examples
        </p>
        <h2 className="display reveal mt-6 max-w-3xl text-4xl text-white sm:text-6xl">
          Have a taste.
        </h2>
        <p className="reveal mt-6 max-w-2xl text-base leading-relaxed text-[#a1a1aa] sm:text-lg">
          Every beat we make is custom. These are just a few samples from the crew.
        </p>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {beats.map((beat, i) => {
            const playing = playingIndex === i;
            return (
              <div
                key={beat.title}
                className="reveal rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-white/20"
              >
                <div className="flex items-center gap-5">
                  <button
                    type="button"
                    onClick={() => toggle(i)}
                    aria-label={playing ? `Pause ${beat.title}` : `Play ${beat.title}`}
                    className={cn(
                      "flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-colors",
                      playing
                        ? "border-accent bg-accent text-black"
                        : "border-white/20 text-white hover:border-accent hover:text-accent"
                    )}
                  >
                    {playing ? (
                      <Pause className="h-5 w-5" fill="currentColor" />
                    ) : (
                      <Play className="h-5 w-5 translate-x-[1px]" fill="currentColor" />
                    )}
                  </button>
                  <div className="min-w-0">
                    <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-accent">
                      {beat.number}
                    </p>
                    <p className="mt-1 truncate text-base font-medium text-white sm:text-lg">
                      {beat.title}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-3">
                  <span className="w-9 shrink-0 text-right text-[11px] tabular-nums text-[#a1a1aa]">
                    {formatTime(((progress[i] ?? 0) / 100) * (duration[i] ?? 0))}
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={0.1}
                    value={progress[i] ?? 0}
                    onChange={(e) => seek(i, Number(e.target.value))}
                    aria-label={`Seek ${beat.title}`}
                    className="beat-slider h-1 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-accent"
                    style={{
                      background: `linear-gradient(to right, hsl(var(--accent)) ${progress[i] ?? 0}%, rgba(255,255,255,0.1) ${progress[i] ?? 0}%)`,
                    }}
                  />
                  <span className="w-9 shrink-0 text-[11px] tabular-nums text-[#a1a1aa]">
                    {formatTime(duration[i] ?? 0)}
                  </span>
                </div>

                <audio
                  ref={(el) => {
                    audioRefs.current[i] = el;
                  }}
                  src={beat.src}
                  preload="metadata"
                  onLoadedMetadata={(e) => {
                    const a = e.target as HTMLAudioElement;
                    if (!Number.isFinite(a.duration)) return;
                    setDuration((prev) =>
                      prev.map((d, j) => (j === i ? a.duration : d))
                    );
                  }}
                  onTimeUpdate={(e) => {
                    const a = e.target as HTMLAudioElement;
                    if (!a.duration || !Number.isFinite(a.duration)) return;
                    setProgress((prev) =>
                      prev.map((p, j) =>
                        j === i ? (a.currentTime / a.duration) * 100 : p
                      )
                    );
                  }}
                  onEnded={() => {
                    setPlayingIndex(null);
                    setProgress((prev) => prev.map((p, j) => (j === i ? 0 : p)));
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
