import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import mongoose from 'mongoose'

dotenv.config()

const app = express()
const port = Number(process.env.PORT) || 5000
const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173'
const mongoUri = process.env.MONGO_URI?.trim()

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

// app.use(
//   cors({
//     origin: frontendUrl,
//   }),
// )

app.use(
  cors(),
)
app.use(express.json())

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
}

startServer()
