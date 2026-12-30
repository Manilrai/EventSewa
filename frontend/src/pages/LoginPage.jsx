import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import FormField from '../components/FormField.jsx'
import FormLayout from '../components/FormLayout.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function LoginPage() {
  const [message, setMessage] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  async function handleSubmit(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)

    try {
      const user = await login(form.get('email'), form.get('password'))
      navigate(`/${user.role}`)
    } catch (error) {
      setMessage(error.response?.data?.message ?? 'Login failed. Check that the backend and MongoDB are running.')
    }
  }

  return (
    <FormLayout>
      <h1>Log in</h1>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <FormField id="email" label="Email" type="email" autoComplete="email" />
        <FormField id="password" label="Password" type="password" autoComplete="current-password" />
        <button className="button w-full">Log in</button>
      </form>
      {message && <p role="alert" className="mt-4 font-semibold">{message}</p>}
      <p className="mt-6">
        New to EventSewa? <Link to="/register" className="font-semibold text-burgundy underline">Create an account</Link>
      </p>
    </FormLayout>
  )
}