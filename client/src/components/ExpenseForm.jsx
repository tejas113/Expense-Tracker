import { useState } from 'react'
import axios from 'axios'

const CATEGORIES = ['food', 'transport', 'utilities', 'entertainment', 'other']

export default function ExpenseForm({ onExpenseAdded }) {
  const [form, setForm] = useState({ amount: '', category: '', date: '', note: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSuccess(false)
    try {
      await axios.post('/api/expenses', { ...form, amount: Number(form.amount) })
      setSuccess(true)
      setForm({ amount: '', category: '', date: '', note: '' })
      onExpenseAdded()
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong')
    }
  }

  return (
    <div className="expense-form">
      <h2>Add Expense</h2>
      {success && <p className="success-msg">Expense added!</p>}
      {error && <p className="error-msg">{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <input name="amount" type="number" placeholder="Amount" value={form.amount} onChange={handleChange} required />
          <select name="category" value={form.category} onChange={handleChange} required>
            <option value="">Select category</option>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <input name="date" type="date" value={form.date} onChange={handleChange} required />
        </div>
        <div className="form-row">
          <textarea name="note" placeholder="Note (optional)" value={form.note} onChange={handleChange} />
        </div>
        <button type="submit">Add Expense</button>
      </form>
    </div>
  )
}
