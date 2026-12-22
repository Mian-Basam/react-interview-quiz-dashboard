import { useState, useEffect } from "react";
import { getQuestions } from "../services/questionsApi";

export const useFetch = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setData(getQuestions());
      setLoading(false);
    }, 500);
  }, []);

  return { data, loading };
};