const express = require('express');
const router = express.Router();
const {
  getAllExpenses,
  getSummary,
  createExpense,
  updateExpense,
  deleteExpense,
} = require('../controllers/expenses.controller');

router.get('/summary', getSummary);
router.get('/', getAllExpenses);
router.post('/', createExpense);
router.put('/:id', updateExpense);
router.delete('/:id', deleteExpense);

module.exports = router;
