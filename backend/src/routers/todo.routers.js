const {
    createTodo,
    getTodos,
    updateTodo,
    deleteTodo,
    toggleTodo
} = require('../controllers/todo.controllers');
const express = require('express');
const router = express.Router();

router.post('/todos', createTodo);
router.get('/todos', getTodos);
router.patch('/todos/:id', updateTodo);
router.delete('/todos/:id', deleteTodo);
router.patch('/todos/:id/toggle', toggleTodo);

module.exports = router;
