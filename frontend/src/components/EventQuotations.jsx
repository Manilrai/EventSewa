import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../services/api.js'
import { rupees } from '../services/format.js'

const linkButton = 'cursor-pointer font-semibold text-burgundy underline'

// Puts the same service together, with the lowest price first, so they are easy to compare.
// A request without a price gets a very large number, so it comes last.
function sortForComparing(quoteRequests) {
  return [...quoteRequests].sort(
    (a, b) =>
      a.vendor.category.localeCompare(b.vendor.category) ||
      (a.quotation?.amount ?? 1e12) - (b.quotation?.amount ?? 1e12),
  )
}

// The quotation part of the event page. setEvent updates the event page after the event is confirmed.
// The list is kept in the event page, because the budget and the tasks use it too.
export default function EventQuotations({ event, setEvent, quoteRequests, setQuoteRequests, canChange }) {
  const [message, setMessage] = useState('Loading quotations...')
  const address = `/events/${event._id}/quote-requests`

  // It loads again when the event status changes, because cancelling an event also cancels its requests.
  useEffect(() => {
    api
      .get(address)
      .then((response) => {
        setQuoteRequests(sortForComparing(response.data.quoteRequests))
        setMessage('')
      })
      .catch(() => setMessage('The quotations could not be loaded.'))
  }, [address, event.status, setQuoteRequests])

  // Does one action, then loads the list again so the page shows the new status.
  async function run(question, action) {
    if (!window.confirm(question)) return
    try {
      await action()
      setMessage('')
    } catch (error) {
      setMessage(error.response?.data?.message ?? 'That did not work. Check that the backend is running.')
    }
    const response = await api.get(address).catch(() => null)
    if (response) setQuoteRequests(sortForComparing(response.data.quoteRequests))
  }

  const cancelRequest = (id) => run('Cancel this request?', () => api.post(`/quote-requests/${id}/cancel`))
  const accept = (id) =>
    run('Accept this quotation? The vendor is then booked.', () => api.patch(`/quotations/${id}`, { decision: 'Accepted' }))
  const reject = (id) =>
    run('Reject this quotation? You cannot undo this.', () => api.patch(`/quotations/${id}`, { decision: 'Rejected' }))
  const confirmEvent = () =>
    run('Confirm this event?', async () => {
      const response = await api.post(`/events/${event._id}/confirm`)
      setEvent(response.data.event)
    })

  const hasBooking = quoteRequests.some(({ quotation }) => quotation?.status === 'Accepted')

  return (
    <section className="mt-10">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6">
        <h2>Quotations</h2>
        {canChange && <Link to="/vendors" className="font-semibold text-burgundy underline">Find vendors</Link>}
      </div>

      {message && <p role="alert" className="mt-3 font-semibold">{message}</p>}
      {!message && quoteRequests.length === 0 && <p className="mt-3">You have not asked any vendor yet.</p>}

      <ul className="mt-3">
        {quoteRequests.map(({ _id, vendor, requirements, status, quotation }) => (
          <li key={_id} className="grid gap-x-6 gap-y-2 border-t border-espresso/15 py-4 sm:grid-cols-[1fr_auto]">
            <div>
              <p className="text-lg font-semibold">{vendor.businessName}</p>
              <p>{vendor.category} in {vendor.serviceArea}</p>
              {requirements && <p className="mt-1 wrap-anywhere">You asked: {requirements}</p>}
              {quotation?.details && <p className="mt-1">They offer: {quotation.details}</p>}
            </div>
            <div className="sm:text-right">
              {quotation && <p className="text-lg font-semibold tabular-nums">{rupees(quotation.amount)}</p>}
              <p>{statusText(status, quotation)}</p>
              {canChange && status === 'Pending' && (
                <button onClick={() => cancelRequest(_id)} className={linkButton}>Cancel request</button>
              )}
              {canChange && quotation?.status === 'Submitted' && (
                <p className="flex gap-5 sm:justify-end">
                  <button onClick={() => accept(quotation._id)} className={linkButton}>Accept</button>
                  <button onClick={() => reject(quotation._id)} className={linkButton}>Reject</button>
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>

      {event.status === 'Planning' && hasBooking && (
        <div className="mt-2 bg-alabaster p-5">
          <p className="mb-3">Confirm the event when you have booked every vendor you need.</p>
          <button onClick={confirmEvent} className="button">Confirm event</button>
        </div>
      )}
    </section>
  )
}

function statusText(status, quotation) {
  if (status === 'Pending') return 'Waiting for a reply'
  if (status === 'Cancelled') return 'Request cancelled'
  if (quotation?.status === 'Accepted') return 'Booked'
  if (quotation?.status === 'Rejected') return 'Rejected'
  return 'Waiting for you'
}