import { useState, type ReactNode } from 'react'
import { useForm, type SubmitHandler } from 'react-hook-form'
import { CheckCircleIcon } from '@heroicons/react/24/solid'
import { EMAIL_PATTERN, LIMITS, TIMELINE_OPTIONS } from '../lib/ideas'

type Inputs = {
  name: string
  email: string
  company: string
  idea: string
  timeline: string
  /** Honeypot: hidden from people, filled in by bots, rejected by the server. */
  website: string
}

type Props = { demoApp: string; onClearDemo: () => void }

const STEPS = [
  ['Tell us your idea', 'A few sentences is plenty.'],
  ['We review it', 'We look at who it helps, how we would build it and what it would take.'],
  ['We get back to you', 'If it is a fit, we plan it and build it with you.'],
]

const GENERIC_ERROR = 'Something went wrong sending that. Please try again.'

function Field(props: {
  id: string
  label: string
  optional?: boolean
  error?: string
  children: ReactNode
}) {
  return (
    <div>
      <label htmlFor={props.id} className="mb-2 block text-sm text-gray-200">
        {props.label} {props.optional && <span className="text-gray-400">(optional)</span>}
      </label>
      {props.children}
      {props.error && (
        <p id={`${props.id}-error`} className="mt-1 text-sm text-red-300" role="alert">
          {props.error}
        </p>
      )}
    </div>
  )
}

function IdeaForm({ demoApp, onClearDemo }: Props) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Inputs>()
  const [sent, setSent] = useState(false)
  const [failure, setFailure] = useState('')

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    setFailure('')
    try {
      const response = await fetch('/api/ideas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, demoApp }),
      })
      if (!response.ok) {
        const payload = await response.json().catch(() => null)
        setFailure(payload?.error || GENERIC_ERROR)
        return
      }
      setSent(true)
      reset()
      onClearDemo()
    } catch {
      // What they typed stays in the form, so a retry costs nothing.
      setFailure(GENERIC_ERROR)
    }
  }

  const invalid = (field: keyof Inputs) =>
    errors[field] ? { 'aria-invalid': true, 'aria-describedby': `idea-${field}-error` } : {}

  return (
    <div className="bg-[#F7AB0A] text-black">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
        <div>
          <h2 className="sectionTitle">Tell us about your app</h2>
          <ol className="mt-8 max-w-md space-y-5 text-lg">
            {STEPS.map(([title, detail]) => (
              <li key={title}>
                <p className="font-bold">{title}</p>
                <p>{detail}</p>
              </li>
            ))}
          </ol>
        </div>

      {sent ? (
        <div role="status" className="self-start rounded-3xl bg-black p-8 text-center text-white sm:p-12">
          <CheckCircleIcon className="mx-auto h-10 w-10 text-[#F7AB0A]" aria-hidden="true" />
          <p className="mt-4 text-xl font-semibold">Thanks, we got it.</p>
          <p className="mt-2 text-gray-300">We&#39;ll read it and reply to the email you gave us.</p>
          <button type="button" onClick={() => setSent(false)} className="heroButton mt-6">
            Send another
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="relative space-y-5 self-start rounded-3xl bg-black p-5 text-white sm:p-8" noValidate>
          <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
            <label htmlFor="idea-website">Leave this field empty</label>
            <input id="idea-website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
          </div>

          {demoApp && (
            <p className="flex items-center justify-between gap-4 rounded-md border border-[#F7AB0A]/40 bg-[#F7AB0A]/5 px-4 py-2 text-sm">
              <span>
                You&#39;re asking for a demo of <strong>{demoApp}</strong>.
              </span>
              <button type="button" onClick={onClearDemo} className="navLink shrink-0 underline">
                Send an idea instead
              </button>
            </p>
          )}

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field id="idea-name" label="Name" error={errors.name?.message}>
              <input
                id="idea-name"
                type="text"
                autoComplete="name"
                maxLength={LIMITS.name}
                className="ideaInput"
                {...invalid('name')}
                {...register('name', { required: 'Please add your name' })}
              />
            </Field>
            <Field id="idea-email" label="Email" error={errors.email?.message}>
              <input
                id="idea-email"
                type="email"
                autoComplete="email"
                maxLength={LIMITS.email}
                className="ideaInput"
                {...invalid('email')}
                {...register('email', {
                  required: 'Please add your email so we can reply',
                  pattern: { value: EMAIL_PATTERN, message: 'That email does not look right' },
                })}
              />
            </Field>
            <Field id="idea-company" label="Business" optional>
              <input
                id="idea-company"
                type="text"
                autoComplete="organization"
                maxLength={LIMITS.company}
                className="ideaInput"
                {...register('company')}
              />
            </Field>
            <Field id="idea-timeline" label="Timeline" optional>
              <select id="idea-timeline" className="ideaInput" {...register('timeline')}>
                <option value="" className="bg-zinc-900">
                  Choose one
                </option>
                {TIMELINE_OPTIONS.map((option) => (
                  <option key={option} value={option} className="bg-zinc-900">
                    {option}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <Field
            id="idea-idea"
            label={demoApp ? 'What would you like to see?' : 'What should the app do?'}
            error={errors.idea?.message}
          >
            <textarea
              id="idea-idea"
              rows={6}
              maxLength={LIMITS.idea}
              placeholder={demoApp ? '' : 'Who is it for, and what problem does it solve?'}
              className="ideaInput resize-y"
              {...invalid('idea')}
              {...register('idea', { required: 'Please tell us a little about it' })}
            />
          </Field>

          {failure && (
            <p role="alert" className="rounded-md border border-red-400/40 bg-red-400/10 px-4 py-3 text-sm text-red-200">
              {failure}
            </p>
          )}

          <button type="submit" disabled={isSubmitting} className="ctaButton w-full disabled:cursor-wait disabled:opacity-60">
            {isSubmitting ? 'Sending…' : demoApp ? 'Request a demo' : 'Send your idea'}
          </button>
          <p className="text-center text-sm text-gray-400">
            We use AI tools to help review ideas. We only use your contact details to reply to you.
          </p>
        </form>
      )}
      </div>
    </div>
  )
}

export default IdeaForm
