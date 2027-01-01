import Event from '../models/Event.js'
import QuoteRequest from '../models/QuoteRequest.js'
import { dateText, today } from '../utils/today.js'

// Takes only the fields that an organiser is allowed to fill in.
function readEventDetails(body = {}) {
  const { title, eventType, eventDate, location, guestCount, budget, requiredServices } = body
  return { title, eventType, eventDate, location, guestCount, budget, requiredServices }
}

// Saves the event. If a field is wrong, it sends back the first message from the model.
async function saveEvent(event, res, status) {
  const error = event.validateSync()
  if (error) {
    return res.status(400).json({ message: Object.values(error.errors)[0].message })
  }
  if (dateText(event.eventDate) < today()) {
    return res.status(400).json({ message: 'The date has already passed.' })
  }

  await event.save()
  res.status(status).json({ event })
}

export async function listEvents(req, res) {
  const events = await Event.find({ organiserId: req.user._id }).sort({ eventDate: 1 })
  res.json({ events })
}

export async function createEvent(req, res) {
  const event = new Event({ ...readEventDetails(req.body), organiserId: req.user._id })
  await saveEvent(event, res, 201)
}

export function getEvent(req, res) {
  res.json({ event: req.event })
}

export async function updateEvent(req, res) {
  if (['Completed', 'Cancelled'].includes(req.event.status)) {
    return res.status(409).json({ message: `This event is ${req.event.status.toLowerCase()}, so you cannot change it.` })
  }
  req.event.set(readEventDetails(req.body))
  await saveEvent(req.event, res, 200)
}

export async function cancelEvent(req, res) {
  if (req.event.status === 'Completed') {
    return res.status(409).json({ message: 'This event is completed, so you cannot cancel it.' })
  }
  req.event.status = 'Cancelled'
  await req.event.save()

  // Vendors should not reply to an event that is cancelled.
  await QuoteRequest.updateMany({ eventId: req.event._id, status: 'Pending' }, { status: 'Cancelled' })
  res.json({ event: req.event })
}

export async function completeEvent(req, res) {
  if (req.event.status !== 'Confirmed') {
    return res.status(409).json({ message: 'Only a confirmed event can be completed.' })
  }
  if (dateText(req.event.eventDate) > today()) {
    return res.status(409).json({ message: 'You can complete the event on its date or later.' })
  }
  req.event.status = 'Completed'
  await req.event.save()
  res.json({ event: req.event })
}