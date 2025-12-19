// movie-backend/server.js
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());

app.get('/data', (req, res) => {
  res.json([
    { id: 1, name: 'Inception', year: 2010 },
    { id: 2, name: 'Interstellar', year: 2014 }
  ]);
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
