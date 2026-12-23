import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm, SubmitHandler } from 'react-hook-form'
import { CheckCircleIcon } from '@heroicons/react/24/solid'

type Props = {}

type IdeaInputs = {
  name: string
  email: string
  company?: string
  idea: string
  timeline?: string
  /** Honeypot: hidden from real users, filled by bots, rejected server-side. */
  website?: string
}

type Status = 'idle' | 'submitting' | 'success' | 'error'

const TIMELINE_OPTIONS = ['Just exploring', 'Within a month', '1–3 months', '3–6 months', 'Flexible']

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const IdeaForm = (_props: Props) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<IdeaInputs>()

  const [status, setStatus] = useState<Status>('idle')
  const [statusMessage, setStatusMessage] = useState('')

  const onSubmit: SubmitHandler<IdeaInputs> = async (data) => {
    setStatus('submitting')
    setStatusMessage('')
    try {
      const response = await fetch('/api/ideas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const payload = (await response.json().catch(() => null)) as { error?: string } | null
      if (!response.ok) {
        throw new Error(payload?.error || 'Something went wrong sending your idea. Please try again.')
      }
      setStatus('success')
      reset()
    } catch (error) {
      setStatus('error')
      setStatusMessage(
        error instanceof Error
          ? error.message
          : 'Something went wrong sending your idea. Please try again.'
      )
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
      className="relative mx-auto flex max-w-2xl flex-col items-center px-6 py-28"
    >
      <div className="text-center">
        <h3 className="uppercase tracking-[20px] text-gray-400 text-2xl">Ideas</h3>
        <h4 className="mt-4 text-3xl md:text-4xl font-semibold">
          Have an app in mind? <span className="text-[#F7AB0A]">Tell us about it.</span>
        </h4>
        <p className="mt-4 text-gray-400">
          Tell us what the app should do, how soon you&#39;d want it, and where to reach you.
        </p>
      </div>

      {status === 'success' ? (
        <div
          className="mt-12 w-full rounded-xl border border-[#F7AB0A]/40 bg-[#F7AB0A]/5 p-8 text-center"
          role="status"
        >
          <CheckCircleIcon className="mx-auto h-10 w-10 text-[#F7AB0A]" aria-hidden="true" />
          <h5 className="mt-4 text-xl font-semibold">Thanks — your idea is in.</h5>
          <p className="mt-2 text-gray-300">
            We&#39;ll read it and get back to you at the email you shared.
          </p>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="mt-6 min-h-[44px] rounded-full border border-zinc-700 px-6 py-2 text-sm text-gray-300 transition-colors hover:border-[#F7AB0A]/60 hover:text-[#F7AB0A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7AB0A]/70"
          >
            Submit another idea
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="relative mt-12 w-full space-y-5" noValidate>
          {/* Honeypot: rendered off-screen so assistive tech and keyboards skip it,
              but bots that fill every input still hit it. Server rejects any non-empty value. */}
          <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
            <label htmlFor="idea-website">Leave this field empty</label>
            <input
              id="idea-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              {...register('website')}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="idea-name" className="mb-2 block text-sm text-gray-300">
                Name <span className="text-[#F7AB0A]">*</span>
              </label>
              <input
                id="idea-name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                className="ideaInput"
                {...register('name', { required: 'Your name is required' })}
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-400" role="alert">
                  {errors.name.message}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="idea-email" className="mb-2 block text-sm text-gray-300">
                Email <span className="text-[#F7AB0A]">*</span>
              </label>
              <input
                id="idea-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                className="ideaInput"
                {...register('email', {
                  required: 'Email is required',
                  pattern: { value: EMAIL_PATTERN, message: 'Enter a valid email address' },
                })}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-400" role="alert">
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="idea-company" className="mb-2 block text-sm text-gray-300">
                Company / business <span className="text-gray-500">(optional)</span>
              </label>
              <input
                id="idea-company"
                type="text"
                autoComplete="organization"
                placeholder="Where you work"
                className="ideaInput"
                {...register('company')}
              />
            </div>
            <div>
              <label htmlFor="idea-timeline" className="mb-2 block text-sm text-gray-300">
                Timeline <span className="text-gray-500">(optional)</span>
              </label>
              <select id="idea-timeline" className="ideaInput" {...register('timeline')}>
                <option value="">Choose a timeline</option>
                {TIMELINE_OPTIONS.map((option) => (
                  <option key={option} value={option} className="bg-zinc-900">
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="idea-text" className="mb-2 block text-sm text-gray-300">
              What should the app do? <span className="text-[#F7AB0A]">*</span>
            </label>
            <textarea
              id="idea-text"
              rows={5}
              placeholder="Describe the app, who it&#39;s for, and what makes it worth building."
              className="ideaInput resize-y"
              {...register('idea', { required: 'Tell us a little about your idea' })}
            />
            {errors.idea && (
              <p className="mt-1 text-xs text-red-400" role="alert">
                {errors.idea.message}
              </p>
            )}
          </div>

          {status === 'error' && (
            <p
              role="alert"
              className="rounded-md border border-red-400/40 bg-red-400/10 px-4 py-3 text-sm text-red-300"
            >
              {statusMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="ctaButton w-full disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === 'submitting' ? 'Sending…' : 'Send your idea'}
          </button>
          <p className="text-center text-xs text-gray-500">
            We&#39;ll only use your contact details to reply about your idea.
          </p>
        </form>
      )}
    </motion.div>
  )
}

export default IdeaForm