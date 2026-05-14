export default function ExpenseTable({ expenses }) {
  if (expenses.length === 0) return (
    <div className="expense-table-wrap">
      <p className="empty">No expenses found.</p>
    </div>
  )

  return (
    <div className="expense-table-wrap">
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Category</th>
            <th>Amount</th>
            <th>Note</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map(exp => (
            <tr key={exp.id}>
              <td>{new Date(exp.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</td>
              <td><span className="badge">{exp.category}</span></td>
              <td className="amount">${Number(exp.amount).toFixed(2)}</td>
              <td>{exp.note || '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
