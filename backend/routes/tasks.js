const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/tasks.json");

const getTasks = () => {
  const data = fs.readFileSync(filePath);
  return JSON.parse(data);
};

const saveTasks = (tasks) => {
  fs.writeFileSync(filePath, JSON.stringify(tasks, null, 2));
};

router.get("/", (req, res) => {
  res.json(getTasks());
});

router.post("/", (req, res) => {
  const tasks = getTasks();
  const newTask = {
    id: Date.now(),
    title: req.body.title,
    priority: req.body.title.includes("urgent") ? "high" : "normal"
  };

  tasks.push(newTask);
  saveTasks(tasks);
  res.json(newTask);
});

router.delete("/:id", (req, res) => {
  let tasks = getTasks();
  tasks = tasks.filter(t => t.id != req.params.id);
  saveTasks(tasks);
  res.json({ message: "Deleted" });
});

module.exports = router;