import 'dotenv/config'
import express from 'express'
import { connectDatabase } from './config/database.js'
import healthRoutes from './routes/healthRoutes.js'

const app = express()
const port = process.env.PORT

app.use(express.json())
app.use('/api/health', healthRoutes)

app.listen(port, () => {
  console.log(`Backend running at http://localhost:${port}`)
})

connectDatabase()