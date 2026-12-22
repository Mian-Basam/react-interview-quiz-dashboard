export default function AnswerEditor({ question, selected, onSelect }) {
  if (!question) return null;

  return (
    <div className="options">
      {question.options.map((opt, i) => (
        <label key={i} className={`option ${selected === i ? "selected" : ""}`}>
          <input
            type="radio"
            name={`question-${question.id}`}
            checked={selected === i}
            onChange={() => onSelect(i)}
          />
          <span>{opt}</span>
        </label>
      ))}
    </div>
  );
}