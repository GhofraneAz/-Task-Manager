const express = require('express');
const cors = require('cors');
const app = express();
const port = 4000;

const tasks = {}; // Stockage temporaire en mémoire

app.use(cors());
app.use(express.static('build'));
app.use(express.json());

// Obtenir toutes les tâches
app.get('/tasks', (req, res) => {
  res.send(tasks);
});

// Ajouter une nouvelle tâche
app.post('/tasks', (req, res) => {
  const { task_id, task_name, description, dueDate, priority, completed } = req.body;

  tasks[task_id] = {
    task_name,       // Nom de la tâche
    description,     // Description de la tâche
    dueDate,         // Date limite
    priority,        // Priorité (low, medium, high)
    completed,       // Booléen : terminé ou pas
    createdAt: new Date().toISOString() // Date de création
  };

  res.send(tasks[task_id]);
});

// Supprimer une tâche
app.delete('/tasks/:id', (req, res) => {
  const task_id = req.params.id;
  delete tasks[task_id];
  res.send({});
});

// Mettre à jour une tâche (pour changer le statut par ex.)
app.put('/tasks/:id', (req, res) => {
  const task_id = req.params.id;
  if (!tasks[task_id]) {
    return res.status(404).send({ error: 'Task not found' });
  }
  tasks[task_id] = { ...tasks[task_id], ...req.body };
  res.send(tasks[task_id]);
});

app.listen(port, () => {
  console.log(`✅ Todo app listening at http://localhost:${port}`);
  console.log('GET    ---   /tasks');
  console.log('POST   ---   /tasks');
  console.log('PUT    ---   /tasks/:id');
  console.log('DELETE ---   /tasks/:id');
});
