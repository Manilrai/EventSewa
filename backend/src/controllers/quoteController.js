import mongoose from 'mongoose'
import Event from '../models/Event.js'
import Quotation from '../models/Quotation.js'
import QuoteRequest from '../models/QuoteRequest.js'
import VendorProfile from '../models/VendorProfile.js'

const isClosed = (event) => ['Completed', 'Cancelled'].includes(event.status)

// Finds one document by its id. A wrong id gives null instead of an error.
const findById = (Model, id) => (mongoose.isValidObjectId(id) ? Model.findById(id) : null)

// Finds an event only if it belongs to this organiser.
const findOwnEvent = (eventId, user) =>
  mongoose.isValidObjectId(eventId) ? Event.findOne({ _id: eventId, organiserId: user._id }) : null

export async function createQuoteRequest(req, res) {
  const { eventId, vendorProfileId, requirements } = req.body ?? {}

  const event = await findOwnEvent(eventId, req.user)
  if (!event) return res.status(404).json({ message: 'Choose one of your events.' })
  if (isClosed(event)) {
    return res.status(409).json({ message: `This event is ${event.status.toLowerCase()}.` })
  }

  const vendor = await findById(VendorProfile, vendorProfileId)
  if (!vendor || vendor.verificationStatus !== 'Approved') {
    return res.status(404).json({ message: 'This vendor was not found.' })
  }
  if (vendor.availability !== 'Available') {
    return res.status(409).json({ message: 'This vendor is not taking bookings now.' })
  }

  // The organiser may ask again after cancelling, but not twice at the same time.
  const earlier = await QuoteRequest.findOne({ eventId, vendorProfileId, status: { $ne: 'Cancelled' } })
  if (earlier) {
    return res.status(409).json({ message: 'You already asked this vendor for this event.' })
  }

  const quoteRequest = new QuoteRequest({ eventId, vendorProfileId, requirements })
  const error = quoteRequest.validateSync()
  if (error) {
    return res.status(400).json({ message: Object.values(error.errors)[0].message })
  }
  await quoteRequest.save()

  // The first request moves the event from Draft to Planning.
  await Event.updateOne({ _id: eventId, status: 'Draft' }, { status: 'Planning' })
  res.status(201).json({ quoteRequest })
}

// All requests of one event, each with its vendor and its quotation (null until the vendor replies).
export async function listQuoteRequests(req, res) {
  const quoteRequests = await QuoteRequest.find({ eventId: req.event._id })
    .populate('vendorProfileId', 'businessName category serviceArea')
    .lean()
  const quotations = await Quotation.find({ quoteRequestId: { $in: quoteRequests.map((item) => item._id) } }).lean()

  res.json({
    quoteRequests: quoteRequests.map(({ vendorProfileId, ...quoteRequest }) => ({
      ...quoteRequest,
      vendor: vendorProfileId,
      quotation: quotations.find((item) => item.quoteRequestId.equals(quoteRequest._id)) ?? null,
    })),
  })
}

export async function cancelQuoteRequest(req, res) {
  const quoteRequest = await findById(QuoteRequest, req.params.requestId)
  const event = quoteRequest && (await findOwnEvent(quoteRequest.eventId, req.user))
  if (!event) return res.status(404).json({ message: 'This request was not found.' })

  // It changes only if it is still Pending at this moment.
  const cancelled = await QuoteRequest.findOneAndUpdate(
    { _id: quoteRequest._id, status: 'Pending' },
    { status: 'Cancelled' },
    { returnDocument: 'after' },
  )
  if (!cancelled) {
    return res.status(409).json({ message: 'You can cancel a request only before the vendor replies.' })
  }
  res.json({ quoteRequest: cancelled })
}

export async function decideQuotation(req, res) {
  const decision = req.body?.decision
  if (!['Accepted', 'Rejected'].includes(decision)) {
    return res.status(400).json({ message: 'Accept or reject the quotation.' })
  }

  const quotation = await findById(Quotation, req.params.quotationId)
  const quoteRequest = quotation && (await QuoteRequest.findById(quotation.quoteRequestId))
  const event = quoteRequest && (await findOwnEvent(quoteRequest.eventId, req.user))
  if (!event) return res.status(404).json({ message: 'This quotation was not found.' })
  if (isClosed(event)) {
    return res.status(409).json({ message: `This event is ${event.status.toLowerCase()}.` })
  }

  // An accepted quotation is the booking. A decision cannot be changed later.
  const decided = await Quotation.findOneAndUpdate(
    { _id: quotation._id, status: 'Submitted' },
    { status: decision, decidedAt: new Date() },
    { returnDocument: 'after' },
  )
  if (!decided) return res.status(409).json({ message: 'You already decided on this quotation.' })
  res.json({ quotation: decided })
}

export async function confirmEvent(req, res) {
  if (req.event.status !== 'Planning') {
    return res.status(409).json({ message: 'You can confirm an event only while you are planning it.' })
  }

  const quoteRequests = await QuoteRequest.find({ eventId: req.event._id })
  const booking = await Quotation.findOne({
    quoteRequestId: { $in: quoteRequests.map((item) => item._id) },
    status: 'Accepted',
  })
  if (!booking) {
    return res.status(409).json({ message: 'Accept at least one quotation first.' })
  }

  req.event.status = 'Confirmed'
  await req.event.save()
  res.json({ event: req.event })
}