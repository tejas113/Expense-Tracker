import { useEffect, useState } from 'react'
import axios from 'axios'
import ExpenseForm from './components/ExpenseForm'
import ExpenseFilters from './components/ExpenseFilters'
import ExpenseTable from './components/ExpenseTable'
import SummaryCards from './components/SummaryCards'
import './App.css'

export default function App() {
  const [expenses, setExpenses] = useState([])
  const [filters, setFilters] = useState({ category: '', from: '', to: '' })

  async function fetchExpenses() {
    const params = {}
    if (filters.category) params.category = filters.category
    if (filters.from) params.from = filters.from
    if (filters.to) params.to = filters.to
    const res = await axios.get('/api/expenses', { params })
    setExpenses(res.data)
  }

  useEffect(() => { fetchExpenses() }, [filters])

  return (
    <div className="app">
      <h1>Expense Tracker</h1>
      <SummaryCards />
      <ExpenseForm onExpenseAdded={fetchExpenses} />
      <ExpenseFilters filters={filters} onChange={setFilters} />
      <ExpenseTable expenses={expenses} />
    </div>
  )
}
