import { rupees } from '../services/format.js'

// Only accepted quotations are counted, because those vendors are booked.
export default function EventBudget({ budget, quoteRequests }) {
  const bookings = quoteRequests.filter(({ quotation }) => quotation?.status === 'Accepted')
  const booked = bookings.reduce((total, { quotation }) => total + quotation.amount, 0)
  const left = budget - booked

  return (
    <section className="mt-10 bg-alabaster p-6">
      <h2>Budget</h2>
      <dl className="mt-3 tabular-nums">
        {bookings.map(({ _id, vendor, quotation }) => (
          <Row key={_id} title={`${vendor.category}, ${vendor.businessName}`} value={rupees(quotation.amount)} />
        ))}
        <div className="mt-2 border-t-2 border-burgundy pt-2">
          <Row title="Booked so far" value={rupees(booked)} />
          <Row title="Your budget" value={rupees(budget)} />
          <div className="text-lg font-bold">
            <Row title={left < 0 ? 'Over your budget by' : 'Left to spend'} value={rupees(Math.abs(left))} />
          </div>
        </div>
      </dl>
    </section>
  )
}

function Row({ title, value }) {
  return (
    <div className="flex justify-between gap-6 py-1">
      <dt>{title}</dt>
      <dd className="whitespace-nowrap">{value}</dd>
    </div>
  )
}