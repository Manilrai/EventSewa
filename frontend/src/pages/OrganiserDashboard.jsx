import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { api } from '../services/api.js'
import { rupees, shortDate } from '../services/format.js'

export default function OrganiserDashboard() {
  const { user } = useAuth()
  const [events, setEvents] = useState([])
  const [message, setMessage] = useState('Loading your events...')

  useEffect(() => {
    api
      .get('/events')
      .then((response) => {
        setEvents(response.data.events)
        setMessage(response.data.events.length === 0 ? 'You have no events yet.' : '')
      })
      .catch(() => setMessage('Your events could not be loaded. Check that the backend is running.'))
  }, [])

  return (
    <>
      <section className="bg-burgundy p-6 text-ivory sm:p-8">
        <h1>Welcome, {user.fullName}</h1>
        <p className="mt-1">Organiser dashboard</p>
      </section>

      <section className="mt-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2>Your events</h2>
          <Link to="/events/new" className="rounded-sm bg-coral px-5 py-2 text-[19px] font-bold text-white hover:bg-burgundy">
            Create event
          </Link>
        </div>
        {message && <p className="mt-3">{message}</p>}
        <ul className="mt-4">
          {events.map((event) => (
            <li key={event._id} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-espresso/15 py-4">
              <div>
                <Link to={`/events/${event._id}`} className="text-lg font-semibold text-burgundy underline">
                  {event.title}
                </Link>
                <p>
                  {event.eventType}, {shortDate(event.eventDate)} in {event.location}
                </p>
              </div>
              <div className="sm:text-right">
                <p className="font-semibold">{event.status}</p>
                <p>{rupees(event.budget)}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}