import express from "express";

import { createUserClient, listTasks, createTask } from "./tasksrepo.js";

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

async function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7).trim() : null;

  if (!token) {
    return res.status(401).json({ error: "Missing beared token" });
  }

  const supabase = createUserClient(token);
  const { data, error } = await supabase.auth.getUser();

  if (error || !data?.user) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }

  req.token = token;
  req.user = data.user;
  next();
}

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/tasks", requireAuth, async (req, res) => {
  try {
    const tasks = await listTasks(req.token);
    res.json({ tasks });
  } catch (err) {
    console.error("GET /tasks failed:", err);
    res.status(500).json({ error: "Failed to laod tasks" });
  }
});

app.post("/tasks", requireAuth, async (req, res) => {
  const errors = validateTask(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ error: "Invalid task", details: errors });
  }
  try {
    const task = await createTask(req.token, {
      userId: req.user.id,
      projectId: req.body.project_id.trim(),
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
