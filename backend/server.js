const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Connexion à MongoDB
mongoose.connect('mongodb://localhost:27017/todoApp')
  .then(() => console.log('MongoDB connecté'))
  .catch(err => console.log('Erreur de connexion :', err));

// Modèle Task
const Task = require('./models/Task');

// ----- ROUTES ----- //

// GET : toutes les tâches
app.get('/tasks', async (req, res) => {
  try {
    const tasks = await Task.find();
    res.send(tasks);
  } catch (err) {
    console.log("Erreur GET /tasks :", err);
    res.status(500).send({ error: err.message });
  }
});

// POST : ajouter une tâche
app.post('/tasks', async (req, res) => {
  try {
    const newTask = new Task({ title: req.body.title });
    await newTask.save();
    res.send(newTask);
  } catch (err) {
    console.log("Erreur POST /tasks :", err);
    res.status(500).send({ error: err.message });
  }
});

// PATCH : mettre à jour statut (terminée)
app.patch('/tasks/:id', async (req, res) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      { completed: req.body.completed },
      { new: true }
    );
    res.send(updatedTask);
  } catch (err) {
    console.log("Erreur PATCH /tasks/:id :", err);
    res.status(500).send({ error: err.message });
  }
});

// DELETE : supprimer tâche
app.delete('/tasks/:id', async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.send({ message: "Tâche supprimée" });
  } catch (err) {
    console.log("Erreur DELETE /tasks/:id :", err);
    res.status(500).send({ error: err.message });
  }
});

app.listen(5000, () => console.log('Serveur backend sur port 5000'));