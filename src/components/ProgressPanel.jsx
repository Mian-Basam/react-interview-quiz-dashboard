export default function ProgressPanel({ session, answers }) {
  return (
    <div className="progress">
      <p>
        Question {session.index + 1} / {session.total}
      </p>
      <p>Answered: {Object.keys(answers.answers).length}</p>
    </div>
  );
}