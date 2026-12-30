import { Link } from 'react-router-dom'
import { areas, categories } from '../data/options.js'

export default function Footer() {
  return (
    <footer className="mt-10 bg-burgundy text-ivory">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-8 px-4 py-10 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="col-span-2 max-w-sm md:col-span-1">
          <p className="text-xl font-bold">EventSewa</p>
          <p className="mt-2">
            A final year project for planning events in Nepal. The vendors shown are samples.
          </p>
        </div>
        <FooterList title="Services" param="category" options={categories} />
        <FooterList title="Areas" param="area" options={areas} />
        <div>
          <p className="font-semibold text-marigold">Account</p>
          <Link to="/register" className="mt-1.5 block hover:underline">Register</Link>
          <Link to="/login" className="mt-1.5 block hover:underline">Log in</Link>
          <Link to="/credits" className="mt-1.5 block hover:underline">Photo credits</Link>
        </div>
      </div>
    </footer>
  )
}

function FooterList({ title, param, options }) {
  return (
    <div>
      <p className="font-semibold text-marigold">{title}</p>
      {options.map((option) => (
        <Link key={option} to={`/vendors?${param}=${option}`} className="mt-1.5 block hover:underline">
          {option}
        </Link>
      ))}
    </div>
  )
}