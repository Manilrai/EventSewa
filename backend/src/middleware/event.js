import mongoose from 'mongoose'
import Event from '../models/Event.js'

// Finds the event in the address. An organiser can only open their own events.
export async function loadEvent(req, res, next) {
  const { eventId } = req.params
  const event =
    mongoose.isValidObjectId(eventId) && (await Event.findOne({ _id: eventId, organiserId: req.user._id }))

  if (!event) {
    return res.status(404).json({ message: 'This event was not found.' })
  }

  req.event = event
  next()
}