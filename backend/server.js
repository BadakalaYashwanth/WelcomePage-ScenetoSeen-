import express from 'express'
import cors from 'cors'

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

// In-memory store for launch notification subscribers
const subscribers = new Set()

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.get('/api/site-info', (_req, res) => {
  res.json({
    headline: 'COMING SOON',
    tagline: 'Stay Tuned',
    phone: '+123 456 789',
    website: 'WWW.REALLYGREATSITE.COM',
  })
})

app.post('/api/notify', (req, res) => {
  const { email } = req.body || {}

  if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return res.status(400).json({ error: 'Please provide a valid email address.' })
  }

  const normalized = email.trim().toLowerCase()
  const alreadySubscribed = subscribers.has(normalized)
  subscribers.add(normalized)

  return res.status(alreadySubscribed ? 200 : 201).json({
    message: alreadySubscribed
      ? 'You are already on the list!'
      : 'Thank you — you are on the list!',
    count: subscribers.size,
  })
})

app.listen(PORT, () => {
  console.log(`Backend API running on http://localhost:${PORT}`)
})
