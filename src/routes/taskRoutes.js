const express = require('express');
const { tasks, users } = require('../db/store');
const { validateTaskPayload } = require('../validation/taskValidator');

const router = express.Router();

router.get('/', (req, res) => {
  const search = (req.query.search || '').toLowerCase();
  const filteredTasks = tasks.filter((task) => !search || task.title.toLowerCase().includes(search));

  if (req.query.assigneeId) {
    const assigneeId = Number(req.query.assigneeId);
    const assigneeFilteredTasks = filteredTasks.filter((task) => task.assigneeId === assigneeId);
    return res.json({ tasks: assigneeFilteredTasks });
  }

  return res.json({ tasks: filteredTasks });
});

router.post('/', validateTaskPayload, (req, res) => {
  const task = {
    id: tasks.length + 1,
    title: req.body.title,
    completed: req.body.completed || false,
    assigneeId: req.body.assigneeId,
  };

  tasks.push(task);
  return res.status(201).json({ task });
});

router.get('/:id', (req, res) => {
  const task = tasks.find((item) => item.id === Number(req.params.id));
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  const assignee = users.find((user) => user.id === task.assigneeId);
  return res.json({ task, assignee });
});

router.patch('/:id', validateTaskPayload, (req, res) => {
  const task = tasks.find((item) => item.id === Number(req.params.id));
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  Object.assign(task, req.body);
  return res.json({ task });
});

router.delete('/:id', (req, res) => {
  const index = tasks.findIndex((item) => item.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  tasks.splice(index, 1);
  return res.json({ deleted: true });
});

module.exports = router;
