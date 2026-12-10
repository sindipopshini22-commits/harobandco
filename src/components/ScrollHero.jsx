/**
 * ScrollHero — scroll-scrubbed full-bleed video section
 *
 * Quality rules strictly followed:
 *  • Plain <video> element, NO <canvas> — browser compositor handles scaling
 *  • object-fit: cover on the video itself, NOT on a wrapper with CSS scale()
 *  • No CSS transform: scale() anywhere on the video chain
 *  • No CSS filter: blur() on the video
 *  • Bottom gradient opacity ≤ 0.65 (legibility only, not a "dark overlay")
 *  • End-of-film fade is a thin overlay that only activates past 93% scroll
 */
import { useCallback, useRef, useState } from "react";
import { useScrubVideo } from "../hooks/useScrubVideo";

export default function ScrollHero() {
  const section = useRef(null);
  const video   = useRef(null);
  const [started, setStarted] = useState(false);

  const onProgress = useCallback((p) => {
    setStarted(p > 0.015);
  }, []);

  useScrubVideo(section, video, { onProgress });

  return (
    /*
     * h-[480vh] = 480% viewport height → 480 / 100 × 8s ≈ scroll covers the
     * full 8-second film. Adjust to taste; 400vh = slightly faster scrub.
     */
    <section
      id="top"
      ref={section}
      className="relative h-[480vh]"
      style={{ "--p": 0 }}
    >
      {/* Sticky viewport — stays pinned while parent scrolls past */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-navy">

        {/*
         * THE VIDEO ELEMENT
         * ─────────────────
         * Quality checklist:
         *  ✓ width/height 100% via Tailwind (inset-0 + w/h full) — no CSS scale
         *  ✓ object-cover — browser scales to fill, never blurs
         *  ✓ muted + playsInline — required for autoplay/seek on mobile
         *  ✓ preload="auto" — buffers the entire file for instant seeking
         *  ✓ No CSS filter, no transform
         */}
        <video
          ref={video}
          src="/video/harob-hero.mp4"
          poster="/video/poster.jpg"
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ willChange: "contents" }}
        />

        {/*
         * LEGIBILITY GRADIENT — bottom 35% of frame only
         * opacity is kept low enough that the video sky and text remain crisp
         * No blur, no dark muddy overlay over the whole frame
         */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[35%]"
          style={{
            background:
              "linear-gradient(to top, rgba(10,15,23,0.65) 0%, rgba(10,15,23,0.18) 55%, transparent 100%)",
          }}
        />

        {/*
         * PAGE-TRANSITION FADE — only kicks in at the very end of the scroll
         * so it never muddies the film mid-sequence
         */}
        <div
          className="pointer-events-none absolute inset-0 bg-ink"
          style={{ opacity: "calc(max(0, (var(--p) - 0.93)) * 15)" }}
        />

        {/* Scroll progress rail — bottom-right */}
        <div className="absolute inset-x-0 bottom-0 mx-auto flex max-w-7xl items-end justify-end px-6 pb-8 md:pb-12">
          <div className="hidden items-center gap-4 md:flex">
            <span className="text-[10px] uppercase tracking-[0.3em] text-bone/55 select-none">
              Scroll
            </span>
            <div className="relative h-px w-36 bg-bone/20">
              <div
                className="absolute inset-y-0 left-0 bg-amber transition-none"
                style={{ width: "calc(var(--p) * 100%)" }}
              />
            </div>
          </div>
        </div>

        {/* Initial scroll cue — fades out once the user has started scrolling */}
        <div
          className={`absolute bottom-20 left-1/2 -translate-x-1/2 transition-opacity duration-500 md:bottom-7
            ${started ? "opacity-0 pointer-events-none" : "opacity-100"}`}
        >
          <div className="flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-bone/60 select-none">
            Scroll
            <span className="h-9 w-px animate-pulse bg-gradient-to-b from-bone/60 to-transparent" />
          </div>
        </div>

      </div>
    </section>
  );
}
