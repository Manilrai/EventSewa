import 'dotenv/config'
import mongoose from 'mongoose'
import Quotation from '../models/Quotation.js'
import QuoteRequest from '../models/QuoteRequest.js'
import '../models/VendorProfile.js'

// Vendors cannot log in until Sprint 3, so this program replies for the sample vendors.
// The prices are made up.
const replies = {
  'Sample Garden Venue': { amount: 180000, details: 'Lawn, tent, tables and chairs for one day.' },
  'Sample City Banquet': { amount: 210000, details: 'Hall, stage and sound system for one day.' },
  'Sample Bhoj Catering': { amount: 225000, details: 'Buffet with two curries, rice, roti and dessert.' },
  'Sample Lens Studio': { amount: 60000, details: 'Two photographers for eight hours, with an album.' },
}

await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 })

const pending = await QuoteRequest.find({ status: 'Pending' }).populate('vendorProfileId', 'businessName')
let count = 0

for (const quoteRequest of pending) {
  const reply = replies[quoteRequest.vendorProfileId?.businessName]
  if (!reply) continue

  await Quotation.create({ quoteRequestId: quoteRequest._id, ...reply })
  quoteRequest.status = 'Responded'
  await quoteRequest.save()
  count += 1
}

console.log(`Sample vendors replied to ${count} requests.`)
await mongoose.disconnect()