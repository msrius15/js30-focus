import express from "express";
import { randomUUID } from "node:crypto";

import { listTasks, createTask } from "./tasksrepo.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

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

app.get("/tasks", async (req, res) => {
  try {
    const tasks = await listTasks();
    res.json({ tasks });
  } catch (err) {
    console.error("GET /tasks failed:", err);
    res.status(500).json({ error: "Failed to laod tasks" });
  }
});

app.post("/tasks", async (req, res) => {
  const errors = validateTask(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ error: "Invalid task", details: errors });
  }
  try {
    const task = await createTask({
      title: req.body.title.trim(),
      minutes: req.body.minutes,
    });
    return res.status(201).json(task);
  } catch (err) {
    console.error("POST /tasks failed:", err);
    res.status(500).json({ error: "Failed to save task" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
