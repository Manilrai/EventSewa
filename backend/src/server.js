import 'dotenv/config'
import express from 'express'
import mongoose from 'mongoose'
import { connectDatabase } from './config/database.js'

const app = express()
const port = process.env.PORT

app.get('/api/health', (req, res) => {
  const isConnected = mongoose.connection.readyState === 1
  res.json({
    message: 'EventSewa backend is running',
    database: isConnected ? 'connected' : 'not connected',
  })
})

app.listen(port, () => {
  console.log(`Backend running at http://localhost:${port}`)
})

connectDatabase()