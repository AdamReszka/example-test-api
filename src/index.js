const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// GET /health — confirms the server is running
app.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// POST /echo — returns the request body as-is
app.post('/echo', (req, res) => {
  const body = req.body;

  if (!body || Object.keys(body).length === 0) {
    return res.status(400).json({ error: 'Request body must be a non-empty JSON object.' });
  }

  res.status(200).json({
    received: body,
    timestamp: new Date().toISOString(),
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
