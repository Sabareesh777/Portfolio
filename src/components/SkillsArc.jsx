import { useMemo, useRef } from 'react'
import SkillSegment from './SkillSegment'

function polar(cx, cy, radius, angleDeg) {
  const rad = (angleDeg * Math.PI) / 180
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad),
  }
}

function buildSegments(count, startAngle, endAngle, gapDeg) {
  const totalSpan = Math.abs(endAngle - startAngle)
  const dir = endAngle >= startAngle ? 1 : -1
  const segSpan = (totalSpan - gapDeg * (count - 1)) / count
  return Array.from({ length: count }, (_, idx) => {
    const start = startAngle + dir * idx * (segSpan + gapDeg)
    const end = start + dir * segSpan
    return {
      start,
      end,
      mid: (start + end) * 0.5,
    }
  })
}

function buildTicks(cx, cy, radius, startAngle, endAngle, stepDeg, length) {
  const minA = Math.min(startAngle, endAngle)
  const maxA = Math.max(startAngle, endAngle)
  const ticks = []
  for (let angle = minA; angle <= maxA + 0.01; angle += stepDeg) {
    const p1 = polar(cx, cy, radius, angle)
    const p2 = polar(cx, cy, radius + length, angle)
    ticks.push({ angle, x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y })
  }
  return ticks
}

function arcLinePath(cx, cy, radius, startAngle, endAngle) {
  const minA = Math.min(startAngle, endAngle)
  const maxA = Math.max(startAngle, endAngle)
  const p1 = polar(cx, cy, radius, minA)
  const p2 = polar(cx, cy, radius, maxA)
  const largeArc = maxA - minA > 180 ? 1 : 0
  return `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)} A ${radius} ${radius} 0 ${largeArc} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`
}

// Desktop middle zone: tightly framed tall open "(" radial wheel (172° span, 01 top → 06 bottom)
// with zero wasted interior width so Zone C sits cleanly beside it as a separate Content Panel.
const DESKTOP = {
  vw: 394,
  vh: 740,
  cx: 370,
  cy: 370,
  innerR: 238,
  outerR: 326,
  start: 266,
  end: 94,
  gap: 3.2,
}

// Mobile / Tablet: enlarged open top-facing curved arch with >= 47×49px wedge touch targets
const COMPACT = {
  vw: 380,
  vh: 196,
  cx: 190,
  cy: 198,
  innerR: 112,
  outerR: 168,
  start: -164,
  end: -16,
  gap: 3.4,
}

