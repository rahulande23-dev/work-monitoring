import { useEffect, useRef } from "react";

const AUTO_LOGOUT_TIME = 2 * 60 * 1000;

export default function useAutoLogout(onLogout) {
  const timerRef = useRef(null);

  const startTimer = () => {
    if (timerRef.current) return; // prevent duplicate timers

    timerRef.current = setTimeout(() => {
      onLogout();
    }, AUTO_LOGOUT_TIME);
  };

  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        startTimer();
      } else {
        clearTimer();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      clearTimer();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [onLogout]);
}
