import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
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

// The details that are safe to send to the browser. The password hash is left out.
function publicUser(user) {
  return { id: user._id, fullName: user.fullName, email: user.email, role: user.role }
}

export async function login(req, res) {
  const { email, password } = req.body ?? {}

  if (typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ message: 'Enter your email and password.' })
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() })
  const passwordMatches = user && (await bcrypt.compare(password, user.passwordHash))

  if (!passwordMatches || !user.isActive) {
    return res.status(401).json({ message: 'The email or password is incorrect.' })
  }

  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' })
  res.json({ token, user: publicUser(user) })
}

export function getCurrentUser(req, res) {
  res.json({ user: publicUser(req.user) })
}