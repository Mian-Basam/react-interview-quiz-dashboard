import { useState, useEffect } from "react";

export const useTimer = (initial = 60) => {
  const [time, setTime] = useState(initial);

  useEffect(() => {
    const id = setInterval(() => {
      setTime((t) => (t > 0 ? t - 1 : 0));
    }, 1000);

    return () => clearInterval(id);
  }, []);

  return { time };
};