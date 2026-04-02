import { useState, useEffect, useRef } from 'react';
import type { UseCountdownReturn } from '../types';

/**
 * Starts a countdown from `seconds` whenever `active` flips to `true`.
 * The countdown resets every time `active` becomes `true`.
 *
 * @param seconds - Initial value for the countdown (default: 5)
 * @param active  - Whether the countdown should be running
 */
export function useCountdown(seconds: number = 5, active: boolean): UseCountdownReturn {
  const [remaining, setRemaining] = useState(seconds);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!active) {
      // Reset counter and stop any running interval when deactivated
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      setRemaining(seconds);
      return;
    }

    // Start fresh every time `active` becomes true
    setRemaining(seconds);

    intervalRef.current = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current!);
          intervalRef.current = null;
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [active]);

  return { remaining, isRunning: active && remaining > 0 };
}
