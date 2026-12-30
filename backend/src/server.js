import express from 'express'

const app = express()
const port = 5000

app.get('/api/health', (req, res) => {
  res.json({ message: 'EventSewa backend is running' })
})

app.listen(port, () => {
  console.log(`Backend running at http://localhost:${port}`)
})