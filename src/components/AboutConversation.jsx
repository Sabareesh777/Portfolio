import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ABOUT_UI_COPY } from '../data/about'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

function getFocusableElements(container) {
  if (!container) return []
  return Array.from(
    container.querySelectorAll(
      'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
    ),
  )
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M4.25 4.25L13.75 13.75M13.75 4.25L4.25 13.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function AboutConversation({
  phase,
  originRect,
  messages,
  topics,
  askedTopicIds,
  isResponding,
  showAllTopics,
  onSelectTopic,
  onShowAllTopics,
  onRequestClose,
  onCloseTransitionEnd,
  restoreFocusRef,
}) {
  const panelRef = useRef(null)
  const closeBtnRef = useRef(null)
  const logEndRef = useRef(null)
  const onRequestCloseRef = useRef(onRequestClose)
  const [liveAnnouncement, setLiveAnnouncement] = useState('')
  const [flipReady, setFlipReady] = useState(false)

  useEffect(() => {
    onRequestCloseRef.current = onRequestClose
  }, [onRequestClose])

  const isVisible = phase === 'opening' || phase === 'open'
  const isClosing = phase === 'closing'

  // FLIP expansion: StrictMode-safe (no persistent measuredRef guard across dev remounts).
  // Measures settled panel rect with transform temporarily cleared, then triggers open state
  // after two animation frames (with a safety timeout fallback if rAF is throttled).
  useLayoutEffect(() => {
    const panel = panelRef.current
    if (!panel) return undefined

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia(REDUCED_MOTION_QUERY).matches

    if (reduced || !originRect) {
      const id = window.requestAnimationFrame(() => {
        setFlipReady(true)
      })
      const safety = window.setTimeout(() => {
        setFlipReady(true)
      }, 60)
      return () => {
        window.cancelAnimationFrame(id)
        window.clearTimeout(safety)
      }
    }

    const prevTransition = panel.style.transition
    const prevTransform = panel.style.transform
    panel.style.transition = 'none'
    panel.style.transform = 'none'
    const panelRect = panel.getBoundingClientRect()
    panel.style.transform = prevTransform
    panel.style.transition = prevTransition

    const dx = originRect.left + originRect.width * 0.5 - (panelRect.left + panelRect.width * 0.5)
    const dy = originRect.top + originRect.height * 0.5 - (panelRect.top + panelRect.height * 0.5)
    const sx = Math.max(0.28, Math.min(1, originRect.width / Math.max(1, panelRect.width)))
    const sy = Math.max(0.18, Math.min(1, originRect.height / Math.max(1, panelRect.height)))

    panel.style.setProperty('--flip-dx', `${dx.toFixed(1)}px`)
    panel.style.setProperty('--flip-dy', `${dy.toFixed(1)}px`)
    panel.style.setProperty('--flip-sx', sx.toFixed(4))
    panel.style.setProperty('--flip-sy', sy.toFixed(4))

    let raf2 = 0
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setFlipReady(true)
      })
    })
    const safety = window.setTimeout(() => {
      setFlipReady(true)
    }, 100)

    return () => {
      window.cancelAnimationFrame(raf1)
      if (raf2) window.cancelAnimationFrame(raf2)
      window.clearTimeout(safety)
    }
  }, [originRect])

  // Clear closing timer cleanly after reverse animation finishes
  useEffect(() => {
    if (!isClosing) return undefined
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia(REDUCED_MOTION_QUERY).matches

    const timer = window.setTimeout(() => {
      onCloseTransitionEnd()
    }, reduced ? 20 : 340)

    return () => {
      window.clearTimeout(timer)
    }
  }, [isClosing, onCloseTransitionEnd])

  // Focus management: focus close button on open, trap Tab/Shift+Tab, close on Escape, restore focus
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusRaf = window.requestAnimationFrame(() => {
      if (closeBtnRef.current?.isConnected) {
        closeBtnRef.current.focus({ preventScroll: true })
      }
    })

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onRequestCloseRef.current()
        return
      }

      if (event.key === 'Tab') {
        const focusables = getFocusableElements(panelRef.current)
        if (focusables.length === 0) return

        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        const active = document.activeElement

        if (event.shiftKey && active === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && active === last) {
          event.preventDefault()
          first.focus()
        } else if (!focusables.includes(active)) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    const triggerEl = restoreFocusRef?.current

    return () => {
      window.cancelAnimationFrame(focusRaf)
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      if (triggerEl && triggerEl.isConnected) {
        triggerEl.focus({ preventScroll: true })
      }
    }
  }, [restoreFocusRef])

  // Auto-scroll conversation log and announce new character replies politely
  useEffect(() => {
    if (messages.length === 0) return

    const latest = messages[messages.length - 1]
    if (latest.sender === 'character') {
      const announcement = latest.title ? `${latest.title}: ${latest.text}` : latest.text
      const raf = window.requestAnimationFrame(() => {
        setLiveAnnouncement(announcement)
      })
      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia(REDUCED_MOTION_QUERY).matches

      logEndRef.current?.scrollIntoView({
        behavior: reduced ? 'auto' : 'smooth',
        block: 'end',
      })

      return () => {
        window.cancelAnimationFrame(raf)
      }
    }

    return undefined
  }, [messages])

  const visibleTopics =
    showAllTopics || askedTopicIds.length === 0
      ? topics
      : topics.filter((topic) => !askedTopicIds.includes(topic.id))

  const hasHiddenTopics = !showAllTopics && askedTopicIds.length > 0 && visibleTopics.length < topics.length
  const allExplored = askedTopicIds.length >= topics.length && !showAllTopics

  const handleScrimClick = (event) => {
    if (event.target === event.currentTarget) {
      onRequestClose()
    }
  }

  return (
    <>
      {/* Fixed cinematic scrim (z-40) sits above blurred background (z-10..30) and below Character (z-45) */}
      <div
        aria-hidden="true"
        className="about-scrim"
        data-state={isClosing ? 'closing' : flipReady ? 'open' : 'opening'}
        onClick={onRequestClose}
      />

      {/* Dialog container (z-50) keeps the liquid-glass panel cleanly above Character (z-45) */}
      <div
        className="about-dialog-overlay"
        data-state={isClosing ? 'closing' : flipReady ? 'open' : 'opening'}
        onClick={handleScrimClick}
      >
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={ABOUT_UI_COPY.dialogLabel}
          className="about-dialog-panel liquid-glass"
          data-state={isClosing ? 'closing' : isVisible && flipReady ? 'open' : 'opening'}
        >
        {/* Polite live region for newly revealed character messages */}
        <span className="sr-only" aria-live="polite">
          {liveAnnouncement}
        </span>

        {/* Dialog header */}
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="m-0 flex items-center gap-2 text-[14.5px] font-medium tracking-[-0.015em] text-[var(--ink-primary)]">
              <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-amber)]" />
              <span>{ABOUT_UI_COPY.hostTitle}</span>
            </p>
            <p className="m-0 mt-0.5 text-[12px] text-[var(--ink-subtle)]">
              {ABOUT_UI_COPY.hostSubtitle}
            </p>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onRequestClose}
            aria-label={ABOUT_UI_COPY.closeLabel}
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/14 bg-white/[0.06] text-[var(--ink-primary)] transition-colors duration-200 hover:border-white/25 hover:bg-white/[0.12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-amber)] motion-reduce:transition-none"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Scrollable message stream */}
        <div className="about-dialog-messages flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6">
          <div className="flex flex-col gap-3.5">
            {messages.map((msg) => {
              const isVisitor = msg.sender === 'visitor'
              if (isVisitor) {
                return (
                  <div key={msg.id} className="about-msg-enter flex justify-end">
                    <div className="max-w-[85%] rounded-2xl rounded-br-sm border border-[rgba(229,169,76,0.28)] bg-[rgba(229,169,76,0.12)] px-4 py-2.5 text-[14.5px] leading-[1.5] text-[var(--ink-primary)]">
                      {msg.text}
                    </div>
                  </div>
                )
              }

              return (
                <div key={msg.id} className="about-msg-enter flex flex-col items-start">
                  <div
                    className={`max-w-[92%] rounded-2xl rounded-bl-sm border border-white/10 bg-white/[0.055] px-4 py-3 text-[var(--ink-primary)] ${
                      msg.handwritten
                        ? 'font-hand text-[21px] leading-[1.3] text-[var(--accent-amber)] sm:text-[23px]'
                        : 'text-[14.5px] leading-[1.6]'
                    }`}
                  >
                    {msg.title && (
                      <p className="m-0 mb-1 text-[14px] font-semibold tracking-[-0.01em] text-[var(--ink-primary)]">
                        {msg.title}
                      </p>
                    )}
                    <p className={`m-0 ${msg.handwritten ? 'text-[var(--accent-amber)]' : 'text-[var(--ink-muted)]'}`}>
                      {msg.text}
                    </p>
                    {msg.note && (
                      <p className="font-hand m-0 mt-2 text-[17.5px] leading-[1.2] text-[var(--accent-amber)]">
                        {msg.note}
                      </p>
                    )}
                  </div>
                </div>
              )
            })}

            {isResponding && (
              <div className="about-msg-enter flex items-center gap-2 px-1 py-1 text-[12.5px] text-[var(--ink-subtle)]">
                <span aria-hidden="true" className="about-typing-dot" />
                <span>{ABOUT_UI_COPY.respondingLabel}</span>
              </div>
            )}

            <div ref={logEndRef} />
          </div>
        </div>

        {/* Interactive visitor topic choices */}
        <div className="border-t border-white/10 px-5 pt-3.5 pb-4 sm:px-6 sm:pb-5">
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <p className="m-0 font-mono text-[10.5px] tracking-[0.14em] text-[var(--ink-subtle)] uppercase">
              {askedTopicIds.length === 0
                ? ABOUT_UI_COPY.initialTopicsHeading
                : ABOUT_UI_COPY.topicsHeading}
            </p>

            {(hasHiddenTopics || allExplored) && (
              <button
                type="button"
                onClick={onShowAllTopics}
                className="min-h-[2.75rem] cursor-pointer rounded-full border-0 bg-transparent px-2.5 text-[12px] font-medium text-[var(--accent-amber)] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-amber)]"
              >
                {ABOUT_UI_COPY.showAllLabel}
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {(visibleTopics.length > 0 ? visibleTopics : topics).map((topic) => {
              const wasAsked = askedTopicIds.includes(topic.id)
              return (
                <button
                  key={topic.id}
                  type="button"
                  disabled={isResponding}
                  onClick={() => onSelectTopic(topic)}
                  className={`inline-flex min-h-[2.75rem] cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-left text-[13.5px] font-medium tracking-[-0.01em] transition-[background-color,border-color,color] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-amber)] disabled:cursor-wait disabled:opacity-60 motion-reduce:transition-none ${
                    wasAsked
                      ? 'border-white/12 bg-white/[0.03] text-[var(--ink-subtle)] hover:border-white/24 hover:bg-white/[0.08] hover:text-[var(--ink-primary)]'
                      : 'border-[rgba(196,172,232,0.28)] bg-[rgba(186,156,224,0.09)] text-[var(--ink-primary)] hover:border-[rgba(229,169,76,0.48)] hover:bg-[rgba(186,156,224,0.16)]'
                  }`}
                >
                  <span>{topic.prompt}</span>
                  {wasAsked && (
                    <span className="font-mono text-[10px] tracking-[0.08em] text-[var(--ink-subtle)] uppercase">
                      {ABOUT_UI_COPY.revisitBadge}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </div>
      </div>
    </>
  )
}
