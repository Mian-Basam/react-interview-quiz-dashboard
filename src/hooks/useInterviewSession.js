import { useState, useEffect, useRef } from "react";

export const useInterviewSession = (questions = []) => {
  const [index, setIndex] = useState(0);

  const prevLength = useRef(questions.length);

  useEffect(() => {
    // Only reset when question list size actually changes
    if (questions.length !== prevLength.current) {
      setIndex(0);
      prevLength.current = questions.length;
    }
  }, [questions]);

  const next = () => {
    setIndex((i) => {
      const nextIndex = Math.min(i + 1, questions.length - 1);
      console.log("NEXT:", i, "→", nextIndex); // debug
      return nextIndex;
    });
  };

  const prev = () => {
    setIndex((i) => {
      const prevIndex = Math.max(i - 1, 0);
      console.log("PREV:", i, "→", prevIndex); // debug
      return prevIndex;
    });
  };

  return {
    currentQuestion: questions[index],
    index,
    next,
    prev,
    total: questions.length
  };
};