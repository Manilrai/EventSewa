import mongoose from 'mongoose'

const quotationSchema = new mongoose.Schema({
  // unique: one request gets one quotation. A vendor changes that quotation instead of adding another.
  quoteRequestId: { type: mongoose.Schema.Types.ObjectId, ref: 'QuoteRequest', required: true, unique: true },
  amount: { type: Number, required: true, min: 1 },
  details: { type: String, trim: true },
  revisionNumber: { type: Number, default: 1 },
  status: { type: String, enum: ['Submitted', 'Accepted', 'Rejected'], default: 'Submitted' },
  submittedAt: { type: Date, default: Date.now },
  decidedAt: { type: Date },
})

export default mongoose.model('Quotation', quotationSchema)