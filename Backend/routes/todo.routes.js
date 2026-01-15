import express from "express";
import todo from "../models/Todo.js";

const router = express.Router();

/**
 * @route   GET /api/todos
 * @desc    Get all todos
 */
router.get("/", async (req, res) => {
  try {
    const todos = await todo.find().sort({ createdAt: -1 });
    res.status(200).json(todos);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch todos" });
  }
});

/**
 * @route   GET /api/todos/:id
 * @desc    Get single todo
 */
router.get("/:id", async (req, res) => {
  try {
    const toDo = await todo.findById(req.params.id);

    if (!toDo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.status(200).json(toDo);
  } catch (error) {
    res.status(400).json({ message: "Invalid todo id" });
  }
});

/**
 * @route   POST /api/todos
 * @desc    Create todo
 */
router.post("/", async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    const toDo = await todo.create({ title, description });
    res.status(201).json(toDo);
  } catch (error) {
    console.error("CREATE TODO ERROR:", error);
    res.status(500).json({ message: error.message || "Failed to create todo" });
  }
});

/**
 * @route   PUT /api/todos/:id
 * @desc    Update todo
 */
router.put("/:id", async (req, res) => {
  try {
    const { title, description } = req.body;

    const updatedTodo = await todo.findByIdAndUpdate(
      req.params.id,
      { title, description },
      { new: true, runValidators: true }
    );

    if (!updatedTodo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.status(200).json(updatedTodo);
  } catch (error) {
    res.status(400).json({ message: "Failed to update todo" });
  }
});

/**
 * @route   DELETE /api/todos/:id
 * @desc    Delete todo
 */
router.delete("/:id", async (req, res) => {
  try {
    const deletedTodo = await todo.findByIdAndDelete(req.params.id);

    if (!deletedTodo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.status(200).json({ message: "Todo deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: "Failed to delete todo" });
  }
});

export default router;
