import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import mongoose from 'mongoose'
import cron from 'node-cron'

dotenv.config()

const app = express()
const port = Number(process.env.PORT) || 5000
const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173'
const mongoUri = process.env.MONGO_URI?.trim()
const keepAliveUrl = process.env.KEEP_ALIVE_URL?.trim()
const keepAliveCron = process.env.KEEP_ALIVE_CRON?.trim() || '*/10 * * * *'

const enquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  },
)

const Enquiry = mongoose.models.Enquiry || mongoose.model('Enquiry', enquirySchema)
const requestLogSchema = new mongoose.Schema(
  {
    method: {
      type: String,
      required: true,
      trim: true,
    },
    path: {
      type: String,
      required: true,
      trim: true,
    },
    statusCode: {
      type: Number,
      required: true,
    },
    durationMs: {
      type: Number,
      required: true,
    },
    ip: {
      type: String,
      trim: true,
      default: '',
    },
    userAgent: {
      type: String,
      trim: true,
      default: '',
    },
    requestBody: {
      type: mongoose.Schema.Types.Mixed,
      default: undefined,
    },
    query: {
      type: mongoose.Schema.Types.Mixed,
      default: undefined,
    },
  },
  {
    timestamps: true,
  },
)

const RequestLog =
  mongoose.models.RequestLog || mongoose.model('RequestLog', requestLogSchema)

// app.use(
//   cors({
//     origin: frontendUrl,
//   }),
// )

app.use(
  cors(),
)
app.use(express.json())
app.set('trust proxy', true)

function sanitizeBody(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return body
  }

  return Object.fromEntries(
    Object.entries(body).map(([key, value]) => {
      if (typeof value !== 'string') {
        return [key, value]
      }

      if (key.toLowerCase().includes('password')) {
        return [key, '[REDACTED]']
      }

      return [key, value]
    }),
  )
}

app.use((request, response, next) => {
  const startedAt = Date.now()

  response.on('finish', () => {
    const durationMs = Date.now() - startedAt
    const requestDetails = {
      method: request.method,
      path: request.originalUrl,
      statusCode: response.statusCode,
      durationMs,
      ip: request.ip || '',
      userAgent: request.get('user-agent') || '',
      requestBody: sanitizeBody(request.body),
      query: request.query,
    }

    console.log(
      `[${new Date().toISOString()}] ${requestDetails.method} ${requestDetails.path} ${requestDetails.statusCode} ${requestDetails.durationMs}ms`,
    )

    if (mongoose.connection.readyState === 1) {
      RequestLog.create(requestDetails).catch((error) => {
        console.error('Failed to save request log to MongoDB.')
        console.error(error)
      })
    }
  })

  next()
})

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phonePattern = /^\+?[0-9()\-\s]{10,20}$/

function normalizePhoneInput(phone) {
  if (typeof phone === 'number' && Number.isFinite(phone)) {
    return String(phone).trim()
  }

  if (typeof phone === 'string') {
    return phone.trim()
  }

  return ''
}

function isValidPhoneNumber(phone) {
  const digits = phone.replace(/\D/g, '')

  return phonePattern.test(phone) && digits.length >= 10 && digits.length <= 15
}

function validateEnquiry(body) {
  const errors = {}
  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  const phone = normalizePhoneInput(body.phone)

  if (name.length < 2) {
    errors.name = 'Name is required.'
  }

  if (!emailPattern.test(email)) {
    errors.email = 'A valid email address is required.'
  }

  if (!isValidPhoneNumber(phone)) {
    errors.phone = 'A valid phone number with 10 to 15 digits is required.'
  }

  return {
    errors,
    values: {
      name,
      email,
      phone,
    },
  }
}

app.get('/api/health', (_request, response) => {
  response.json({
    ok: true,
    mongoConnected: mongoose.connection.readyState === 1,
  })
})

app.post('/api/enquiry', async (request, response) => {
  const { errors, values } = validateEnquiry(request.body ?? {})

  if (Object.keys(errors).length > 0) {
    return response.status(400).json({
      success: false,
      message: 'Validation failed.',
      errors,
    })
  }

  if (mongoose.connection.readyState === 1) {
    await Enquiry.create(values)
  }

  return response.status(201).json({
    success: true,
    message: 'Enquiry received successfully.',
    data: values,
  })
})

app.use((error, _request, response, _next) => {
  console.error(error)
  response.status(500).json({
    success: false,
    message: 'Something went wrong while processing the enquiry.',
  })
})

function startKeepAliveJob() {
  if (!keepAliveUrl) {
    console.log('KEEP_ALIVE_URL not set. Skipping keep-alive cron job.')
    return
  }

  if (!cron.validate(keepAliveCron)) {
    console.error(`Invalid KEEP_ALIVE_CRON expression: ${keepAliveCron}`)
    return
  }

  cron.schedule(keepAliveCron, async () => {
    try {
      const response = await fetch(keepAliveUrl, {
        method: 'GET',
        headers: {
          'Cache-Control': 'no-cache',
        },
      })

      console.log(
        `[keep-alive] ${keepAliveUrl} responded with status ${response.status}`,
      )
    } catch (error) {
      console.error(`[keep-alive] Request failed for ${keepAliveUrl}`)
      console.error(error)
    }
  })

  console.log(
    `Keep-alive cron started for ${keepAliveUrl} on schedule "${keepAliveCron}".`,
  )
}

async function startServer() {
  if (mongoUri) {
    try {
      await mongoose.connect(mongoUri)
      console.log('MongoDB connected.')
    } catch (error) {
      console.error('MongoDB connection failed. Starting without database persistence.')
      console.error(error)
    }
  } else {
    console.log('MONGO_URI not set. Starting without database persistence.')
  }

  app.listen(port, () => {
    console.log(`Backend listening on http://localhost:${port}`)
  })

  startKeepAliveJob()
}

startServer()
