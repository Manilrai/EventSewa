import mongoose from 'mongoose'
import VendorProfile from '../models/VendorProfile.js'

// The only fields that visitors may see.
const publicFields = 'businessName category description size serviceArea profilePhotoUrl availability'

export async function listVendors(req, res) {
  const vendors = await VendorProfile.find({ verificationStatus: 'Approved' }).select(publicFields)
  res.json({ vendors })
}

export async function getVendor(req, res) {
  const { vendorId } = req.params
  const vendor =
    mongoose.isValidObjectId(vendorId) &&
    (await VendorProfile.findOne({ _id: vendorId, verificationStatus: 'Approved' }).select(publicFields))

  if (!vendor) {
    return res.status(404).json({ message: 'This vendor was not found.' })
  }
  res.json({ vendor })
}