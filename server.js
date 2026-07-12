import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { solveProblem } from "./solve.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/solve", async (req, res) => {
  const { problem } = req.body ?? {};

  if (typeof problem !== "string" || problem.trim().length === 0) {
    return res.status(400).json({ error: "Please provide a non-empty math problem." });
  }

  try {
    const result = await solveProblem(problem.trim());
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(502).json({ error: "Failed to solve the problem. Please try again." });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Calc server running at http://localhost:${PORT}`);
});
