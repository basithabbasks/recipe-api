// server.js
const express = require('express');
const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.send('Welcome to Recipe API');
});

app.post('/api/recipes', (req, res) => {
  const recipe = req.body;
  res.json({ message: 'Recipe added successfully', recipe });
});

// Start the server
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
