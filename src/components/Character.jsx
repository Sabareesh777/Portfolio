import { useEffect, useRef, useState } from 'react'
import { CHARACTER_ASSETS, CHARACTER_TIMINGS } from '../data/hero'

const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)'
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'
const IRIS_LERP = 0.16
const EPSILON = 0.004

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value))
}

export default function Character({ activeState = 'idle', onActivate }) {
  const rootRef = useRef(null)
  const stageRef = useRef(null)
  const leftIrisRef = useRef(null)
  const rightIrisRef = useRef(null)

  const [isVisible, setIsVisible] = useState(true)
  const [isTabVisible, setIsTabVisible] = useState(() =>
    typeof document === 'undefined' ? true : !document.hidden,
  )
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window === 'undefined' || !window.matchMedia
      ? false
      : window.matchMedia(REDUCED_MOTION_QUERY).matches,
  )
  const [isBlinking, setIsBlinking] = useState(false)

  const motionActive = isVisible && isTabVisible && !reducedMotion
  const canBlink = motionActive && activeState === 'idle'
  const showBlink = canBlink && isBlinking
  const trackingActive = motionActive && activeState === 'idle'

  const { eyeSystem, states, width, height } = CHARACTER_ASSETS
  const { left: leftEye, right: rightEye } = eyeSystem.eyes
  const activeMeta = states[activeState] ?? states.idle

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined

    const motionQuery = window.matchMedia(REDUCED_MOTION_QUERY)
    const handleMotionChange = (event) => {
      setReducedMotion(event.matches)
    }

    const handleVisibilityChange = () => {
      setIsTabVisible(!document.hidden)
    }

    motionQuery.addEventListener('change', handleMotionChange)
    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [])

  useEffect(() => {
    const node = rootRef.current
    if (!node || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.05 },
    )

    observer.observe(node)

    return () => {
      observer.disconnect()
    }
  }, [])

  // Natural randomized eyelid-only blinking (2.8–5.8s interval, ~120ms closed)
  useEffect(() => {
    if (!canBlink) {
      return undefined
    }

    let nextBlinkTimer = null
    let reopenTimer = null

    const scheduleNextBlink = () => {
      const span = CHARACTER_TIMINGS.blinkMaxMs - CHARACTER_TIMINGS.blinkMinMs
      const delay = CHARACTER_TIMINGS.blinkMinMs + Math.random() * span

      nextBlinkTimer = window.setTimeout(() => {
        setIsBlinking(true)
        reopenTimer = window.setTimeout(() => {
          setIsBlinking(false)
          scheduleNextBlink()
        }, CHARACTER_TIMINGS.blinkCloseMs)
      }, delay)
    }

    scheduleNextBlink()

    return () => {
      window.clearTimeout(nextBlinkTimer)
      window.clearTimeout(reopenTimer)
    }
  }, [canBlink])

  // Independent rAF iris tracking ONLY — complete character portrait remains 100% stationary
  useEffect(() => {
    const leftNode = leftIrisRef.current
    const rightNode = rightIrisRef.current

    const resetIrises = () => {
      if (leftNode) leftNode.style.transform = ''
      if (rightNode) rightNode.style.transform = ''
    }

    if (!trackingActive || typeof window === 'undefined' || !window.matchMedia) {
      resetIrises()
      return undefined
    }

    const pointerQuery = window.matchMedia(FINE_POINTER_QUERY)
    let pointerEnabled = pointerQuery.matches
    let rafId = null

    const target = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }

    const applyFrame = () => {
      const dx = target.x - current.x
      const dy = target.y - current.y

      if (Math.abs(dx) < EPSILON && Math.abs(dy) < EPSILON) {
        current.x = target.x
        current.y = target.y
        rafId = null
      } else {
        current.x += dx * IRIS_LERP
        current.y += dy * IRIS_LERP
        rafId = window.requestAnimationFrame(applyFrame)
      }

      if (leftNode) {
        const lx = current.x * leftEye.maxXPct
        const ly = current.y * leftEye.maxYPct
        leftNode.style.transform = `translate3d(${lx.toFixed(3)}%, ${ly.toFixed(3)}%, 0)`
      }

      if (rightNode) {
        const rx = current.x * rightEye.maxXPct
        const ry = current.y * rightEye.maxYPct
        rightNode.style.transform = `translate3d(${rx.toFixed(3)}%, ${ry.toFixed(3)}%, 0)`
      }
    }

    const startLoop = () => {
      if (rafId === null && pointerEnabled) {
        rafId = window.requestAnimationFrame(applyFrame)
      }
    }

    const handlePointerMove = (event) => {
      if (!pointerEnabled || event.pointerType === 'touch') return
      const stage = stageRef.current
      if (!stage) return

      const rect = stage.getBoundingClientRect()
      // Exact midpoint between left (486, 639) and right (679, 626) eye centers
      const eyeMidX = rect.left + rect.width * 0.5364
      const eyeMidY = rect.top + rect.height * 0.4368

      const dx = event.clientX - eyeMidX
      const dy = event.clientY - eyeMidY
      const angle = Math.atan2(dy, dx)
      const refRadius = Math.max(Math.min(window.innerWidth, window.innerHeight) * 0.34, 180)
      const strength = clamp(Math.hypot(dx, dy) / refRadius, 0, 1)

      target.x = Math.cos(angle) * strength
      target.y = Math.sin(angle) * strength
      startLoop()
    }

    const handlePointerLeave = () => {
      target.x = 0
      target.y = 0
      startLoop()
    }

    const handlePointerQueryChange = (event) => {
      pointerEnabled = event.matches
      if (!pointerEnabled) {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId)
          rafId = null
        }
        target.x = 0
        target.y = 0
        current.x = 0
        current.y = 0
        resetIrises()
      }
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('mouseleave', handlePointerLeave)
    pointerQuery.addEventListener('change', handlePointerQueryChange)

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
      }
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('mouseleave', handlePointerLeave)
      pointerQuery.removeEventListener('change', handlePointerQueryChange)
      resetIrises()
    }
  }, [trackingActive, leftEye.maxXPct, leftEye.maxYPct, rightEye.maxXPct, rightEye.maxYPct])

  const irisOffsetTransform = `translate(${eyeSystem.irisOffsetX}, ${eyeSystem.irisOffsetY})`

  return (
    <div
      ref={rootRef}
      data-state={activeState}
      className="relative mx-auto w-full max-w-[20rem] sm:max-w-[24rem] lg:mx-0 lg:ml-auto lg:max-w-[29rem] xl:max-w-[33rem]"
    >
      {/* Screen-reader announcement for user-triggered reactions only (never automatic blinks) */}
      <span className="sr-only" aria-live="polite">
        {activeState === 'celebrate'
          ? 'Character is celebrating.'
          : activeState === 'thumbs-up'
            ? 'Character gives a thumbs up.'
            : ''}
      </span>

      <button
        type="button"
        onClick={onActivate}
        aria-label={`Interact with Sabareesh character — current state: ${activeMeta.label}. Press to cycle reaction.`}
        className="relative block aspect-[1086/1432] w-full cursor-pointer appearance-none overflow-hidden border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-amber)] max-lg:[mask-image:linear-gradient(to_bottom,black_84%,transparent_100%)]"
      >
        {/* Exact 1086×1448 coordinate stage (bottom ~16px tucked cleanly by outer overflow-hidden) */}
        <div
          ref={stageRef}
          className="relative w-full"
          style={{ aspectRatio: `${width} / ${height}` }}
        >
          {/* Layer 1: White sclera shapes */}
          <img
            src={eyeSystem.sclera}
            alt=""
            aria-hidden="true"
            width={width}
            height={height}
            loading="eager"
            decoding="async"
            draggable={false}
            className="char-layer char-layer-sclera"
          />

          {/* Layer 2: Two independently moving instances of the unmodified circular iris asset */}
          <div
            ref={leftIrisRef}
            aria-hidden="true"
            className="char-iris-slot"
            style={{
              left: leftEye.leftPct,
              top: leftEye.topPct,
              width: leftEye.boxWidthPct,
            }}
          >
            <img
              src={eyeSystem.iris}
              alt=""
              aria-hidden="true"
              width="1254"
              height="1254"
              loading="eager"
              decoding="async"
              draggable={false}
              className="char-iris-img"
              style={{ transform: irisOffsetTransform }}
            />
          </div>

          <div
            ref={rightIrisRef}
            aria-hidden="true"
            className="char-iris-slot"
            style={{
              left: rightEye.leftPct,
              top: rightEye.topPct,
              width: rightEye.boxWidthPct,
            }}
          >
            <img
              src={eyeSystem.iris}
              alt=""
              aria-hidden="true"
              width="1254"
              height="1254"
              loading="eager"
              decoding="async"
              draggable={false}
              className="char-iris-img"
              style={{ transform: irisOffsetTransform }}
            />
          </div>

          {/* Layer 2.5: Eyelid-only blink overlay behind face-mask so real lashes & frames clip naturally.
              Two CSS-clipped slices of the untouched eyelids-closed.png align precisely to sclera.png. */}
          <img
            src={eyeSystem.eyelidsClosed}
            alt=""
            aria-hidden="true"
            width={width}
            height={height}
            loading="eager"
            decoding="async"
            draggable={false}
            data-blinking={showBlink ? 'true' : 'false'}
            className="char-layer char-layer-eyelids char-layer-eyelids-left"
          />
          <img
            src={eyeSystem.eyelidsClosed}
            alt=""
            aria-hidden="true"
            width={width}
            height={height}
            loading="eager"
            decoding="async"
            draggable={false}
            data-blinking={showBlink ? 'true' : 'false'}
            className="char-layer char-layer-eyelids char-layer-eyelids-right"
          />

          {/* Layer 3: Stationary foreground portrait mask (occludes iris & eyelid edges naturally) */}
          <img
            src={eyeSystem.faceMask}
            alt=""
            aria-hidden="true"
            width={width}
            height={height}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            draggable={false}
            className="char-layer char-layer-mask"
          />

          {/* Layer 4: Expression reaction overlays (above stationary eye system) */}
          <img
            src={states.celebrate.src}
            alt=""
            aria-hidden="true"
            width={width}
            height={height}
            loading="eager"
            decoding="async"
            draggable={false}
            data-visible={activeState === 'celebrate' ? 'true' : 'false'}
            className="char-layer char-layer-reaction"
          />
          <img
            src={states['thumbs-up'].src}
            alt=""
            aria-hidden="true"
            width={width}
            height={height}
            loading="eager"
            decoding="async"
            draggable={false}
            data-visible={activeState === 'thumbs-up' ? 'true' : 'false'}
            className="char-layer char-layer-reaction"
          />
        </div>
      </button>
    </div>
  )
}
