const express = require('express');
const app = express();
app.use(express.json());

let todos = [];

// Add Task → POST /todos
app.post('/todos', (req, res) => {
  const { id, task, status } = req.body;
  if (!id || !task || !status) {
    return res.status(400).json({ error: 'Missing fields' });
  }
  todos.push({ id, task, status });
  res.status(201).json({ message: 'Task added', todo: { id, task, status } });
});

// Get All Tasks → GET /todos
app.get('/todos', (req, res) => {
  res.json(todos);
});

// Get Task by ID → GET /todos/:id
app.get('/todos/:id', (req, res) => {
  const todo = todos.find(t => t.id === req.params.id);
  if (!todo) return res.status(404).json({ error: 'Task not found' });
  res.json(todo);
});

// Update Task → PUT /todos/:id
app.put('/todos/:id', (req, res) => {
  const todo = todos.find(t => t.id === req.params.id);
  if (!todo) return res.status(404).json({ error: 'Task not found' });

  const { task, status } = req.body;
  if (task !== undefined) todo.task = task;
  if (status !== undefined) todo.status = status;

  res.json({ message: 'Task updated', todo });
});

// Delete Task → DELETE /todos/:id
app.delete('/todos/:id', (req, res) => {
  const index = todos.findIndex(t => t.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Task not found' });
  todos.splice(index, 1);
  res.json({ message: 'Task deleted' });
});

// Filter by Status → GET /todos/status/:status
app.get('/todos/status/:status', (req, res) => {
  const status = req.params.status.toLowerCase();
  const filtered = todos.filter(t => t.status.toLowerCase() === status);
  res.json(filtered);
});

// Clear All Tasks → DELETE /todos
app.delete('/todos', (req, res) => {
  todos = [];
  res.json({ message: 'All tasks cleared' });
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Todo API running on port ${PORT}`));
