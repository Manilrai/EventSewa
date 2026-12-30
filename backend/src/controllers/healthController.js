import mongoose from 'mongoose'

export function getHealth(req, res) {
  const isConnected = mongoose.connection.readyState === 1
  res.json({
    message: 'EventSewa backend is running',
    database: isConnected ? 'connected' : 'not connected',
  })
}