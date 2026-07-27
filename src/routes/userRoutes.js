const express = require('express');
const { users } = require('../db/store');

const router = express.Router();

router.get('/me', (req, res) => {
  const user = users.find((item) => item.id === req.user.id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  const assignedTasks = tasks.filter((task) => task.assigneeId === user.id);
  return res.json({ user: { ...user, taskCount: assignedTasks.length, assignedTaskTitles: assignedTasks.map((task) => task.title) } });
});

router.get('/', (req, res) => {
  return res.json({ users });
});

module.exports = router;
