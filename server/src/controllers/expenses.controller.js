const pool = require('../db');

const VALID_CATEGORIES = ['food', 'transport', 'utilities', 'entertainment', 'other'];

function validateExpense({ amount, category, date }) {
  if (amount === undefined || amount === null || isNaN(amount) || Number(amount) <= 0) {
    return 'amount must be a positive number';
  }
  if (!category || !VALID_CATEGORIES.includes(category)) {
    return `category must be one of: ${VALID_CATEGORIES.join(', ')}`;
  }
  if (!date) {
    return 'date is required';
  }
  return null;
}

async function getAllExpenses(req, res, next) {
  try {
    const { category, from, to } = req.query;
    const conditions = [];
    const values = [];

    if (category) {
      values.push(category);
      conditions.push(`category = $${values.length}`);
    }
    if (from) {
      values.push(from);
      conditions.push(`date >= $${values.length}`);
    }
    if (to) {
      values.push(to);
      conditions.push(`date <= $${values.length}`);
    }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const result = await pool.query(
      `SELECT * FROM expenses ${where} ORDER BY date DESC`,
      values
    );
    res.status(200).json(result.rows);
  } catch (err) {
    next(err);
  }
}

async function getSummary(req, res, next) {
  try {
    const result = await pool.query(
      `SELECT category, SUM(amount) AS total FROM expenses GROUP BY category`
    );

    const totals = Object.fromEntries(result.rows.map(r => [r.category, r.total]));
    const summary = VALID_CATEGORIES.map(cat => ({
      category: cat,
      total: totals[cat] ?? '0.00',
    }));

    res.status(200).json(summary);
  } catch (err) {
    next(err);
  }
}

async function createExpense(req, res, next) {
  try {
    const { amount, category, note, date } = req.body;
    const error = validateExpense({ amount, category, date });
    if (error) return res.status(400).json({ error });

    const result = await pool.query(
      `INSERT INTO expenses (amount, category, note, date)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [amount, category, note || null, date]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
}

async function updateExpense(req, res, next) {
  try {
    const { id } = req.params;
    const { amount, category, note, date } = req.body;

    const existing = await pool.query('SELECT * FROM expenses WHERE id = $1', [id]);
    if (existing.rows.length === 0) {
      return res.status(404).json({ error: 'Expense not found' });
    }

    const merged = {
      amount: amount ?? existing.rows[0].amount,
      category: category ?? existing.rows[0].category,
      date: date ?? existing.rows[0].date,
    };

    const error = validateExpense(merged);
    if (error) return res.status(400).json({ error });

    const result = await pool.query(
      `UPDATE expenses SET amount = $1, category = $2, note = $3, date = $4
       WHERE id = $5 RETURNING *`,
      [merged.amount, merged.category, note ?? existing.rows[0].note, merged.date, id]
    );
    res.status(200).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
}

async function deleteExpense(req, res, next) {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'DELETE FROM expenses WHERE id = $1 RETURNING *',
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Expense not found' });
    }
    res.status(200).json({ message: 'Expense deleted' });
  } catch (err) {
    next(err);
  }
}

module.exports = { getAllExpenses, getSummary, createExpense, updateExpense, deleteExpense };
