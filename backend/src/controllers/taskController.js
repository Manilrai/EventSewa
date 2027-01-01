import mongoose from 'mongoose'
import Event from '../models/Event.js'
import Quotation from '../models/Quotation.js'
import QuoteRequest from '../models/QuoteRequest.js'
import Task from '../models/Task.js'
import { dateText, today } from '../utils/today.js'

const isClosed = (event) => ['Completed', 'Cancelled'].includes(event.status)

// A task is overdue when its due date has passed and it is not completed.
// This is worked out each time, so it is always right for today.
function showTask(task) {
  return { ...task.toObject(), isOverdue: task.status !== 'Completed' && dateText(task.dueDate) < today() }
}

// A vendor is booked when their quotation for this event is accepted.
async function isBooked(vendorProfileId, eventId) {
  if (!mongoose.isValidObjectId(vendorProfileId)) return false
  const quoteRequests = await QuoteRequest.find({ eventId, vendorProfileId })
  const booking = await Quotation.findOne({
    quoteRequestId: { $in: quoteRequests.map((item) => item._id) },
    status: 'Accepted',
  })
  return booking !== null
}

export async function listTasks(req, res) {
  const tasks = await Task.find({ eventId: req.event._id })
    .populate('vendorProfileId', 'businessName')
    .sort({ dueDate: 1 })
  res.json({ tasks: tasks.map(showTask) })
}

export async function createTask(req, res) {
  if (isClosed(req.event)) {
    return res.status(409).json({ message: `This event is ${req.event.status.toLowerCase()}.` })
  }

  const { title, description, priority, dueDate, vendorProfileId } = req.body ?? {}
  if (vendorProfileId && !(await isBooked(vendorProfileId, req.event._id))) {
    return res.status(400).json({ message: 'You can give a task only to a vendor you have booked.' })
  }

  const task = new Task({
    eventId: req.event._id,
    title,
    description,
    priority,
    dueDate,
    vendorProfileId: vendorProfileId || undefined,
  })
  const error = task.validateSync()
  if (error) {
    return res.status(400).json({ message: Object.values(error.errors)[0].message })
  }
  await task.save()
  res.status(201).json({ task: showTask(task) })
}

// Finds the task in the address and checks that its event belongs to this organiser.
export async function loadTask(req, res, next) {
  const { taskId } = req.params
  const task = mongoose.isValidObjectId(taskId) && (await Task.findById(taskId))
  const event = task && (await Event.findOne({ _id: task.eventId, organiserId: req.user._id }))

  if (!event) return res.status(404).json({ message: 'This task was not found.' })
  if (isClosed(event)) {
    return res.status(409).json({ message: `This event is ${event.status.toLowerCase()}.` })
  }
  req.task = task
  next()
}

export async function updateTaskStatus(req, res) {
  req.task.status = req.body?.status
  if (!req.task.status || req.task.validateSync()) {
    return res.status(400).json({ message: 'Choose a correct status.' })
  }
  await req.task.save()
  res.json({ task: showTask(req.task) })
}

export async function deleteTask(req, res) {
  await req.task.deleteOne()
  res.json({ message: 'The task was deleted.' })
}