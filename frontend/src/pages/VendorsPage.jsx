import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import FilterList from '../components/FilterList.jsx'
import { areas, categories } from '../data/options.js'
import { api } from '../services/api.js'

export default function VendorsPage() {
  const [vendors, setVendors] = useState([])
  const [message, setMessage] = useState('Loading vendors...')

  // The filters live in the address, for example /vendors?category=Venue&area=Itahari
  const [searchParams, setSearchParams] = useSearchParams()
  const category = searchParams.get('category') ?? ''
  const area = searchParams.get('area') ?? ''

  useEffect(() => {
    api
      .get('/vendors')
      .then((response) => {
        setVendors(response.data.vendors)
        setMessage('')
      })
      .catch(() => setMessage('The vendors could not be loaded. Check that the backend is running.'))
  }, [])

  // An empty choice means "All", so it matches every vendor.
  function findVendors(chosenCategory, chosenArea) {
    return vendors.filter(
      (vendor) =>
        (chosenCategory === '' || vendor.category === chosenCategory) &&
        (chosenArea === '' || vendor.serviceArea === chosenArea),
    )
  }

  if (message) return <p>{message}</p>

  const matches = findVendors(category, area)

  return (
    <div className="grid items-start gap-x-10 gap-y-6 md:grid-cols-[13rem_1fr]">
      <aside className="grid grid-cols-2 gap-6 bg-alabaster p-4 md:grid-cols-1">
        <FilterList
          title="Service"
          options={categories}
          selected={category}
          countFor={(option) => findVendors(option, area).length}
          onSelect={(option) => setSearchParams({ category: option, area })}
        />
        <FilterList
          title="Area"
          options={areas}
          selected={area}
          countFor={(option) => findVendors(category, option).length}
          onSelect={(option) => setSearchParams({ category, area: option })}
        />
      </aside>

      <div>
        <h1>{category || 'All vendors'}{area && ` in ${area}`}</h1>
        <p className="mt-1" aria-live="polite">Showing {matches.length} of {vendors.length} vendors</p>

        {matches.length === 0 && (
          <div className="mt-6 border-t border-espresso/15 pt-6">
            <p className="mb-4">Nobody offers this service here yet. Try another area.</p>
            <button onClick={() => setSearchParams({})} className="button">Show all vendors</button>
          </div>
        )}

        <ul className="mt-4">
          {matches.map((vendor) => (
            <li key={vendor._id} className="grid gap-x-5 gap-y-3 border-t border-espresso/15 py-5 sm:grid-cols-[13rem_1fr]">
              <img src={vendor.profilePhotoUrl} alt="" className="h-44 w-full object-cover sm:h-36" />
              <div>
                <h2 className="leading-snug">{vendor.businessName}</h2>
                <p className="font-semibold">{vendor.category} in {vendor.serviceArea}. {vendor.size}.</p>
                <p className="mt-1">{vendor.description}</p>
                {vendor.availability === 'Unavailable' && <p className="mt-2 font-semibold">Not taking bookings now</p>}
                <Link to={`/vendors/${vendor._id}`} className="mt-2 inline-block font-semibold text-burgundy underline">
                  See details
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}