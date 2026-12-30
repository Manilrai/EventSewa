import { useEffect, useState } from 'react'
import { api } from '../services/api.js'

export default function HomePage() {
  const [status, setStatus] = useState('Checking the backend...')

  useEffect(() => {
    api
      .get('/health')
      .then((response) => setStatus(`Backend is running. Database is ${response.data.database}.`))
      .catch(() => setStatus('The backend is not running.'))
  }, [])

  return (
    <>
      <h1 className="text-burgundy">EventSewa</h1>
      <p className="mt-2">Plan your event and find verified vendors in Nepal.</p>
      <p className="mt-6 rounded-sm bg-alabaster p-4">{status}</p>
    </>
  )
}