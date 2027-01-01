// Today's date in Nepal, written like 2027-01-31.
export function today() {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kathmandu' })
}

// A date from the database, written in the same way, so the two can be compared.
export const dateText = (date) => date.toISOString().slice(0, 10)