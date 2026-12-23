import { useCallback, useEffect, useRef, useState } from 'react'
import {
  ABOUT_INTRO_MESSAGES,
  ABOUT_INVITATION,
  ABOUT_TOPICS,
} from '../data/about'
import AboutConversation from './AboutConversation'
import AboutInvitation from './AboutInvitation'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'
const DESKTOP_MEDIA_QUERY = '(min-width: 1024px)'

export default function About({
  activeStage = 'hero',
  isOpen = false,
  onOpenChange,
  onTriggerOpenReaction,
}) {
  const triggerBtnRef = useRef(null)
  const timersRef = useRef([])
  const msgCounterRef = useRef(0)

  const [phase, setPhase] = useState('closed') // 'closed' | 'opening' | 'open' | 'closing'
  const [originRect, setOriginRect] = useState(null)
  const [messages, setMessages] = useState([])
  const [askedTopicIds, setAskedTopicIds] = useState([])
  const [isResponding, setIsResponding] = useState(false)
  const [showAllTopics, setShowAllTopics] = useState(false)

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id)
    }
    timersRef.current = []
  }, [])

  useEffect(() => {
    return () => {
      clearTimers()
    }
  }, [clearTimers])

  // Close gracefully if user crosses desktop/mobile breakpoint while open
  useEffect(() => {
    if (phase === 'closed' || typeof window === 'undefined' || !window.matchMedia) {
      return undefined
    }

    const mq = window.matchMedia(DESKTOP_MEDIA_QUERY)
    const handleChange = () => {
      setOriginRect(null)
    }
    mq.addEventListener('change', handleChange)
    return () => {
      mq.removeEventListener('change', handleChange)
    }
  }, [phase])

  const nextId = (prefix) => {
    msgCounterRef.current += 1
    return `${prefix}-${msgCounterRef.current}`
  }

  const handleOpen = useCallback(() => {
    if (phase !== 'closed') return

    clearTimers()

    const rect = triggerBtnRef.current?.getBoundingClientRect() ?? null
    setOriginRect(
      rect
        ? {
            left: rect.left,
            top: rect.top,
            width: rect.width,
            height: rect.height,
          }
        : null,
    )

    setAskedTopicIds([])
    setShowAllTopics(false)
    setIsResponding(false)
    setPhase('opening')
    onOpenChange?.(true)
    onTriggerOpenReaction?.()

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia(REDUCED_MOTION_QUERY).matches

    if (reduced) {
      setMessages(ABOUT_INTRO_MESSAGES.map((m) => ({ ...m })))
      setPhase('open')
      return
    }

    setMessages([ABOUT_INTRO_MESSAGES[0]])

    const t1 = window.setTimeout(() => {
      setMessages([...ABOUT_INTRO_MESSAGES])
      setPhase('open')
    }, 260)

    timersRef.current.push(t1)
  }, [clearTimers, onOpenChange, onTriggerOpenReaction, phase])

  const handleRequestClose = useCallback(() => {
    if (phase === 'closed' || phase === 'closing') return
    clearTimers()
    setIsResponding(false)

    // Refresh origin rect in case viewport shifted subtly
    const rect = triggerBtnRef.current?.getBoundingClientRect() ?? null
    if (rect) {
      setOriginRect({
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      })
    }

    setPhase('closing')
    onOpenChange?.(false)
  }, [clearTimers, onOpenChange, phase])

  const handleCloseTransitionEnd = useCallback(() => {
    clearTimers()
    setPhase('closed')
    setMessages([])
    setIsResponding(false)
  }, [clearTimers])

  const handleSelectTopic = useCallback(
    (topic) => {
      if (isResponding) return

      const visitorMsg = {
        id: nextId(`visitor-${topic.id}`),
        sender: 'visitor',
        text: topic.prompt,
      }

      setMessages((prev) => [...prev, visitorMsg])
      setAskedTopicIds((prev) => (prev.includes(topic.id) ? prev : [...prev, topic.id]))
      setShowAllTopics(false)

      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia(REDUCED_MOTION_QUERY).matches

      const replyMessages = topic.replies.map((reply, idx) => ({
        id: nextId(`char-${topic.id}-${reply.id}`),
        sender: 'character',
        title: reply.title,
        text: reply.text,
        note: idx === topic.replies.length - 1 ? topic.handwrittenNote : undefined,
      }))

      if (reduced) {
        setMessages((prev) => [...prev, ...replyMessages])
        return
      }

      setIsResponding(true)
      const timer = window.setTimeout(() => {
        setMessages((prev) => [...prev, ...replyMessages])
        setIsResponding(false)
      }, 280)

      timersRef.current.push(timer)
    },
    [isResponding],
  )

  const handleShowAllTopics = useCallback(() => {
    setShowAllTopics(true)
  }, [])

  return (
    <section
      id="about"
      aria-labelledby="about-section-label"
      data-stage={activeStage}
      data-dialog-open={isOpen ? 'true' : 'false'}
      className="about-section relative flex min-h-[100svh] w-full items-center overflow-x-clip border-t border-white/[0.06] py-20 sm:py-24 lg:py-20"
    >
      <h2 id="about-section-label" className="sr-only">
        About Sabareesh
      </h2>

      {/* Stage A — Balanced centered [Character + Bubble] unit on desktop; centered bubble on tablet/mobile */}
      <div
        inert={isOpen}
        className={`about-stage-a mx-auto w-full max-w-[90rem] px-5 sm:px-8 lg:px-9 xl:px-10 ${
          isOpen ? 'about-bg-blurred' : ''
        }`}
      >
        <div className="relative w-full lg:min-h-[60svh]">
          <div className="about-bubble-slot relative z-30 mx-auto w-full max-w-[21rem] sm:max-w-[22.5rem] lg:mx-0 lg:max-w-none">
            <AboutInvitation
              eyebrow={ABOUT_INVITATION.eyebrow}
              mainText={ABOUT_INVITATION.mainText}
              handwrittenCue={ABOUT_INVITATION.handwrittenCue}
              buttonAriaLabel={ABOUT_INVITATION.buttonAriaLabel}
              buttonRef={triggerBtnRef}
              isHidden={phase !== 'closed'}
              onOpen={handleOpen}
            />
          </div>
        </div>
      </div>

      {/* Stages B & C — Liquid-glass FLIP conversation overlay */}
      {phase !== 'closed' && (
        <AboutConversation
          phase={phase}
          originRect={originRect}
          messages={messages}
          topics={ABOUT_TOPICS}
          askedTopicIds={askedTopicIds}
          isResponding={isResponding}
          showAllTopics={showAllTopics}
          onSelectTopic={handleSelectTopic}
          onShowAllTopics={handleShowAllTopics}
          onRequestClose={handleRequestClose}
          onCloseTransitionEnd={handleCloseTransitionEnd}
          restoreFocusRef={triggerBtnRef}
        />
      )}
    </section>
  )
}
