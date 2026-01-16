import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { connectDB } from './config/db.js'
import authRoutes from './routes/authRoutes.js'
import attorneyRoutes from './routes/attorneyRoutes.js'
import postRoutes from './routes/postRoutes.js'
import eventRoutes from './routes/eventRoutes.js'
import inquiryRoutes from './routes/inquiryRoutes.js'
import searchRoutes from './routes/searchRoutes.js'
import User from './models/User.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173'

app.use(
  cors({
    origin: CLIENT_URL,
    credentials: true
  })
)
app.use(express.json())

app.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() })
})

app.use('/api/auth', authRoutes)
app.use('/api/attorneys', attorneyRoutes)
app.use('/api/news', postRoutes)
app.use('/api/events', eventRoutes)
app.use('/api/contact', inquiryRoutes)
app.use('/api/search', searchRoutes)

async function start() {
  try {
    await connectDB()

    // Drop legacy username index if it exists (old schema used username). Prevents duplicate-key errors on register.
    try {
      const indexes = await User.collection.indexes()
      const hasUsernameIndex = indexes.some((idx) => idx.name === 'username_1')
      if (hasUsernameIndex) {
        await User.collection.dropIndex('username_1')
        console.log('Dropped legacy username index')
      }
    } catch (cleanupError) {
      // Ignore if index not found; log others for visibility
      if (cleanupError?.codeName !== 'IndexNotFound') {
        console.warn('Index cleanup warning:', cleanupError.message)
      }
    }

    app.listen(PORT, () => {
      console.log(`API server listening on port ${PORT}`)
    })
  } catch (error) {
    console.error('Failed to start server', error)
    process.exit(1)
  }
}

start()
