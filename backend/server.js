import express from "express";
import cors from "cors";
import { questions } from './questions.js';

const app = express();
app.use(cors());
app.use(express.json());

// Utility: shallow shuffle
function shuffle(array) {
  const a = array.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// GET /api/questions — supports optional query params: limit, category, difficulty
app.get("/api/questions", (req, res) => {
  const { limit, category, difficulty } = req.query;
  let results = questions; // use lowercase 'questions' here

  if (category) {
    results = results.filter(
      q => q.category.toLowerCase() === String(category).toLowerCase()
    );
  }
  if (difficulty) {
    results = results.filter(
      q => q.difficulty.toLowerCase() === String(difficulty).toLowerCase()
    );
  }

  results = shuffle(results);
  if (limit) {
    const n = Math.max(
      1,
      Math.min(parseInt(limit, 10) || results.length, results.length)
    );
    results = results.slice(0, n);
  }

  // For demo, returning answers too
  res.json(results);
});

// POST /api/verify — verify one answer (returns correct: true/false)
app.post("/api/verify", (req, res) => {
  const { id, choice } = req.body || {};
  const q = questions.find(q => q.id === id); // use lowercase 'questions'
  if (!q) return res.status(404).json({ error: "Question not found" });
  return res.json({ correct: q.answer === choice, answer: q.answer });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});
