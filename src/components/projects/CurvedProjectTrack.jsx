import { useCallback, useEffect, useRef, useState } from 'react'
import ProjectGalleryItem from './ProjectGalleryItem'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'
const LERP_FACTOR = 0.12
const EPSILON = 0.001
const DRAG_CLICK_THRESHOLD = 6

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value))
}

function getArcParams(viewportWidth) {
  if (viewportWidth >= 1024) {
    return {
      slotX: Math.min(viewportWidth * 0.41, 560),
      depthStep: 230,
      angleStep: 26,
      scaleStep: 0.13,
      dragScale: 360,
    }
  }
  if (viewportWidth >= 768) {
    return {
      slotX: viewportWidth * 0.48,
      depthStep: 150,
      angleStep: 22,
      scaleStep: 0.16,
      dragScale: 290,
    }
  }
  return {
    slotX: viewportWidth * 0.72,
    depthStep: 95,
    angleStep: 18,
    scaleStep: 0.18,
    dragScale: 220,
  }
}

export default function CurvedProjectTrack({
  projects,
  activeIndex,
  targetSignal,
  onActiveChange,
  onOpenProject,
}) {
  const stageRef = useRef(null)
  const slideRefs = useRef([])
  const virtualIndexRef = useRef(activeIndex)
  const targetIndexRef = useRef(activeIndex)
  const lastReportedRef = useRef(activeIndex)
  const rafRef = useRef(null)
  const snapTimerRef = useRef(null)

  const dragStateRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    startTarget: 0,
    totalMove: 0,
    lastX: 0,
    lastTime: 0,
    velocityX: 0,
  })

  const [isDragging, setIsDragging] = useState(false)
  const maxIndex = Math.max(0, projects.length - 1)

  const applyTransforms = useCallback(() => {
    const params = getArcParams(window.innerWidth)
    const vIdx = virtualIndexRef.current

    for (let i = 0; i < projects.length; i += 1) {
      const node = slideRefs.current[i]
      if (!node) continue

      const d = i - vIdx
      const absD = Math.abs(d)

      // Concave amphitheatre projection:
      // center (d = 0) faces straight at viewer; neighbours recede in Z and rotate inward
      const tx = d * params.slotX * (1 - Math.min(absD, 3) * 0.08)
      const tz = -Math.pow(absD, 1.28) * params.depthStep
      const ry = -clamp(d * params.angleStep, -64, 64)
      const sc = Math.max(0.64, 1 - absD * params.scaleStep)
      const op = absD > 2.65 ? 0 : Math.max(0.18, 1 - Math.max(0, absD - 0.85) * 0.36)
      const zIndex = 100 - Math.round(absD * 12)

      node.style.transform = `translate3d(-50%, -50%, 0) translate3d(${tx.toFixed(1)}px, 0px, ${tz.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) scale(${sc.toFixed(4)})`
      node.style.opacity = op.toFixed(3)
      node.style.zIndex = String(zIndex)
      node.style.pointerEvents = op > 0.05 ? 'auto' : 'none'
    }
  }, [projects.length])

  const stopLoop = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
  }, [])

  const startLoop = useCallback(() => {
    if (rafRef.current !== null) return

    const tick = () => {
      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia(REDUCED_MOTION_QUERY).matches

      const current = virtualIndexRef.current
      const target = targetIndexRef.current
      const diff = target - current

      if (reduced || Math.abs(diff) < EPSILON) {
        virtualIndexRef.current = target
        rafRef.current = null
      } else {
        virtualIndexRef.current = current + diff * LERP_FACTOR
        rafRef.current = window.requestAnimationFrame(tick)
      }

      applyTransforms()

      const rounded = clamp(Math.round(virtualIndexRef.current), 0, maxIndex)
      if (rounded !== lastReportedRef.current) {
        lastReportedRef.current = rounded
        onActiveChange(rounded)
      }
    }

    rafRef.current = window.requestAnimationFrame(tick)
  }, [applyTransforms, maxIndex, onActiveChange])

  const scheduleSnap = useCallback(
    (delayMs = 135) => {
      window.clearTimeout(snapTimerRef.current)
      snapTimerRef.current = window.setTimeout(() => {
        targetIndexRef.current = clamp(Math.round(targetIndexRef.current), 0, maxIndex)
        startLoop()
      }, delayMs)
    },
    [maxIndex, startLoop],
  )

  // Initial placement & resize recalculation (never resets active index on theme switch)
  useEffect(() => {
    applyTransforms()
    const handleResize = () => {
      applyTransforms()
    }
    window.addEventListener('resize', handleResize, { passive: true })
    return () => {
      window.removeEventListener('resize', handleResize)
      window.clearTimeout(snapTimerRef.current)
      stopLoop()
    }
  }, [applyTransforms, stopLoop])

  // Respond to external target changes (prev/next buttons, keyboard, header menu)
  useEffect(() => {
    if (!targetSignal) return
    window.clearTimeout(snapTimerRef.current)
    targetIndexRef.current = clamp(targetSignal.index, 0, maxIndex)
    startLoop()
  }, [maxIndex, startLoop, targetSignal])

  // Mouse wheel & horizontal trackpad navigation
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return undefined

    const handleWheel = (event) => {
      event.preventDefault()
      const rawDelta =
        Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY
      if (rawDelta === 0) return

      const step = clamp(rawDelta / 360, -0.85, 0.85)
      targetIndexRef.current = clamp(targetIndexRef.current + step, 0, maxIndex)
      startLoop()
      scheduleSnap(140)
    }

    stage.addEventListener('wheel', handleWheel, { passive: false })
    return () => {
      stage.removeEventListener('wheel', handleWheel)
    }
  }, [maxIndex, scheduleSnap, startLoop])

  const handlePointerDown = (event) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return
    window.clearTimeout(snapTimerRef.current)
    dragStateRef.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      startTarget: targetIndexRef.current,
      totalMove: 0,
      lastX: event.clientX,
      lastTime: performance.now(),
      velocityX: 0,
    }
    setIsDragging(true)
  }

  const handlePointerMove = (event) => {
    const drag = dragStateRef.current
    if (!drag.active || drag.pointerId !== event.pointerId) return

    const dx = event.clientX - drag.startX
    drag.totalMove = Math.max(drag.totalMove, Math.abs(dx))

    const now = performance.now()
    const dt = Math.max(1, now - drag.lastTime)
    drag.velocityX = (event.clientX - drag.lastX) / dt
    drag.lastX = event.clientX
    drag.lastTime = now

    const { dragScale } = getArcParams(window.innerWidth)
    targetIndexRef.current = clamp(drag.startTarget - dx / dragScale, 0, maxIndex)
    startLoop()
  }

  const finishDrag = (event) => {
    const drag = dragStateRef.current
    if (!drag.active || (event && drag.pointerId !== event.pointerId)) return

    drag.active = false
    drag.pointerId = null
    setIsDragging(false)

    // Light flick momentum bias, then clean integer snap
    const flick = clamp(-drag.velocityX * 0.45, -0.65, 0.65)
    targetIndexRef.current = clamp(Math.round(targetIndexRef.current + flick), 0, maxIndex)
    startLoop()
  }

  const handleSlideSelect = (idx, slug) => {
    if (dragStateRef.current.totalMove > DRAG_CLICK_THRESHOLD) {
      dragStateRef.current.totalMove = 0
      return
    }

    if (idx === lastReportedRef.current) {
      onOpenProject(slug)
    } else {
      window.clearTimeout(snapTimerRef.current)
      targetIndexRef.current = idx
      startLoop()
    }
  }

  return (
    <div
      ref={stageRef}
      data-dragging={isDragging ? 'true' : 'false'}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      onPointerLeave={finishDrag}
      className="pg-stage"
      role="region"
      aria-roledescription="carousel"
      aria-label="Curved 3D project gallery"
    >
      <div className="pg-track">
        {projects.map((project, idx) => (
          <ProjectGalleryItem
            key={project.slug}
            project={project}
            isActive={idx === activeIndex}
            slideRef={(el) => {
              slideRefs.current[idx] = el
            }}
            onSelect={() => handleSlideSelect(idx, project.slug)}
          />
        ))}
      </div>
    </div>
  )
}
