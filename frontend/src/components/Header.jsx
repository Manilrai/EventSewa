import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { categories } from '../data/options.js'
import logo from '../assets/logo-mark.svg'

export default function Header() {
  const { user, logout } = useAuth()

  return (
    <header className="border-b border-espresso/15">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-1 px-4 py-2.5">
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-burgundy">
          <img src={logo} alt="" className="h-11" />
          EventSewa
        </Link>
        <nav className="order-last flex w-full flex-wrap gap-x-5 md:order-none md:w-auto">
          {categories.map((category) => (
            <Link key={category} to={`/vendors?category=${category}`} className="py-1 hover:text-burgundy hover:underline">
              {category}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-4 font-semibold">
          {user ? (
            <>
              <NavLink to={`/${user.role}`} className="hover:underline">
                {user.fullName}
              </NavLink>
              <button onClick={logout} className="cursor-pointer rounded-sm border border-burgundy px-3 py-1.5 text-burgundy hover:bg-burgundy hover:text-ivory">
                Log out
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="hover:underline">
                Log in
              </NavLink>
              <NavLink to="/register" className="rounded-sm border border-burgundy px-3 py-1.5 text-burgundy hover:bg-burgundy hover:text-ivory">
                Register
              </NavLink>
            </>
          )}
        </div>
      </div>
    </header>
  )
}