const express = require('express');
const config = require('./config/config');
const { seedStore, getStoreSnapshot } = require('./db/store');
const { authenticateToken } = require('./middleware/auth');
const { errorHandler } = require('./middleware/errorHandler');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

app.use(express.json());
app.use((req, res, next) => {
  req.requestId = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  next();
});

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'task-api',
    version: '1.0.0',
    environment: config.environment,
    store: getStoreSnapshot(),
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/users', authenticateToken, userRoutes);
app.use('/api/tasks', authenticateToken, taskRoutes);

app.use(errorHandler);

const port = config.port;

seedStore();

app.listen(port, () => {
  console.log(`Task API listening on http://localhost:${port}`);
});
