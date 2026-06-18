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

export function RegistrationForm() {
  const [values, setValues] = useState<FormValues>(initialValues)
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    setIsSubmitted(false)
  }

  const validate = () => {
    const nextErrors: FormErrors = {}

    if (values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.'
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    const digits = values.phone.replace(/\D/g, '')
    if (digits.length < 10) {
      nextErrors.phone = 'Please enter a valid phone number.'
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

    await new Promise((resolve) => {
      window.setTimeout(resolve, 1400)
    })

    setIsSubmitting(false)
    setIsSubmitted(true)
    setValues(initialValues)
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
