import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import heroPhoto from '../assets/dinner-table.jpg'
import SelectField from '../components/SelectField.jsx'
import { areas, categories } from '../data/options.js'
import { api } from '../services/api.js'

export default function HomePage() {
  const navigate = useNavigate()
  const [vendors, setVendors] = useState([])

  useEffect(() => {
    // If this fails, the home page still works. It only hides the vendor photos.
    api
      .get('/vendors')
      .then((response) => setVendors(response.data.vendors.slice(0, 5)))
      .catch(() => setVendors([]))
  }, [])

  // Open the vendors page with the chosen service and area in its address.
  function handleSearch(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    navigate(`/vendors?category=${form.get('category')}&area=${form.get('area')}`)
  }

  return (
    <>
      <section className="grid md:grid-cols-[2fr_3fr]">
        <div className="bg-burgundy p-6 text-ivory sm:p-8">
          <h1 className="text-4xl leading-tight font-bold">Venues, food, photos and flowers for your event</h1>
          <form onSubmit={handleSearch} className="mt-6 grid gap-4">
            <SelectField id="category" label="What do you need?" options={categories} placeholder="All" />
            <SelectField id="area" label="Where is the event?" options={areas} placeholder="All" />
            <button className="button mt-1 hover:bg-ivory hover:text-burgundy">Search vendors</button>
          </form>
        </div>
        <img src={heroPhoto} alt="A dinner table set with gold plates, glasses and white lilies" className="h-56 w-full object-cover md:h-full md:max-h-[460px]" />
      </section>

      {vendors.length > 0 && (
        <section className="mt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6">
            <h2 className="text-2xl">Vendors in Itahari, Dharan and Biratnagar</h2>
            <Link to="/vendors" className="font-semibold text-burgundy underline">See all vendors</Link>
          </div>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-6">
            {vendors.map((vendor, index) => (
              // The first two vendors are wider, so the five fill two rows.
              <li key={vendor._id} className={index < 2 ? 'col-span-2 md:col-span-3' : 'md:col-span-2 last:max-md:col-span-2'}>
                <Link to={`/vendors/${vendor._id}`} className="group">
                  <img src={vendor.profilePhotoUrl} alt="" className={`w-full object-cover ${index < 2 ? 'h-56' : 'h-40'}`} />
                  <p className="mt-2 text-lg leading-snug font-semibold group-hover:underline">{vendor.businessName}</p>
                  <p>{vendor.category} in {vendor.serviceArea}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-14 bg-alabaster p-6 sm:p-8">
        <h2>How booking works</h2>
        <p className="mt-2 max-w-prose">
          Send a quotation request to as many vendors as you like. They reply with a price. When you accept a quotation,
          that vendor is booked.
        </p>
      </section>
    </>
  )
}