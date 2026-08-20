import { useEffect, useRef } from "react";
import heroVideoSrc from "./HeroVideo.mp4";

// Horizontal mouse movement scrubs the video like a timeline instead of it
// playing on its own -- listens on the whole window, not just this
// element, so the effect still tracks the pointer while it's over the
// content column. `targetTime` (not `video.currentTime`) is the running
// accumulator for where the pointer wants the video to be -- reading off
// `currentTime` directly would be stale mid-seek and make fast mouse
// movement feel laggy. `onSeeked` re-issues the seek only if `targetTime`
// moved again while the browser was still processing the last one, which
// keeps rapid mousemove events from flooding the video element with seeks.
// >1 so a full mouse sweep doesn't just approach the end of the video --
// it comfortably reaches it (and the full start) well before the pointer
// hits the window edge.
const SENSITIVITY = 1.4;

export function HeroVideo({ className }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    let prevX = window.innerWidth / 2;
    let targetTime = 0;
    let seeking = false;

    const seekTo = (time) => {
      seeking = true;
      video.currentTime = time;
    };

    const handleMouseMove = (e) => {
      const currentX = e.clientX;
      const delta = currentX - prevX;
      prevX = currentX;

      const duration = video.duration;
      if (!duration || Number.isNaN(duration)) return;

      const offset = (delta / window.innerWidth) * SENSITIVITY * duration;
      targetTime = Math.min(Math.max(targetTime + offset, 0), duration);

      if (!seeking) seekTo(targetTime);
    };

    const handleSeeked = () => {
      seeking = false;
      if (Math.abs(targetTime - video.currentTime) > 0.001) seekTo(targetTime);
    };

    window.addEventListener("mousemove", handleMouseMove);
    video.addEventListener("seeked", handleSeeked);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      video.removeEventListener("seeked", handleSeeked);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      className={className}
      src={heroVideoSrc}
      muted
      playsInline
      preload="auto"
      aria-hidden="true"
    />
  );
}
