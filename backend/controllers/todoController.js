const Todo = require('../models/Todo');

const createTodo = async (req, res) => {
  try {
    const { title } = req.body;
    const userId = req.user.userId;

    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }

    const todo = new Todo({
      title,
      userId,
    });

    await todo.save();

    res.status(201).json({
      message: 'Todo created successfully',
      todo,
    });
  } catch (error) {
    console.error('Create todo error:', error);
    res.status(500).json({ error: 'Server error during todo creation' });
  }
};

const getTodos = async (req, res) => {
  try {
    const userId = req.user.userId;
    const todos = await Todo.find({ userId }).sort({ createdAt: -1 });

    res.json({ todos });
  } catch (error) {
    console.error('Get todos error:', error);
    res.status(500).json({ error: 'Server error while fetching todos' });
  }
};

const updateTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, status } = req.body;
    const userId = req.user.userId;

    const todo = await Todo.findOne({ _id: id, userId });

    if (!todo) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    if (title) todo.title = title;
    if (status) todo.status = status;

    await todo.save();

    res.json({
      message: 'Todo updated successfully',
      todo,
    });
  } catch (error) {
    console.error('Update todo error:', error);
    res.status(500).json({ error: 'Server error during todo update' });
  }
};

const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    const todo = await Todo.findOneAndDelete({ _id: id, userId });

    if (!todo) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    res.json({ message: 'Todo deleted successfully' });
  } catch (error) {
    console.error('Delete todo error:', error);
    res.status(500).json({ error: 'Server error during todo deletion' });
  }
};

module.exports = {
  createTodo,
  getTodos,
  updateTodo,
  deleteTodo,
};
