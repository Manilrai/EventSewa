import mongoose from 'mongoose'

export async function connectDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 })
    console.log('MongoDB connected')
  } catch (error) {
    console.log('MongoDB is not connected:', error.message)
  }
}