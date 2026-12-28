const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`

// '2024-04' to '2026-12' gives '2 years 8 months'. An empty end means today.
export function duration(start, end, now = new Date()) {
  const [y1, m1] = start.split('-').map(Number)
  const [y2, m2] = end ? end.split('-').map(Number) : [now.getFullYear(), now.getMonth() + 1]
  const months = Math.max(1, (y2 - y1) * 12 + (m2 - m1))
  const years = Math.floor(months / 12)
  return [years && plural(years, 'year'), months % 12 && plural(months % 12, 'month')].filter(Boolean).join(' ')
}

export function monthName(value) {
  if (!value) return 'present'
  const [y, m] = value.split('-').map(Number)
  return new Date(y, m - 1).toLocaleDateString('en', { month: 'short', year: 'numeric' })
}
