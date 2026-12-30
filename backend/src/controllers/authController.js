import bcrypt from 'bcrypt'
import User from '../models/User.js'

export async function register(req, res) {
  const { fullName, email, password } = req.body ?? {}

  // Every field must be text that is not empty.
  const fields = [fullName, email, password]
  if (fields.some((field) => typeof field !== 'string' || field.trim() === '')) {
    return res.status(400).json({ message: 'Fill in every field.' })
  }
  if (password.length < 8) {
    return res.status(400).json({ message: 'Use at least 8 characters for the password.' })
  }

  const existingUser = await User.findOne({ email: email.trim().toLowerCase() })
  if (existingUser) {
    return res.status(409).json({ message: 'An account with this email already exists.' })
  }

  const passwordHash = await bcrypt.hash(password, 10)
  const user = await User.create({ fullName, email, passwordHash, role: 'organiser' })

  res.status(201).json({ message: `Account created for ${user.fullName}.` })
}