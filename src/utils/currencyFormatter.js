// Format balances and bet amounts using Indian rupee notation and two decimal places.
export const fmt = n =>
  '₹ ' + n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
