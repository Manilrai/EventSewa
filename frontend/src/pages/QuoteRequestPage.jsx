import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import SelectField from '../components/SelectField.jsx'
import { api } from '../services/api.js'
import { shortDate } from '../services/format.js'

export default function QuoteRequestPage() {
  const { vendorId } = useParams()
  const navigate = useNavigate()
  const [vendor, setVendor] = useState(null)
  const [events, setEvents] = useState([])
  const [message, setMessage] = useState('')

  useEffect(() => {
    // Get the vendor and the organiser's events at the same time.
    Promise.all([api.get(`/vendors/${vendorId}`), api.get('/events')])
      .then(([vendorResponse, eventsResponse]) => {
        setVendor(vendorResponse.data.vendor)
        setEvents(eventsResponse.data.events.filter((event) => !['Completed', 'Cancelled'].includes(event.status)))
      })
      .catch((error) => setMessage(error.response?.data?.message ?? 'The page could not be loaded.'))
  }, [vendorId])

  async function handleSubmit(submitEvent) {
    submitEvent.preventDefault()
    const form = new FormData(submitEvent.currentTarget)
    const eventId = form.get('eventId')

    try {
      await api.post('/quote-requests', { eventId, vendorProfileId: vendorId, requirements: form.get('requirements') })
      navigate(`/events/${eventId}`)
    } catch (error) {
      setMessage(error.response?.data?.message ?? 'The request was not sent. Check that the backend is running.')
    }
  }

  if (!vendor) return <p>{message || 'Loading...'}</p>

  if (events.length === 0) {
    return (
      <>
        <h1>Create an event first</h1>
        <p className="mt-2">{vendor.businessName} needs to know the date, the place and the number of guests.</p>
        <Link to="/events/new" className="mt-4 inline-block font-semibold text-burgundy underline">Create an event</Link>
      </>
    )
  }

  return (
    <>
      <h1>Request a quotation</h1>
      <p className="mt-1">{vendor.businessName}, {vendor.category.toLowerCase()} in {vendor.serviceArea}</p>
      <form onSubmit={handleSubmit} className="mt-6 grid max-w-xl gap-4 bg-alabaster p-6 sm:p-8">
        <SelectField
          id="eventId"
          label="For which event?"
          options={events.map((event) => ({ value: event._id, label: `${event.title}, ${shortDate(event.eventDate)}` }))}
          placeholder="Choose one"
          required
        />
        <div>
          <label htmlFor="requirements" className="mb-1 block font-semibold">What do you need?</label>
          <textarea id="requirements" name="requirements" rows="5" maxLength="1000" className="w-full rounded-sm border border-burgundy bg-ivory px-3 py-2" />
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <button className="button">Send request</button>
          <Link to={`/vendors/${vendorId}`} className="font-semibold text-burgundy underline">Go back</Link>
        </div>
        {message && <p role="alert" className="font-semibold">{message}</p>}
      </form>
    </>
  )
}