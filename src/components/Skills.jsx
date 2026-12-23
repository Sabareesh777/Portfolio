import { useCallback, useEffect, useRef, useState } from 'react'
import { DEFAULT_SKILL_CATEGORY_ID, SKILL_CATEGORIES } from '../data/skills'
import SkillDetails from './SkillDetails'
import SkillsArc from './SkillsArc'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'
const REVEAL_LOCK_MS = 780

export default function Skills({ activeStage = 'hero', transitionsReady = false }) {
  const sectionRef = useRef(null)
  const revealTimerRef = useRef(null)
  const compactRevealedRef = useRef(false)

  const [activeId, setActiveId] = useState(DEFAULT_SKILL_CATEGORY_ID)
  const [compactRevealed, setCompactRevealed] = useState(false)
  const [isLocked, setIsLocked] = useState(false)

  const isDesktopSkillsActive = activeStage === 'skills'

  // Brief interaction lock during the coordinated desktop scene zoom-in so grazing
  // mid-transition never flickers the right-side readout before settling.
  useEffect(() => {
    window.clearTimeout(revealTimerRef.current)

    if (!isDesktopSkillsActive || !transitionsReady) {
      return undefined
    }

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia(REDUCED_MOTION_QUERY).matches

    if (reduced) {
      return undefined
    }

    const startId = window.requestAnimationFrame(() => {
      setIsLocked(true)
    })

    revealTimerRef.current = window.setTimeout(() => {
      setIsLocked(false)
      revealTimerRef.current = null
    }, REVEAL_LOCK_MS)

    return () => {
      window.cancelAnimationFrame(startId)
      window.clearTimeout(revealTimerRef.current)
      revealTimerRef.current = null
    }
  }, [isDesktopSkillsActive, transitionsReady])

  // Mobile/tablet one-time compact arch reveal
  useEffect(() => {
    const node = sectionRef.current
    if (!node || compactRevealedRef.current) return undefined

    const triggerCompactReveal = () => {
      if (compactRevealedRef.current) return
      compactRevealedRef.current = true
      setCompactRevealed(true)
    }

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      triggerCompactReveal()
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          triggerCompactReveal()
          observer.disconnect()
        }
      },
      { threshold: 0.16 },
    )

    observer.observe(node)

    return () => {
      observer.disconnect()
    }
  }, [])

  const activeCategory =
    SKILL_CATEGORIES.find((cat) => cat.id === activeId) ?? SKILL_CATEGORIES[0]

  const handleSelect = useCallback(
    (categoryId) => {
      if (isLocked) return
      setActiveId((prev) => (prev === categoryId ? prev : categoryId))
    },
    [isLocked],
  )

  return (
    <section
      ref={sectionRef}
      id="skills"
      aria-labelledby="skills-heading"
      data-stage={activeStage}
      data-ready={transitionsReady ? 'true' : 'false'}
      data-compact-revealed={compactRevealed ? 'true' : 'false'}
      className="skills-section relative flex min-h-[100svh] w-full items-center overflow-x-clip border-t border-white/[0.06] py-16 sm:py-20 lg:pt-20 lg:pb-8"
    >
      {/* Subtle screen-reader announcement when category selection changes */}
      <span className="sr-only" aria-live="polite">
        {`Selected category: ${activeCategory.label}`}
      </span>

      {/* Three-zone desktop composition: [Zone A: Character Frame] [Zone B: Radial Wheel] [Zone C: Content Panel] */}
      <div className="skills-three-zone mx-auto grid w-full max-w-[90rem] grid-cols-1 items-center gap-8 px-5 sm:px-8 lg:gap-5 lg:px-9 xl:gap-8 xl:px-10 2xl:gap-10">
        {/* Zone A spacer reserves exact left-side column for the shared framed Character on lg+ */}
        <div aria-hidden="true" className="hidden lg:block" />

        {/* Zone B (Desktop middle) / Stacked Mobile-Tablet header + compact arch + content */}
        <div className="relative z-30 flex w-full flex-col items-center lg:justify-self-center">
          {/* Mobile & tablet header above the compact curved arch */}
          <div className="mb-6 flex w-full max-w-[29rem] flex-col items-center text-center lg:hidden">
            <p className="m-0 flex items-center gap-2.5 font-mono text-[11px] tracking-[0.14em] text-[var(--ink-subtle)] uppercase sm:text-[12px]">
              <span aria-hidden="true" className="h-px w-6 bg-[var(--accent-amber)]" />
              <span>02 · Capabilities</span>
            </p>
            <h2
              id="skills-heading-compact"
              className="mt-2.5 mb-0 text-[clamp(1.75rem,3.6vw,2.25rem)] leading-[1.08] font-medium tracking-[-0.03em] text-[var(--ink-primary)]"
            >
              Skills &amp; stack
            </h2>
          </div>

          <div className="skills-wheel-zone flex w-full justify-center">
            <SkillsArc
              categories={SKILL_CATEGORIES}
              activeId={activeId}
              isLocked={isLocked}
              compactRevealed={compactRevealed}
              onSelect={handleSelect}
            >
              {/* Mobile/tablet content sits cleanly underneath the compact curved arch */}
              <div className="mt-6 w-full max-w-[29rem] px-1 sm:mt-7 lg:hidden">
                <SkillDetails
                  category={activeCategory}
                  totalCount={SKILL_CATEGORIES.length}
                  panelId="skill-details-panel-compact"
                />
              </div>
            </SkillsArc>
          </div>
        </div>

        {/* Zone C (Desktop right): dedicated editorial Content Panel separate from the wheel */}
        <div className="skills-panel-zone relative z-30 hidden w-full lg:block">
          <div className="skills-content-rail">
            <div className="mb-7 flex flex-col items-start text-left">
              <p className="m-0 flex items-center gap-2.5 font-mono text-[11px] tracking-[0.15em] text-[var(--ink-subtle)] uppercase">
                <span aria-hidden="true" className="h-px w-6 bg-[var(--accent-amber)]" />
                <span>02 · Capabilities</span>
              </p>
              <h2
                id="skills-heading"
                className="mt-2.5 mb-0 text-[clamp(1.85rem,2.6vw,2.4rem)] leading-[1.08] font-medium tracking-[-0.03em] text-[var(--ink-primary)]"
              >
                Skills &amp; stack
              </h2>
            </div>

            <SkillDetails
              category={activeCategory}
              totalCount={SKILL_CATEGORIES.length}
              panelId="skill-details-panel"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
