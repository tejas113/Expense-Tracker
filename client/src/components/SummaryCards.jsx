import { useEffect, useState } from 'react'
import axios from 'axios'

export default function SummaryCards() {
  const [summary, setSummary] = useState([])

  useEffect(() => {
    axios.get('/api/expenses/summary').then(res => setSummary(res.data))
  }, [])

  return (
    <div className="summary-cards">
      {summary.map(item => (
        <div key={item.category} className="summary-card">
          <div className="label">{item.category}</div>
          <div className="total">${Number(item.total).toFixed(2)}</div>
        </div>
      ))}
    </div>
  )
}
