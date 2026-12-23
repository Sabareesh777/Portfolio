import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { CHARACTER_TIMINGS, REACTION_SEQUENCE } from '../data/hero'
import About from './About'
import Character from './Character'
import Hero from './Hero'
import Skills from './Skills'

// Target width of Zone A (left Character slot) in the Skills three-zone layout
function getSkillsFrameWidth(viewportWidth) {
  if (viewportWidth >= 1536) return 410
  if (viewportWidth >= 1280) return 380
  if (viewportWidth >= 1152) return 340
  return 280
}

// Target width of the Character when hosting the About conversation dialog on desktop
function getDialogHostWidth(viewportWidth) {
  if (viewportWidth >= 1440) return 440
  if (viewportWidth >= 1280) return 410
  return 320
}

export default function PortfolioStage({
  isAboutOpen = false,
  onAboutOpenChange,
  onNavigate,
}) {
  const [characterState, setCharacterState] = useState('idle')
  const [activeStage, setActiveStage] = useState('hero')
  const [transitionsReady, setTransitionsReady] = useState(false)

  const stageRootRef = useRef(null)
  const trackRef = useRef(null)
  const slotRef = useRef(null)
  const reactionTimerRef = useRef(null)
  const reactionIndexRef = useRef(-1)

  useEffect(() => {
    return () => {
      window.clearTimeout(reactionTimerRef.current)
    }
  }, [])

  // Compute exact numeric px travel distances & scales for all three stages
  // (Hero right -> About center / Dialog host left -> Skills left) so CSS
  // interpolates pure px <-> px transforms cleanly across all browsers.
  useLayoutEffect(() => {
    const track = trackRef.current
    const slot = slotRef.current
    if (!track || !slot) return undefined

    const updateMetrics = () => {
      const slotW = slot.offsetWidth
      const slotH = slot.offsetHeight
      const trackW = track.clientWidth
      const vw = window.innerWidth
      const vh = window.innerHeight
      const safeTop = 76
      const safeBottom = 24
      const bandCenter = safeTop + (vh - safeTop - safeBottom) * 0.5

      // Hero (right, scale 1)
      const maxX = Math.max(0, trackW - slotW)

      // About Stage A — center the COMBINED [Character + gap + Invitation Bubble] pair
      const bubbleW = vw >= 1280 ? 360 : 336
      const bubbleGap = vw >= 1280 ? 32 : 24
      const aboutScale = vw >= 1280 ? 0.9 : 0.84
      const aboutScaledW = slotW * aboutScale
      const pairW = aboutScaledW + bubbleGap + bubbleW
      const pairLeft = Math.max(0, (trackW - pairW) * 0.5)
      const aboutX = pairLeft
      const aboutY = 0
      const bubbleX = pairLeft + aboutScaledW + bubbleGap

      // About Stage B/C host (shifted cleanly left beside the liquid-glass conversation panel)
      const targetDialogW = getDialogHostWidth(vw)
      const dialogScale = slotW > 0 ? Math.min(0.96, Math.max(0.68, targetDialogW / slotW)) : 0.85
      const dialogScaledH = slotH * dialogScale
      const dialogX = Math.max(0, Math.min(trackW * 0.03, 36))
      const dialogBottom = bandCenter + dialogScaledH * 0.5
      const dialogY = Math.min(0, dialogBottom - vh)

      // Skills Zone A (left, beside tall radial wheel)
      const targetFrameW = getSkillsFrameWidth(vw)
      const skillsScale = slotW > 0 ? Math.min(1, Math.max(0.62, targetFrameW / slotW)) : 1
      const scaledH = slotH * skillsScale
      const targetBottom = bandCenter + scaledH * 0.5
      const skillsY = Math.min(0, targetBottom - vh)

      slot.style.setProperty('--char-max-x', `${maxX.toFixed(1)}px`)
      slot.style.setProperty('--char-about-x', `${aboutX.toFixed(1)}px`)
      slot.style.setProperty('--char-about-y', `${aboutY.toFixed(1)}px`)
      slot.style.setProperty('--char-about-scale', aboutScale.toFixed(4))
      slot.style.setProperty('--char-dialog-x', `${dialogX.toFixed(1)}px`)
      slot.style.setProperty('--char-dialog-y', `${dialogY.toFixed(1)}px`)
      slot.style.setProperty('--char-dialog-scale', dialogScale.toFixed(4))
      slot.style.setProperty('--char-skills-scale', skillsScale.toFixed(4))
      slot.style.setProperty('--char-skills-y', `${skillsY.toFixed(1)}px`)

      if (stageRootRef.current) {
        stageRootRef.current.style.setProperty('--about-bubble-x', `${bubbleX.toFixed(1)}px`)
        stageRootRef.current.style.setProperty('--about-bubble-w', `${bubbleW.toFixed(0)}px`)
      }
    }

    updateMetrics()

    let observer = null
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(updateMetrics)
      observer.observe(track)
      observer.observe(slot)
    }
    window.addEventListener('resize', updateMetrics, { passive: true })

    // Enable CSS transitions after initial placement paints so page load never slides in
    const rafId = window.requestAnimationFrame(() => {
      setTransitionsReady(true)
    })

    return () => {
      window.cancelAnimationFrame(rafId)
      if (observer) observer.disconnect()
      window.removeEventListener('resize', updateMetrics)
    }
  }, [])

  // Track Hero (#top), About (#about), and Skills (#skills) in the primary reading band
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return undefined
    }

    const ids = ['top', 'about', 'skills']
    const targets = ids.map((id) => document.getElementById(id)).filter(Boolean)

    if (targets.length === 0) {
      return undefined
    }

    const visibleHeights = new Map(targets.map((el) => [el.id, 0]))

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleHeights.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRect.height : 0,
          )
        }

        let bestId = null
        let bestHeight = 0
        for (const [id, height] of visibleHeights.entries()) {
          if (height > bestHeight) {
            bestHeight = height
            bestId = id
          }
        }

        if (bestId === 'skills') {
          setActiveStage('skills')
        } else if (bestId === 'about') {
          setActiveStage('about')
        } else if (bestId === 'top') {
          setActiveStage('hero')
        }
      },
      {
        rootMargin: '-20% 0px -35% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      },
    )

    for (const target of targets) {
      observer.observe(target)
    }

    return () => {
      observer.disconnect()
    }
  }, [])

  // Each click/activation immediately replaces the current reaction and resets the inactivity timer
  const handleCharacterActivate = useCallback(() => {
    window.clearTimeout(reactionTimerRef.current)

    reactionIndexRef.current = (reactionIndexRef.current + 1) % REACTION_SEQUENCE.length
    const nextState = REACTION_SEQUENCE[reactionIndexRef.current]
    setCharacterState(nextState)

    reactionTimerRef.current = window.setTimeout(() => {
      setCharacterState('idle')
      reactionTimerRef.current = null
    }, CHARACTER_TIMINGS.reactionDurationMs)
  }, [])

  // Approved brief thumbs-up when opening About conversation — never interrupts an active reaction
  const handleOpenThumbsUp = useCallback(() => {
    if (reactionTimerRef.current !== null) return
    setCharacterState('thumbs-up')
    reactionTimerRef.current = window.setTimeout(() => {
      setCharacterState('idle')
      reactionTimerRef.current = null
    }, CHARACTER_TIMINGS.reactionDurationMs)
  }, [])

  // Passive CTA hover/focus hint never overrides an active click/tap reaction timer
  const handlePositiveHint = useCallback((active) => {
    if (reactionTimerRef.current !== null) return
    setCharacterState(active ? 'thumbs-up' : 'idle')
  }, [])

  const charStage = isAboutOpen ? 'about-dialog' : activeStage

  return (
    <div
      ref={stageRootRef}
      className="portfolio-stage relative flex w-full flex-col overflow-x-clip lg:block"
      data-stage={activeStage}
      data-about-open={isAboutOpen ? 'true' : 'false'}
      data-ready={transitionsReady ? 'true' : 'false'}
    >
      {/* Dedicated GPU atmospheric backdrop layer — clipped so subtle zoom never overflows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="stage-bg-zoom hero-atmosphere" />
      </div>

      {/* Hero (kept first in DOM; inert + softly blurred while About conversation is open) */}
      <div
        inert={isAboutOpen}
        className={`relative z-10 order-2 lg:order-none ${isAboutOpen ? 'about-bg-blurred' : 'about-bg-clear'}`}
      >
        <Hero
          onPositiveHint={handlePositiveHint}
          activeStage={activeStage}
          onNavigate={onNavigate}
        />
      </div>

      {/* Single shared Character instance — unframed across Hero (right), About (center/host), Skills (left) */}
      <div
        className={`stage-character-layer order-1 pt-24 lg:order-none lg:pt-0 ${
          isAboutOpen ? 'stage-character-elevated' : ''
        }`}
      >
        <div className="stage-sticky-frame">
          <div className="mx-auto flex h-full w-full max-w-[90rem] items-end px-5 sm:px-8 lg:px-9 xl:px-10">
            <div ref={trackRef} className="stage-track">
              <div
                ref={slotRef}
                className="stage-character-slot"
                data-stage={charStage}
                data-ready={transitionsReady ? 'true' : 'false'}
              >
                <div className="relative z-10">
                  <Character
                    activeState={characterState}
                    onActivate={handleCharacterActivate}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About (#about) — no z-index on this wrapper so fixed scrim (z-40) & dialog (z-50) layer above Character (z-45) */}
      <div className="relative order-3 lg:order-none">
        <About
          activeStage={activeStage}
          isOpen={isAboutOpen}
          onOpenChange={onAboutOpenChange}
          onTriggerOpenReaction={handleOpenThumbsUp}
        />
      </div>

      {/* Skills (#skills) */}
      <div
        inert={isAboutOpen}
        className={`relative z-10 order-4 lg:order-none ${isAboutOpen ? 'about-bg-blurred' : 'about-bg-clear'}`}
      >
        <Skills activeStage={activeStage} transitionsReady={transitionsReady} />
      </div>
    </div>
  )
}
