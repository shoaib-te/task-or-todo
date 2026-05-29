const todomodel = require("../model/todo.model");

const createTodo = async (req, res) => {
  const { title, description } = req.body;
console.log(req.body);
  try {
    const newtodo = await todomodel.create({
      title,
      description,
    });
    res.status(201).json({ message: "Todo created", todo: newtodo });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const getTodos = async (req, res) => {
  try {
    const todos = await todomodel.find();
    res.status(200).json({
      message: "Todos fetched",
      todos: todos,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateTodo = async (req, res) => {
  try {
    const { title, description } = req.body;
    const todo = await todomodel.findByIdAndUpdate(
      req.params.id,
      { title, description },
      { new: true },
    );
    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    res.json(todo);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const deleteTodo = async (req, res) => {
  try {
    const todo = await todomodel.findByIdAndDelete(req.params.id);
    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    res.json({ message: "Todo deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const toggleTodo = async (req, res) => {
  try {
    const todo = await todomodel.findByIdAndUpdate(req.params.id);
    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    todo.completed = !todo.completed;
    await todo.save();
    res.json({ message: "Todo updated", todo });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  createTodo,
  getTodos,
  updateTodo,
  deleteTodo,
  toggleTodo,
};
