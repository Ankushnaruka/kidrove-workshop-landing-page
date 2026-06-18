import { useState, type FormEvent } from 'react'

import { MailIcon, PhoneIcon, UserIcon } from './Icons'

type FormValues = {
  name: string
  email: string
  phone: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

const initialValues: FormValues = {
  name: '',
  email: '',
  phone: '',
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phonePattern = /^\+?[0-9()\-\s]{10,20}$/

function isValidPhoneNumber(phone: string) {
  const trimmedPhone = phone.trim()
  const digits = trimmedPhone.replace(/\D/g, '')

  return phonePattern.test(trimmedPhone) && digits.length >= 10 && digits.length <= 15
}

export function RegistrationForm() {
  const [values, setValues] = useState<FormValues>(initialValues)
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') ?? ''

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    setIsSubmitted(false)
    setSubmitError('')
  }

  const validate = () => {
    const nextErrors: FormErrors = {}

    if (values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.'
    }

    if (!emailPattern.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    if (!isValidPhoneNumber(values.phone)) {
      nextErrors.phone = 'Please enter a valid phone number with 10 to 15 digits.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!validate()) {
      return
    }

    setIsSubmitting(true)
    setSubmitError('')

    try {
      const response = await fetch(`${apiBaseUrl}/api/enquiry`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      })

      const payload = (await response.json()) as {
        success?: boolean
        message?: string
        errors?: FormErrors
      }

      if (!response.ok) {
        if (payload.errors) {
          setErrors(payload.errors)
        }

        setSubmitError(payload.message ?? 'Unable to submit the form right now.')
        return
      }

      setIsSubmitted(true)
      setValues(initialValues)
    } catch {
      setSubmitError('Unable to reach the registration service right now.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputClassName =
    'w-full rounded-2xl border bg-white px-4 py-3.5 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-4'

  return (
    <div className="rounded-[2rem] border border-brand-teal/15 bg-white p-6 shadow-[0_24px_64px_rgba(15,23,42,0.08)] sm:p-7">
      <div className="space-y-2">
        <p className="text-sm font-bold uppercase tracking-[0.24em] text-brand-teal">
          Register
        </p>
        <h3 className="text-2xl font-black tracking-[-0.03em] text-slate-900">
          Save your child&apos;s seat
        </h3>
        <p className="text-base leading-7 text-slate-600">
          Share your details and we&apos;ll send the workshop kit list, joining
          link, and reminder schedule.
        </p>
      </div>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
        <div>
          <label
            htmlFor="registration-name"
            className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700"
          >
            <UserIcon className="h-4 w-4 text-brand-teal" />
            Name
          </label>
          <input
            id="registration-name"
            type="text"
            value={values.name}
            onChange={(event) => updateField('name', event.target.value)}
            className={`${inputClassName} ${
              errors.name
                ? 'border-red-300 focus:border-red-300 focus:ring-red-100'
                : 'border-slate-200 focus:border-brand-teal focus:ring-brand-teal/15'
            }`}
            placeholder="Aarav Sharma"
          />
          {errors.name ? (
            <p className="mt-2 text-sm font-medium text-red-500">{errors.name}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="registration-email"
            className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700"
          >
            <MailIcon className="h-4 w-4 text-brand-teal" />
            Email
          </label>
          <input
            id="registration-email"
            type="email"
            value={values.email}
            onChange={(event) => updateField('email', event.target.value)}
            className={`${inputClassName} ${
              errors.email
                ? 'border-red-300 focus:border-red-300 focus:ring-red-100'
                : 'border-slate-200 focus:border-brand-teal focus:ring-brand-teal/15'
            }`}
            placeholder="parent@example.com"
          />
          {errors.email ? (
            <p className="mt-2 text-sm font-medium text-red-500">{errors.email}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="registration-phone"
            className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700"
          >
            <PhoneIcon className="h-4 w-4 text-brand-teal" />
            Phone Number
          </label>
          <input
            id="registration-phone"
            type="tel"
            value={values.phone}
            onChange={(event) => updateField('phone', event.target.value)}
            inputMode="tel"
            autoComplete="tel"
            className={`${inputClassName} ${
              errors.phone
                ? 'border-red-300 focus:border-red-300 focus:ring-red-100'
                : 'border-slate-200 focus:border-brand-teal focus:ring-brand-teal/15'
            }`}
            placeholder="+91 98765 43210"
          />
          {errors.phone ? (
            <p className="mt-2 text-sm font-medium text-red-500">{errors.phone}</p>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full items-center justify-center rounded-full bg-brand-coral px-6 py-4 text-base font-bold text-white transition hover:-translate-y-0.5 hover:bg-brand-coral-strong hover:shadow-[0_20px_30px_rgba(249,115,22,0.32)] disabled:cursor-wait disabled:opacity-80"
        >
          {isSubmitting ? 'Enrolling...' : 'Enroll Now'}
        </button>

        <p className="text-sm leading-6 text-slate-500">
          By registering, you agree to receive workshop reminders and pre-class
          preparation notes.
        </p>

        {submitError ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            {submitError}
          </div>
        ) : null}

        {isSubmitted ? (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
            Registration received. We&apos;ll reach out with your onboarding
            details shortly.
          </div>
        ) : null}
      </form>
    </div>
  )
}
