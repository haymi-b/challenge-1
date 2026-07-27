function validateTaskPayload(req, res, next) {
  const { title, assigneeId, completed } = req.body || {};

  if (typeof title !== 'string' || title.trim().length < 3) {
    return res.status(400).json({ error: 'Title must be at least 3 characters' });
  }

  if (typeof assigneeId !== 'number') {
    return res.status(400).json({ error: 'assigneeId must be a number' });
  }

  if (typeof completed !== 'boolean') {
    return res.status(400).json({ error: 'completed must be a boolean' });
  }

  next();
}

module.exports = {
  validateTaskPayload,
};
