const express = require('express');
const cors = require('cors');
const todoRoutes = require('./routers/todo.routers');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.use('/api', todoRoutes);

module.exports = app;
