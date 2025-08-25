import React, { useState, useEffect } from "react";
import { Header, Filters, cleanFilters } from "./HeaderFilters.jsx";

function App() {
  const [questions, setQuestions] = useState([]);
  const [score, setScore] = useState(0);
  const [current, setCurrent] = useState(0);
  const [filters, setFilters] = useState({ category: "", difficulty: "" });
  const [answered, setAnswered] = useState(false);

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = () => {
    fetch("http://localhost:5000/api/questions")
      .then((res) => res.json())
      .then((data) => setQuestions(data))
      .catch((err) => console.error("Failed to fetch questions:", err));
  };

  const handleAnswer = (answer) => {
    if (answered) return; // prevent multiple clicks
    setAnswered(true);
    if (answer === questions[current].answer) {
      setScore(score + 1);
    }
    // Move to next question after a short delay
    setTimeout(() => {
      setCurrent(current + 1);
      setAnswered(false);
      window.scrollTo(0, 0); // scroll to top
    }, 500);
  };

  const handleRestart = () => {
    setScore(0);
    setCurrent(0);
    setFilters({ category: "", difficulty: "" });
    fetchQuestions();
  };

  const handleApplyFilters = () => {
    const cleaned = cleanFilters(filters);
    fetch("http://localhost:5000/api/questions")
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.filter((q) => {
          if (cleaned.category && q.category !== cleaned.category) return false;
          if (cleaned.difficulty && q.difficulty !== cleaned.difficulty) return false;
          return true;
        });
        setQuestions(filtered);
        setCurrent(0);
        setScore(0);
      });
  };

  if (questions.length === 0)
    return <p style={{ textAlign: "center", marginTop: 50 }}>Loading questions...</p>;

  if (current >= questions.length)
    return (
      <div style={{ textAlign: "center", marginTop: 50 }}>
        <Header score={score} total={questions.length} onRestart={handleRestart} />
        <h1>Quiz Finished!</h1>
        <p>
          Your score: {score} / {questions.length}
        </p>
      </div>
    );

  return (
    <div style={{ maxWidth: 720, margin: "20px auto", textAlign: "center" }}>
      <Header score={score} total={questions.length} onRestart={handleRestart} />
      <Filters filters={filters} setFilters={setFilters} onApply={handleApplyFilters} />
      <h2>{questions[current].question}</h2>
      <div style={{ marginTop: 20 }}>
        {questions[current].options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleAnswer(opt)}
            disabled={answered}
            style={{
              margin: 5,
              padding: "10px 15px",
              borderRadius: 6,
              border: "1px solid #111827",
              background: answered
                ? opt === questions[current].answer
                  ? "green"
                  : "#ccc"
                : "#111827",
              color: "white",
              cursor: answered ? "default" : "pointer",
              minWidth: 120,
            }}
          >
            {opt}
          </button>
        ))}
      </div>
      <p style={{ marginTop: 20 }}>
        Question {current + 1} of {questions.length}
      </p>
    </div>
  );
}

export default App;

