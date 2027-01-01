// 180000 becomes Rs 1,80,000
export const rupees = (amount) => `Rs ${amount.toLocaleString('en-IN')}`

// 2027-03-06 becomes 6 Mar 2027
export const shortDate = (date) =>
  new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })