import { useState } from "react";

export default function Sidebar({ setFilter }) {
  const [category, setCategory] = useState("");
  const [difficulty, setDifficulty] = useState("");

  const applyFilter = () => {
    setFilter({
      category: category || null,
      difficulty: difficulty || null
    });
  };

  return (
    <div className="sidebar">
      <h3>Filters</h3>

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="">All Categories</option>
        <option value="React">React</option>
        <option value="JavaScript">JavaScript</option>
      </select>

      <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
        <option value="">All Difficulty</option>
        <option value="Easy">Easy</option>
        <option value="Medium">Medium</option>
        <option value="Hard">Hard</option>
      </select>

      <button onClick={applyFilter}>Apply</button>
    </div>
  );
}