import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api } from '../services/api.js'

export default function VendorPage() {
  const { vendorId } = useParams()
  const [vendor, setVendor] = useState(null)
  const [message, setMessage] = useState('Loading...')

  useEffect(() => {
    api
      .get(`/vendors/${vendorId}`)
      .then((response) => setVendor(response.data.vendor))
      .catch((error) => setMessage(error.response?.data?.message ?? 'The vendor could not be opened.'))
  }, [vendorId])

  if (!vendor) return <p>{message}</p>

  return (
    <>
      <Link to="/vendors" className="font-semibold text-burgundy underline">All vendors</Link>
      <div className="mt-4 grid bg-alabaster md:grid-cols-[3fr_2fr]">
        <img src={vendor.profilePhotoUrl} alt="" className="h-64 w-full object-cover md:h-96" />
        <div className="p-6 sm:p-8">
          <h1>{vendor.businessName}</h1>
          <p className="mt-1 font-semibold">{vendor.category} in {vendor.serviceArea}</p>
          <p>{vendor.size}</p>
          <p className="mt-4">{vendor.description}</p>
          {vendor.availability === 'Available' ? (
            <Link to={`/vendors/${vendorId}/request`} className="mt-6 inline-block rounded-sm bg-coral px-5 py-2 text-[19px] font-bold text-white hover:bg-burgundy">
              Request a quotation
            </Link>
          ) : (
            <p className="mt-4 font-semibold">Not taking bookings now</p>
          )}
        </div>
      </div>
    </>
  )
}