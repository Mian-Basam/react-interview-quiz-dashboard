export default function QuestionCard({ question }) {
  if (!question) return null;

  return (
    <div className="card">
      <h2>{question.title}</h2>
      <p>{question.description}</p>
      <small>
        {question.category} • {question.difficulty}
      </small>
    </div>
  );
}