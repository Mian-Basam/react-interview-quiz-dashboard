import { useState } from "react";

export const useAnswers = () => {
  const [answers, setAnswers] = useState({});

  const saveAnswer = (id, optionIndex) => {
    setAnswers(prev => ({ ...prev, [id]: optionIndex }));
  };

  const getAnswer = (id) => answers[id];

  return { saveAnswer, getAnswer, answers };
};