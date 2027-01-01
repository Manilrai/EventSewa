import mongoose from 'mongoose'

const vendorProfileSchema = new mongoose.Schema(
  {
    // Sample vendors have no account. Real vendors get one in Sprint 3.
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    businessName: { type: String, required: true, trim: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
    size: { type: String },
    serviceArea: { type: String, required: true },
    profilePhotoUrl: { type: String },
    availability: { type: String, enum: ['Available', 'Unavailable'], default: 'Available' },
    verificationStatus: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
)

export default mongoose.model('VendorProfile', vendorProfileSchema)