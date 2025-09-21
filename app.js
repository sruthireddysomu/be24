const express = require('express');
const app = express();
app.use(express.json());

let students = [];

// Add Student → POST /students
app.post('/students', (req, res) => {
  const { id, name, grade } = req.body;
  if (!id || !name || grade === undefined) {
    return res.status(400).json({ error: 'Missing fields' });
  }
  students.push({ id, name, grade });
  res.status(201).json({ message: 'Student added', student: { id, name, grade } });
});

// Get All Students → GET /students
app.get('/students', (req, res) => {
  res.json(students);
});

// Get Student by ID → GET /students/:id
app.get('/students/:id', (req, res) => {
  const student = students.find(s => s.id === req.params.id);
  if (!student) return res.status(404).json({ error: 'Student not found' });
  res.json(student);
});

// Update Student Grade → PUT /students/:id
app.put('/students/:id', (req, res) => {
  const student = students.find(s => s.id === req.params.id);
  if (!student) return res.status(404).json({ error: 'Student not found' });
  student.grade = req.body.grade;
  res.json({ message: 'Grade updated', student });
});

// Delete Student by ID → DELETE /students/:id
app.delete('/students/:id', (req, res) => {
  const index = students.findIndex(s => s.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Student not found' });
  students.splice(index, 1);
  res.json({ message: 'Student deleted' });
});

// Search by Name → GET /students/search/:name
app.get('/students/search/:name', (req, res) => {
  const name = req.params.name.toLowerCase();
  const result = students.filter(s => s.name.toLowerCase().includes(name));
  res.json(result);
});

// Class Strength → GET /students/count
app.get('/students/count', (req, res) => {
  res.json({ count: students.length });
});

// Pass/Fail Check → GET /students/passfail/:id
app.get('/students/passfail/:id', (req, res) => {
  const student = students.find(s => s.id === req.params.id);
  if (!student) return res.status(404).json({ error: 'Student not found' });
  const status = student.grade >= 40 ? 'Pass' : 'Fail';
  res.json({ id: student.id, name: student.name, grade: student.grade, status });
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
