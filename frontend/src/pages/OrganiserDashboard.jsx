import { useAuth } from '../context/AuthContext.jsx'

export default function OrganiserDashboard() {
  const { user } = useAuth()

  return (
    <>
      <section className="bg-burgundy p-6 text-ivory sm:p-8">
        <h1>Welcome, {user.fullName}</h1>
        <p className="mt-1">Organiser dashboard</p>
      </section>
      <section className="mt-8">
        <h2>Your events</h2>
        <p className="mt-2">You have no events yet.</p>
      </section>
    </>
  )
}