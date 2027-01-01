import mongoose from 'mongoose'

const taskSchema = new mongoose.Schema({
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  // Empty when the organiser does the task.
  vendorProfileId: { type: mongoose.Schema.Types.ObjectId, ref: 'VendorProfile' },
  title: { type: String, required: [true, 'Write what needs to be done.'], trim: true },
  description: { type: String, trim: true },
  priority: { type: String, enum: { values: ['High', 'Medium', 'Low'], message: 'Choose a priority.' }, default: 'Medium' },
  dueDate: { type: Date, required: [true, 'Choose the due date.'], cast: 'Choose a correct date.' },
  status: {
    type: String,
    enum: { values: ['Pending', 'In Progress', 'Completed'], message: 'Choose a correct status.' },
    default: 'Pending',
  },
})

export default mongoose.model('Task', taskSchema)