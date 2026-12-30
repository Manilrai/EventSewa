import { useState } from 'react'
import { Link } from 'react-router-dom'
import FormField from '../components/FormField.jsx'
import FormLayout from '../components/FormLayout.jsx'
import { api } from '../services/api.js'

export default function RegisterPage() {
  const [message, setMessage] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const details = Object.fromEntries(new FormData(form))

    try {
      const response = await api.post('/auth/register', details)
      setMessage(response.data.message)
      form.reset()
    } catch (error) {
      setMessage(error.response?.data?.message ?? 'The account was not saved. Check that the backend and MongoDB are running.')
    }
  }

  return (
    <FormLayout>
      <h1>Create your account</h1>
      <p className="mt-2">For people who are planning an event.</p>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <FormField id="fullName" label="Full name" autoComplete="name" />
        <FormField id="email" label="Email" type="email" autoComplete="email" />
        <FormField id="password" label="Password (at least 8 characters)" type="password" minLength={8} autoComplete="new-password" />
        <button className="button w-full">Create account</button>
      </form>
      {message && <p role="status" className="mt-4 font-semibold">{message}</p>}
      <p className="mt-6">
        Already registered? <Link to="/login" className="font-semibold text-burgundy underline">Log in</Link>
      </p>
    </FormLayout>
  )
}