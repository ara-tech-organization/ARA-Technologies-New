import { useEffect, useState } from "react";

// Reveals `text` one character at a time. `{ displayed, done }` -- `done`
// flips once the full string has been typed, so callers can drop a
// blinking cursor.
export function useTypewriter(text, { speed = 38, startDelay = 600 } = {}) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Resets the animation if `text`/`speed`/`startDelay` change after
    // mount, so the hook stays correct for a changing `text` prop rather
    // than appending onto a stale run.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDisplayed("");
    setDone(false);

    let index = 0;
    let intervalId;

    const startTimeoutId = setTimeout(() => {
      intervalId = setInterval(() => {
        index += 1;
        setDisplayed(text.slice(0, index));

        if (index >= text.length) {
          clearInterval(intervalId);
          setDone(true);
        }
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(startTimeoutId);
      clearInterval(intervalId);
    };
  }, [text, speed, startDelay]);

  return { displayed, done };
}
