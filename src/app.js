import express from "express";
import { randomUUID } from "node:crypto";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

const tasks = [];

function validateTask(body) {
  const title = body?.title;
  const minutes = body?.minutes;
  const errors = [];

  if (typeof title !== "string" || title.trim().length === 0) {
    errors.push("title must be a non-empty string");
  }
  if (!Number.isInteger(minutes) || minutes <= 0) {
    errors.push("minutes must be a positive integer");
  }
  return errors;
}

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/tasks", (req, res) => {
  res.json({ tasks });
});

app.post("/tasks", (req, res) => {
  const errors = validateTask(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ error: "Invalid task", details: errors });
  }

  const task = {
    id: randomUUID(),
    title: req.body.title.trim(),
    minutes: req.body.minutes,
    done: false,
  };
  tasks.push(task);
  return res.status(201).json(task);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
