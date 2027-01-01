import mongoose from 'mongoose'

const quoteRequestSchema = new mongoose.Schema(
  {
    eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
    vendorProfileId: { type: mongoose.Schema.Types.ObjectId, ref: 'VendorProfile', required: true },
    requirements: { type: String, trim: true, maxlength: [1000, 'Use at most 1000 characters.'] },
    status: { type: String, enum: ['Pending', 'Responded', 'Cancelled'], default: 'Pending' },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
)

export default mongoose.model('QuoteRequest', quoteRequestSchema)