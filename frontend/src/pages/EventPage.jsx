import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import EventQuotations from '../components/EventQuotations.jsx'
import { api } from '../services/api.js'
import { rupees, shortDate } from '../services/format.js'

export default function EventPage() {
  const { eventId } = useParams()
  const [event, setEvent] = useState(null)
  const [message, setMessage] = useState('')

  useEffect(() => {
    api
      .get(`/events/${eventId}`)
      .then((response) => setEvent(response.data.event))
      .catch((error) => setMessage(error.response?.data?.message ?? 'The event could not be opened.'))
  }, [eventId])

  async function handleCancel() {
    if (!window.confirm('Cancel this event? You cannot undo this.')) return
    try {
      const response = await api.post(`/events/${eventId}/cancel`)
      setEvent(response.data.event)
    } catch (error) {
      setMessage(error.response?.data?.message ?? 'The event was not cancelled.')
    }
  }

  if (!event) return <p>{message || 'Loading...'}</p>

  const canChange = !['Completed', 'Cancelled'].includes(event.status)

  return (
    <>
      <Link to="/organiser" className="font-semibold text-burgundy underline">All your events</Link>

      <section className="mt-4 bg-burgundy p-6 text-ivory sm:p-8">
        <h1>{event.title}</h1>
        <p className="mt-1">
          {shortDate(event.eventDate)} in {event.location}, {event.guestCount} guests
        </p>
      </section>

      <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 bg-alabaster p-6 sm:grid-cols-4">
        <Detail title="Type" value={event.eventType} />
        <Detail title="Status" value={event.status} />
        <Detail title="Budget" value={rupees(event.budget)} />
        <Detail title="Services you need" value={event.requiredServices.join(', ') || 'None chosen'} />
      </dl>

      {canChange && (
        <div className="mt-6 flex flex-wrap items-center gap-5">
          <Link to={`/events/${eventId}/edit`} className="rounded-sm border border-burgundy px-4 py-2 font-semibold text-burgundy hover:bg-burgundy hover:text-ivory">
            Edit event
          </Link>
          <button onClick={handleCancel} className="cursor-pointer font-semibold text-burgundy underline">
            Cancel event
          </button>
        </div>
      )}
      {message && <p role="alert" className="mt-4 font-semibold">{message}</p>}

      <EventQuotations event={event} setEvent={setEvent} canChange={canChange} />
    </>
  )
}

function Detail({ title, value }) {
  return (
    <div>
      <dt>{title}</dt>
      <dd className="text-lg font-semibold">{value}</dd>
    </div>
  )
}