import { useRef } from "react";

export const useAutoSave = (callback, delay = 500) => {
  const timerRef = useRef(null);

  const trigger = (value) => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      callback(value);
    }, delay);
  };

  return trigger;
};