import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(helmet())
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Health check endpoint
app.get('/health', (_, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    version: '0.1.0'
  })
})

// API routes (to be implemented)
app.get('/api/v1', (_, res) => {
  res.json({ 
    message: 'Chatboy API v1',
    endpoints: {
      auth: '/api/v1/auth',
      users: '/api/v1/users',
      conversations: '/api/v1/conversations',
      messages: '/api/v1/messages'
    }
  })
})

app.listen(PORT, () => {
  console.log(`🚀 Chatboy API server running on port ${PORT}`)
  console.log(`📊 Health check: http://localhost:${PORT}/health`)
})