import 'dotenv/config'
import mongoose from 'mongoose'
import VendorProfile from '../models/VendorProfile.js'

// Made-up vendors for Sprint 2. The last one is not approved, so the website must not show it.
const sampleVendors = [
  {
    businessName: 'Sample Garden Venue',
    category: 'Venue',
    description: 'Lawn with a covered tent, so the event can go on if it rains. Tables and chairs are included.',
    size: '50 to 300 guests',
    serviceArea: 'Itahari',
    profilePhotoUrl: '/vendor-photos/garden-venue.jpg',
    availability: 'Available',
    verificationStatus: 'Approved',
  },
  {
    businessName: 'Sample Bhoj Catering',
    category: 'Catering',
    description: 'Rice, dal, curries and roti, served as a buffet or at the table. Vegetarian menus on request.',
    size: 'From 40 plates',
    serviceArea: 'Itahari',
    profilePhotoUrl: '/vendor-photos/bhoj-catering.jpg',
    availability: 'Available',
    verificationStatus: 'Approved',
  },
  {
    businessName: 'Sample Lens Studio',
    category: 'Photography',
    description: 'Photos and video for weddings, pasni and bratabandha.',
    size: 'Two photographers',
    serviceArea: 'Dharan',
    profilePhotoUrl: '/vendor-photos/lens-studio.jpg',
    availability: 'Available',
    verificationStatus: 'Approved',
  },
  {
    businessName: 'Sample Phool Decoration',
    category: 'Decoration',
    description: 'Fresh flowers for tables, stages, gates and cars.',
    size: 'Up to 60 tables',
    serviceArea: 'Biratnagar',
    profilePhotoUrl: '/vendor-photos/phool-decoration.jpg',
    availability: 'Unavailable',
    verificationStatus: 'Approved',
  },
  {
    businessName: 'Sample City Banquet',
    category: 'Venue',
    description: 'Indoor hall with a stage, sound system and parking.',
    size: '100 to 500 guests',
    serviceArea: 'Biratnagar',
    profilePhotoUrl: '/vendor-photos/city-banquet.jpg',
    availability: 'Available',
    verificationStatus: 'Approved',
  },
  {
    businessName: 'Sample Mandap House',
    category: 'Decoration',
    description: 'Mandap and stage decoration.',
    size: 'One event a day',
    serviceArea: 'Itahari',
    availability: 'Available',
    verificationStatus: 'Pending',
  },
]

await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 })

// Adds a vendor, or updates it if it is already there. So you can run this more than once.
for (const vendor of sampleVendors) {
  await VendorProfile.updateOne({ businessName: vendor.businessName }, vendor, { upsert: true })
}

console.log(`${sampleVendors.length} sample vendors are in the database.`)
await mongoose.disconnect()