import { useState } from "react";
import Sidebar from "./components/Sidebar";
import { useFetch } from "./hooks/useFetch";
import { useInterviewSession } from "./hooks/useInterviewSession";
import { useAnswers } from "./hooks/useAnswers";
import { useTimer } from "./hooks/useTimer";

import QuestionCard from "./components/QuestionCard";
import AnswerEditor from "./components/AnswerEditor";
import Timer from "./components/Timer";
import ProgressPanel from "./components/ProgressPanel";

import "./App.css";

export default function App() {
  const { data: questions, loading } = useFetch();
  const [filter, setFilter] = useState({});
  const [submitted, setSubmitted] = useState(false); // ✅ NEW

  const filteredQuestions = questions.filter((q) => {
    return (
      (!filter.category || q.category === filter.category) &&
      (!filter.difficulty || q.difficulty === filter.difficulty)
    );
  });

  const session = useInterviewSession(filteredQuestions);
  const answers = useAnswers();
  const timer = useTimer(60);

  // ✅ Score calculation
  const score = Object.entries(answers.answers).reduce((acc, [id, ans]) => {
    const q = questions.find((q) => q.id == id);
    return acc + (q && q.correct === ans ? 1 : 0);
  }, 0);

  if (loading) return <div>Loading...</div>;

  const current = session.currentQuestion;

  // ✅ No questions case
  if (!current) {
    return <div>No questions found for selected filters</div>;
  }

  // ✅ Result screen
  if (submitted) {
    return (
      <div className="result">
        <h2>Quiz Completed 🎉</h2>
        <p>
          You got <strong>{score}</strong> out of{" "}
          <strong>{filteredQuestions.length}</strong>
        </p>

        <button onClick={() => window.location.reload()}>
          Restart Quiz
        </button>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <Sidebar setFilter={setFilter} />

      <div className="main">
        <ProgressPanel session={session} answers={answers} />
        <Timer time={timer.time} />

        <QuestionCard question={current} />

        <AnswerEditor
          question={current}
          selected={answers.getAnswer(current.id)}
          onSelect={(i) => answers.saveAnswer(current.id, i)}
        />

        <div className="controls">
          <button onClick={session.prev}>Prev</button>
          <button onClick={session.next}>Next</button>

          {/* ✅ Submit button */}
          <button onClick={() => setSubmitted(true)}>Submit</button>
        </div>
      </div>
    </div>
  );
}