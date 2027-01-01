import 'dotenv/config'
import express from 'express'
import { connectDatabase } from './config/database.js'
import authRoutes from './routes/authRoutes.js'
import eventRoutes from './routes/eventRoutes.js'
import healthRoutes from './routes/healthRoutes.js'
import vendorRoutes from './routes/vendorRoutes.js'

const app = express()
const port = process.env.PORT

app.use(express.json())
app.use('/api/health', healthRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/events', eventRoutes)
app.use('/api/vendors', vendorRoutes)

app.listen(port, () => {
  console.log(`Backend running at http://localhost:${port}`)
})

connectDatabase()