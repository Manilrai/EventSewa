import { Link } from 'react-router-dom'
import heroPhoto from '../assets/dinner-table.jpg'

export default function HomePage() {
  return (
    <>
      <section className="grid md:grid-cols-[2fr_3fr]">
        <div className="flex flex-col items-start justify-center bg-burgundy p-6 text-ivory sm:p-8">
          <h1 className="text-4xl leading-tight font-bold">Venues, food, photos and flowers for your event</h1>
          <p className="mt-4 text-lg">Create your event, find vendors and ask them for a quotation.</p>
          <Link to="/register" className="mt-6 rounded-sm bg-coral px-6 py-2 text-[19px] font-bold text-white hover:bg-ivory hover:text-burgundy">
            Create an account
          </Link>
        </div>
        <img src={heroPhoto} alt="A dinner table set with gold plates, glasses and white lilies" className="h-56 w-full object-cover md:h-[420px]" />
      </section>

      <section className="mt-10 bg-alabaster p-6 sm:p-8">
        <h2>How booking works</h2>
        <p className="mt-2 max-w-prose">
          Send a quotation request to as many vendors as you like. They reply with a price. When you accept a quotation,
          that vendor is booked.
        </p>
      </section>
    </>
  )
}