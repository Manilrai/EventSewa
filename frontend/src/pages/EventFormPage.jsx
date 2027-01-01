import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import FormField from '../components/FormField.jsx'
import SelectField from '../components/SelectField.jsx'
import { categories, eventTypes } from '../data/options.js'
import { api } from '../services/api.js'

// Used for a new event and for editing. When editing, the address has an eventId.
export default function EventFormPage() {
  const { eventId } = useParams()
  const navigate = useNavigate()
  const [event, setEvent] = useState(eventId ? null : {})
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!eventId) return
    api
      .get(`/events/${eventId}`)
      .then((response) => setEvent(response.data.event))
      .catch((error) => setMessage(error.response?.data?.message ?? 'The event could not be opened.'))
  }, [eventId])

  async function handleSubmit(submitEvent) {
    submitEvent.preventDefault()
    const form = new FormData(submitEvent.currentTarget)
    const details = { ...Object.fromEntries(form), requiredServices: form.getAll('requiredServices') }

    try {
      const response = eventId ? await api.put(`/events/${eventId}`, details) : await api.post('/events', details)
      navigate(`/events/${response.data.event._id}`)
    } catch (error) {
      setMessage(error.response?.data?.message ?? 'The event was not saved. Check that the backend is running.')
    }
  }

  if (!event) return <p>{message || 'Loading...'}</p>

  return (
    <>
      <h1>{eventId ? 'Edit event' : 'Create an event'}</h1>
      <form onSubmit={handleSubmit} className="mt-6 grid max-w-3xl gap-4 bg-alabaster p-6 sm:grid-cols-2 sm:p-8">
        <FormField id="title" label="Event name" defaultValue={event.title} />
        <SelectField id="eventType" label="Type of event" options={eventTypes} placeholder="Choose one" defaultValue={event.eventType ?? ''} required />
        <FormField id="eventDate" label="Date" type="date" defaultValue={event.eventDate?.slice(0, 10)} />
        <FormField id="location" label="Location" defaultValue={event.location} />
        <FormField id="guestCount" label="Number of guests" type="number" min="1" defaultValue={event.guestCount} />
        <FormField id="budget" label="Budget in rupees" type="number" min="0" defaultValue={event.budget} />
        <fieldset className="sm:col-span-2">
          <legend className="font-semibold">Services you need</legend>
          <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
            {categories.map((category) => (
              <label key={category} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="requiredServices"
                  value={category}
                  defaultChecked={event.requiredServices?.includes(category)}
                  className="size-5 accent-burgundy"
                />
                {category}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
          <button className="button">{eventId ? 'Save changes' : 'Create event'}</button>
          <Link to={eventId ? `/events/${eventId}` : '/organiser'} className="font-semibold text-burgundy underline">
            Go back
          </Link>
        </div>
        {message && <p role="alert" className="font-semibold sm:col-span-2">{message}</p>}
      </form>
    </>
  )
}