import { useRef, useState } from 'react'
import { CONTACT_CONTENT } from '../data/contact'
import { SOCIAL_LINKS } from '../data/hero'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const INITIAL_VALUES = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

function validateValues(values) {
  const errors = {}
  const { fields } = CONTACT_CONTENT

  if (!values.name.trim()) {
    errors.name = fields.name.requiredError
  }

  const trimmedEmail = values.email.trim()
  if (!trimmedEmail) {
    errors.email = fields.email.requiredError
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = fields.email.invalidError
  }

  if (!values.subject.trim()) {
    errors.subject = fields.subject.requiredError
  }

  const trimmedMsg = values.message.trim()
  if (!trimmedMsg) {
    errors.message = fields.message.requiredError
  } else if (trimmedMsg.length < 10) {
    errors.message = fields.message.shortError
  }

  return errors
}

function ArrowRightIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
    >
      <path
        d="M3.5 8H12.5M9 4.5L12.5 8L9 11.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function Contact({ dimmed = false }) {
  const [values, setValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // 'idle' | 'submitting' | 'validated' | 'error'

  const fieldRefs = useRef({})
  const activeSocialLinks = SOCIAL_LINKS.filter((link) => Boolean(link.url?.trim()))

  const handleChange = (field) => (event) => {
    const nextVal = event.target.value
    setValues((prev) => ({ ...prev, [field]: nextVal }))

    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev }
        delete copy[field]
        return copy
      })
    }

    if (status === 'validated' || status === 'error') {
      setStatus('idle')
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = validateValues(values)
    const errorKeys = Object.keys(nextErrors)

    if (errorKeys.length > 0) {
      setErrors(nextErrors)
      setStatus('error')
      const firstKey = errorKeys[0]
      fieldRefs.current[firstKey]?.focus()
      return
    }

    setErrors({})
    setStatus('submitting')

    window.setTimeout(() => {
      setStatus('validated')
    }, 220)
  }

  const handleReset = () => {
    setValues(INITIAL_VALUES)
    setErrors({})
    setStatus('idle')
  }

  const { fields } = CONTACT_CONTENT

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      inert={dimmed}
      className={`contact-section relative w-full border-t border-white/[0.06] py-20 sm:py-24 lg:py-28 ${
        dimmed ? 'about-bg-blurred' : 'about-bg-clear'
      }`}
    >
      <div className="mx-auto grid w-full max-w-[90rem] grid-cols-1 items-start gap-12 px-5 sm:px-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16 lg:px-9 xl:px-10">
        {/* Left: Editorial invitation & verified links */}
        <div className="flex flex-col items-start text-left lg:pt-2">
          <p className="m-0 flex items-center gap-2.5 font-mono text-[11px] tracking-[0.15em] text-[var(--ink-subtle)] uppercase sm:text-[12px]">
            <span aria-hidden="true" className="h-px w-6 bg-[var(--accent-amber)]" />
            <span>{CONTACT_CONTENT.eyebrow}</span>
          </p>

          <h2
            id="contact-heading"
            className="mt-4 mb-0 max-w-[15ch] text-[clamp(2rem,4.5vw,3.15rem)] leading-[1.08] font-medium tracking-[-0.03em] text-[var(--ink-primary)]"
          >
            {CONTACT_CONTENT.heading}
          </h2>

          <p className="mt-5 mb-0 max-w-[44ch] text-[15px] leading-[1.65] text-[var(--ink-muted)] sm:text-[16.5px]">
            {CONTACT_CONTENT.intro}
          </p>

          <p className="mt-3 mb-0 max-w-[44ch] text-[13.5px] leading-[1.6] text-[var(--ink-subtle)]">
            {CONTACT_CONTENT.supporting}
          </p>

          {activeSocialLinks.length > 0 && (
            <div className="mt-8 border-t border-[var(--border-hairline)] pt-6">
              <p className="m-0 font-mono text-[10.5px] tracking-[0.14em] text-[var(--ink-subtle)] uppercase">
                Verified profiles
              </p>
              <ul className="m-0 mt-3 flex list-none flex-wrap gap-3 p-0">
                {activeSocialLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[2.75rem] items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-4 py-2 font-mono text-[12px] tracking-[0.06em] text-[var(--ink-primary)] uppercase no-underline transition-colors duration-150 hover:border-[var(--accent-amber)] hover:bg-white/[0.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-amber)]"
                    >
                      <span>{link.label}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Right: Liquid-glass interactive form surface */}
        <div className="liquid-glass contact-glass w-full rounded-[1.75rem] p-6 sm:p-8 lg:p-9">
          <form onSubmit={handleSubmit} noValidate className="relative z-10 flex flex-col gap-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-name"
                  className="font-mono text-[11px] tracking-[0.12em] text-[var(--ink-muted)] uppercase"
                >
                  {fields.name.label}
                </label>
                <input
                  ref={(el) => {
                    fieldRefs.current.name = el
                  }}
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={values.name}
                  onChange={handleChange('name')}
                  placeholder={fields.name.placeholder}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className="contact-input"
                />
                {errors.name && (
                  <p id="contact-name-error" role="alert" className="m-0 text-[12.5px] text-[var(--accent-amber)]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-email"
                  className="font-mono text-[11px] tracking-[0.12em] text-[var(--ink-muted)] uppercase"
                >
                  {fields.email.label}
                </label>
                <input
                  ref={(el) => {
                    fieldRefs.current.email = el
                  }}
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={values.email}
                  onChange={handleChange('email')}
                  placeholder={fields.email.placeholder}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className="contact-input"
                />
                {errors.email && (
                  <p id="contact-email-error" role="alert" className="m-0 text-[12.5px] text-[var(--accent-amber)]">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="contact-subject"
                className="font-mono text-[11px] tracking-[0.12em] text-[var(--ink-muted)] uppercase"
              >
                {fields.subject.label}
              </label>
              <input
                ref={(el) => {
                  fieldRefs.current.subject = el
                }}
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={values.subject}
                onChange={handleChange('subject')}
                placeholder={fields.subject.placeholder}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                className="contact-input"
              />
              {errors.subject && (
                <p id="contact-subject-error" role="alert" className="m-0 text-[12.5px] text-[var(--accent-amber)]">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="contact-message"
                className="font-mono text-[11px] tracking-[0.12em] text-[var(--ink-muted)] uppercase"
              >
                {fields.message.label}
              </label>
              <textarea
                ref={(el) => {
                  fieldRefs.current.message = el
                }}
                id="contact-message"
                name="message"
                rows={5}
                required
                value={values.message}
                onChange={handleChange('message')}
                placeholder={fields.message.placeholder}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className="contact-input contact-textarea"
              />
              {errors.message && (
                <p id="contact-message-error" role="alert" className="m-0 text-[12.5px] text-[var(--accent-amber)]">
                  {errors.message}
                </p>
              )}
            </div>

            {status === 'validated' && (
              <div
                role="status"
                aria-live="polite"
                className="rounded-2xl border border-[rgba(229,169,76,0.34)] bg-[rgba(229,169,76,0.09)] px-4 py-3.5"
              >
                <p className="m-0 text-[14px] font-medium text-[var(--ink-primary)]">
                  {CONTACT_CONTENT.validatedTitle}
                </p>
                <p className="mt-1 mb-0 text-[13px] leading-[1.55] text-[var(--ink-muted)]">
                  {CONTACT_CONTENT.validatedBody}
                </p>
              </div>
            )}

            <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="group inline-flex min-h-[3rem] cursor-pointer items-center justify-center gap-2 rounded-full border-0 bg-[var(--ink-primary)] px-6 py-3 text-[14.5px] font-medium tracking-[-0.01em] text-[var(--cta-ink)] transition-colors duration-200 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-amber)] disabled:cursor-wait disabled:opacity-70 motion-reduce:transition-none"
              >
                <span>
                  {status === 'submitting'
                    ? CONTACT_CONTENT.submittingLabel
                    : CONTACT_CONTENT.submitLabel}
                </span>
                <ArrowRightIcon />
              </button>

              {(status === 'validated' || values.name || values.email || values.subject || values.message) && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="min-h-[2.75rem] cursor-pointer rounded-full border-0 bg-transparent px-3 text-[13px] font-medium text-[var(--ink-muted)] underline-offset-4 transition-colors duration-150 hover:text-[var(--ink-primary)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-amber)] motion-reduce:transition-none"
                >
                  {CONTACT_CONTENT.resetLabel}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
