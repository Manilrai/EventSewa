import jwt from 'jsonwebtoken'
import User from '../models/User.js'

// Checks the token before a request reaches the controller.
export async function requireLogin(req, res, next) {
  const token = req.headers.authorization?.replace('Bearer ', '')
  let userId

  try {
    userId = jwt.verify(token, process.env.JWT_SECRET).userId
  } catch {
    return res.status(401).json({ message: 'Please log in.' })
  }

  const user = await User.findById(userId)
  if (!user || !user.isActive) {
    return res.status(401).json({ message: 'Please log in.' })
  }

  req.user = user
  next()
}

// Stops vendors and administrators from using organiser pages. Use it after requireLogin.
export function requireOrganiser(req, res, next) {
  if (req.user.role !== 'organiser') {
    return res.status(403).json({ message: 'Only organisers can do this.' })
  }
  next()
}