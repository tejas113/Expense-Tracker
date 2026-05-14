const CATEGORIES = ['food', 'transport', 'utilities', 'entertainment', 'other']

export default function ExpenseFilters({ filters, onChange }) {
  function handleChange(e) {
    onChange({ ...filters, [e.target.name]: e.target.value })
  }

  return (
    <div className="filters">
      <h3>Filter</h3>
      <select name="category" value={filters.category} onChange={handleChange}>
        <option value="">All categories</option>
        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
      <input name="from" type="date" value={filters.from} onChange={handleChange} />
      <input name="to" type="date" value={filters.to} onChange={handleChange} />
      <button className="btn-secondary" onClick={() => onChange({ category: '', from: '', to: '' })}>
        Clear filters
      </button>
    </div>
  )
}
