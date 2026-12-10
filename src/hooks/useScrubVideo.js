/**
 * useScrubVideo — quality-first scroll-driven video scrubber
 *
 * Design decisions (all driven by the strict quality rules):
 *
 * 1. NO lerp/smoothing on the seek target.
 *    With g=1 keyframe encoding every frame is an I-frame, so seeking is O(1).
 *    Lerp adds latency and makes the video *lag behind* the scroll position —
 *    the opposite of crisp. The decoder can keep up; let it.
 *
 * 2. Scroll position is read inside the RAF tick, not in a scroll event.
 *    Scroll events fire off the main thread on some browsers and can lag a
 *    frame behind. Reading getBoundingClientRect() inside the RAF guarantees
 *    the value is fresh for that exact frame.
 *
 * 3. Seek is skipped if |Δt| < 1 frame (1/fps).
 *    Prevents redundant decode work when the user is not scrolling.
 *
 * 4. video.fastSeek() is used on Safari where available.
 *    Safari's fastSeek snaps to the nearest keyframe; with g=1 that is the
 *    exact frame, so there is no quality tradeoff.
 *
 * 5. Seeks are skipped while video.seeking is true (decoder is still busy).
 *    Stacking seeks causes stutter. We write the latest target but only
 *    send it once the decoder has acknowledged the last one.
 *
 * 6. prefers-reduced-motion: seek to the target fraction directly (no loop).
 */

import { useEffect } from "react";

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

export function useScrubVideo(sectionRef, videoRef, { onProgress } = {}) {
  useEffect(() => {
    const section = sectionRef.current;
    const video   = videoRef.current;
    if (!section || !video) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Mute + inline are set here too in case the JSX attribute gets stripped
    video.muted      = true;
    video.playsInline = true;
    video.pause();

    // ── iOS Safari decoder prime ──────────────────────────────────────────
    // Safari will not let JavaScript set currentTime until the user has
    // interacted with the page OR the video has been play()→pause()d once.
    // We call play() silently on first loadeddata and again on first touch.
    const prime = () =>
      video.play()
        .then(() => video.pause())
        .catch(() => {/* autoplay policy blocked — user touch will re-prime */});
    video.addEventListener("loadeddata", prime, { once: true });
    window.addEventListener("touchstart", prime, { once: true, passive: true });

    // ── Core seek loop ────────────────────────────────────────────────────
    let raf        = 0;
    let lastTarget = -1;    // last time (seconds) we issued a seek command
    let pendingSrc = -1;    // time we want to seek to, held while .seeking=true

    const seek = (t) => {
      if ("fastSeek" in video) {
        video.fastSeek(t);            // Safari: frame-accurate with g=1
      } else {
        video.currentTime = t;        // Chrome / Firefox
      }
    };

    const tick = () => {
      raf = requestAnimationFrame(tick);

      const dur = video.duration;
      if (!dur || !Number.isFinite(dur)) return;

      // ── Read scroll progress (fresh every frame) ──────────────────────
      const max = section.offsetHeight - window.innerHeight;
      const p   = max > 0
        ? clamp(-section.getBoundingClientRect().top / max, 0, 1)
        : 0;

      section.style.setProperty("--p", p.toFixed(5));
      onProgress?.(p);

      if (reduced) {
        // Snap directly, no loop needed
        video.currentTime = clamp(p * dur, 0, dur - 0.001);
        return;
      }

      const target = clamp(p * dur, 0, dur - 0.001);
      pendingSrc   = target;              // always store the freshest target

      if (video.seeking) return;          // decoder still busy — wait

      const delta = Math.abs(pendingSrc - lastTarget);
      if (delta < 1 / 24) return;        // sub-frame change — not worth seeking

      lastTarget = pendingSrc;
      seek(pendingSrc);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      video.removeEventListener("loadeddata", prime);
      window.removeEventListener("touchstart", prime);
    };
  }, [sectionRef, videoRef, onProgress]);
}
