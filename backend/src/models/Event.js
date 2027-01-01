import mongoose from 'mongoose'

const eventSchema = new mongoose.Schema(
  {
    organiserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: [true, 'Give the event a name.'], trim: true },
    eventType: { type: String, required: [true, 'Choose the type of event.'] },
    eventDate: { type: Date, required: [true, 'Choose the date.'], cast: 'Choose a correct date.' },
    location: { type: String, required: [true, 'Enter the location.'], trim: true },
    guestCount: {
      type: Number,
      required: [true, 'Enter the number of guests.'],
      cast: 'The number of guests must be a number.',
      min: [1, 'There must be at least 1 guest.'],
    },
    budget: {
      type: Number,
      required: [true, 'Enter the budget.'],
      cast: 'The budget must be a number.',
      min: [0, 'The budget cannot be less than 0.'],
    },
    requiredServices: [String],
    status: {
      type: String,
      enum: ['Draft', 'Planning', 'Confirmed', 'Completed', 'Cancelled'],
      default: 'Draft',
    },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
)

export default mongoose.model('Event', eventSchema)