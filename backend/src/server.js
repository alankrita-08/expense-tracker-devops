const express = require('express');
const client = require('prom-client');
const { pool, initDb } = require('./db');

const app = express();
const port = Number(process.env.PORT || 3000);

client.collectDefaultMetrics();
const httpDuration = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'status_code'],
});

app.use(express.json());

app.use((req, res, next) => {
  const end = httpDuration.startTimer();
  res.on('finish', () => {
    end({ method: req.method, route: req.path, status_code: res.statusCode });
  });
  next();
});

app.get('/healthz', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.status(200).json({ status: 'ok' });
  } catch {
    res.status(500).json({ status: 'db_error' });
  }
});

app.get('/metrics', async (_req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
});

app.get('/api/expenses', async (_req, res) => {
  const { rows } = await pool.query('SELECT * FROM expenses ORDER BY id DESC');
  res.json(rows);
});

app.post('/api/expenses', async (req, res) => {
  const { title, category, amount } = req.body;
  if (!title || !category || Number.isNaN(Number(amount))) {
    return res.status(400).json({ error: 'Invalid payload' });
  }
  const { rows } = await pool.query(
    'INSERT INTO expenses (title, category, amount) VALUES ($1, $2, $3) RETURNING *',
    [title, category, Number(amount)]
  );
  res.status(201).json(rows[0]);
});

initDb()
  .then(() => app.listen(port, () => console.log(`Backend listening on ${port}`)))
  .catch((err) => {
    console.error('DB init failed:', err);
    process.exit(1);
  });