export default function SkillsArc({
  categories,
  activeId,
  isLocked,
  compactRevealed,
  onSelect,
  children,
}) {
  const desktopRefs = useRef([])
  const compactRefs = useRef([])

  const desktopGeom = useMemo(() => {
    const segments = buildSegments(categories.length, DESKTOP.start, DESKTOP.end, DESKTOP.gap)
    const ticks = buildTicks(DESKTOP.cx, DESKTOP.cy, DESKTOP.outerR + 14, DESKTOP.start, DESKTOP.end, 6, 6)
    const innerGuide = arcLinePath(DESKTOP.cx, DESKTOP.cy, DESKTOP.innerR - 14, DESKTOP.start, DESKTOP.end)
    const outerGuide = arcLinePath(DESKTOP.cx, DESKTOP.cy, DESKTOP.outerR + 24, DESKTOP.start, DESKTOP.end)
    return { segments, ticks, innerGuide, outerGuide }
  }, [categories.length])

  const compactGeom = useMemo(() => {
    const segments = buildSegments(categories.length, COMPACT.start, COMPACT.end, COMPACT.gap)
    const ticks = buildTicks(COMPACT.cx, COMPACT.cy, COMPACT.outerR + 8, COMPACT.start, COMPACT.end, 8, 5)
    const innerGuide = arcLinePath(COMPACT.cx, COMPACT.cy, COMPACT.innerR - 10, COMPACT.start, COMPACT.end)
    return { segments, ticks, innerGuide }
  }, [categories.length])

  const handleKeyDown = (event, index, refs) => {
    const total = categories.length
    let nextIndex = null

    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIndex = (index + 1) % total
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + total) % total
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = total - 1
    }

    if (nextIndex !== null) {
      event.preventDefault()
      const nextCategory = categories[nextIndex]
      onSelect(nextCategory.id)
      const el = refs.current[nextIndex]
      if (el) el.focus()
    }
  }

  return (
    <div
      className="skills-arc-root relative flex w-full flex-col items-center"
      data-compact-revealed={compactRevealed ? 'true' : 'false'}
    >
      {/* DESKTOP & LAPTOP (lg+): Tall middle-zone mirrored "(" radial instrument */}
      <div className="skills-wheel-stage relative hidden lg:block">
        <svg
          viewBox={`0 0 ${DESKTOP.vw} ${DESKTOP.vh}`}
          role="tablist"
          aria-label="Skill categories"
          aria-orientation="vertical"
          className="skills-arc-svg block h-full w-full"
          style={{
            transformOrigin: `${(DESKTOP.cx / DESKTOP.vw) * 100}% ${(DESKTOP.cy / DESKTOP.vh) * 100}%`,
          }}
        >
          <path d={desktopGeom.innerGuide} className="skills-arc-guide" aria-hidden="true" />
          <path d={desktopGeom.outerGuide} className="skills-arc-guide-subtle" aria-hidden="true" />

          {desktopGeom.ticks.map((tick) => (
            <line
              key={tick.angle}
              x1={tick.x1.toFixed(2)}
              y1={tick.y1.toFixed(2)}
              x2={tick.x2.toFixed(2)}
              y2={tick.y2.toFixed(2)}
              className="skills-arc-tick"
              aria-hidden="true"
            />
          ))}

          {categories.map((category, idx) => {
            const seg = desktopGeom.segments[idx]
            return (
              <SkillSegment
                key={category.id}
                category={category}
                cx={DESKTOP.cx}
                cy={DESKTOP.cy}
                innerR={DESKTOP.innerR}
                outerR={DESKTOP.outerR}
                startAngle={seg.start}
                endAngle={seg.end}
                midAngle={seg.mid}
                totalCount={categories.length}
                isSelected={category.id === activeId}
                isLocked={isLocked}
                segmentRef={(el) => {
                  desktopRefs.current[idx] = el
                }}
                onSelect={onSelect}
                onKeyDown={(event) => handleKeyDown(event, idx, desktopRefs)}
              />
            )
          })}
        </svg>
      </div>

      {/* MOBILE & TABLET (< lg): Enlarged curved arch with direct tap-interactive numbered segments */}
      <div className="mx-auto w-full max-w-[29rem] lg:hidden">
        <div
          className="relative w-full"
          style={{ aspectRatio: `${COMPACT.vw} / ${COMPACT.vh}` }}
        >
          <svg
            viewBox={`0 0 ${COMPACT.vw} ${COMPACT.vh}`}
            role="tablist"
            aria-label="Skill categories"
            aria-orientation="horizontal"
            className="skills-arc-svg-compact block h-full w-full"
            style={{
              transformOrigin: `${(COMPACT.cx / COMPACT.vw) * 100}% ${(COMPACT.cy / COMPACT.vh) * 100}%`,
            }}
          >
            <path d={compactGeom.innerGuide} className="skills-arc-guide" aria-hidden="true" />
            {compactGeom.ticks.map((tick) => (
              <line
                key={tick.angle}
                x1={tick.x1.toFixed(2)}
                y1={tick.y1.toFixed(2)}
                x2={tick.x2.toFixed(2)}
                y2={tick.y2.toFixed(2)}
                className="skills-arc-tick"
                aria-hidden="true"
              />
            ))}
            {categories.map((category, idx) => {
              const seg = compactGeom.segments[idx]
              return (
                <SkillSegment
                  key={category.id}
                  category={category}
                  cx={COMPACT.cx}
                  cy={COMPACT.cy}
                  innerR={COMPACT.innerR}
                  outerR={COMPACT.outerR}
                  startAngle={seg.start}
                  endAngle={seg.end}
                  midAngle={seg.mid}
                  totalCount={categories.length}
                  isSelected={category.id === activeId}
                  isLocked={isLocked}
                  compact
                  segmentRef={(el) => {
                    compactRefs.current[idx] = el
                  }}
                  onSelect={onSelect}
                  onKeyDown={(event) => handleKeyDown(event, idx, compactRefs)}
                />
              )
            })}
          </svg>
        </div>
      </div>

      {children}
    </div>
  )
}
