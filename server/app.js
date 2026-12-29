const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Todo = require("./todo");

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.get("/api/todos", async (req, res) => {
  res.json(await Todo.find().sort({ createdAt: -1 }));
});

app.post("/api/todos", async (req, res) => {
  const title = typeof req.body?.title === "string" ? req.body.title.trim() : "";
  if (!title) return res.status(400).json({ error: "title is required" });
  res.status(201).json(await Todo.create({ title }));
});

app.param("id", (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) return res.status(400).json({ error: "invalid id" });
  next();
});

app.patch("/api/todos/:id", async (req, res) => {
  const todo = await Todo.findByIdAndUpdate(
    req.params.id, { done: Boolean(req.body?.done) }, { returnDocument: "after" });
  if (!todo) return res.status(404).json({ error: "not found" });
  res.json(todo);
});

app.delete("/api/todos/:id", async (req, res) => {
  const todo = await Todo.findByIdAndDelete(req.params.id);
  if (!todo) return res.status(404).json({ error: "not found" });
  res.status(204).end();
});

module.exports = app;
