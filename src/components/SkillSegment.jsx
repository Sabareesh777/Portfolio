function polarToCartesian(cx, cy, radius, angleDeg) {
  const rad = (angleDeg * Math.PI) / 180
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad),
  }
}

function describeArcSector(cx, cy, innerR, outerR, startAngle, endAngle) {
  const minA = Math.min(startAngle, endAngle)
  const maxA = Math.max(startAngle, endAngle)
  const p1 = polarToCartesian(cx, cy, outerR, minA)
  const p2 = polarToCartesian(cx, cy, outerR, maxA)
  const p3 = polarToCartesian(cx, cy, innerR, maxA)
  const p4 = polarToCartesian(cx, cy, innerR, minA)
  const largeArc = maxA - minA > 180 ? 1 : 0

  return [
    `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
    `A ${outerR} ${outerR} 0 ${largeArc} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
    `A ${innerR} ${innerR} 0 ${largeArc} 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
    'Z',
  ].join(' ')
}

export default function SkillSegment({
  category,
  cx,
  cy,
  innerR,
  outerR,
  startAngle,
  endAngle,
  midAngle,
  totalCount,
  isSelected,
  isLocked,
  compact = false,
  segmentRef,
  onSelect,
  onKeyDown,
}) {
  const d = describeArcSector(cx, cy, innerR, outerR, startAngle, endAngle)
  const indexPoint = polarToCartesian(cx, cy, (innerR + outerR) * 0.5, midAngle)
  const tickStart = polarToCartesian(cx, cy, innerR - (compact ? 14 : 26), midAngle)
  const tickEnd = polarToCartesian(cx, cy, innerR - (compact ? 4 : 6), midAngle)
  const connectorDot = polarToCartesian(cx, cy, innerR - (compact ? 16 : 30), midAngle)
  const minBar = Math.min(startAngle, endAngle)
  const maxBar = Math.max(startAngle, endAngle)
  const barRadius = outerR + (compact ? 5 : 9)
  const barP1 = polarToCartesian(cx, cy, barRadius, minBar)
  const barP2 = polarToCartesian(cx, cy, barRadius, maxBar)
  const activeOuterArc = `M ${barP1.x.toFixed(2)} ${barP1.y.toFixed(2)} A ${barRadius} ${barRadius} 0 ${maxBar - minBar > 180 ? 1 : 0} 1 ${barP2.x.toFixed(2)} ${barP2.y.toFixed(2)}`

  const handlePointerEnter = (event) => {
    if (isLocked) return
    if (event.pointerType === 'mouse' || event.pointerType === 'pen') {
      onSelect(category.id)
    }
  }

  const handleClick = () => {
    if (isLocked) return
    onSelect(category.id)
  }

  const handleFocus = () => {
    if (isLocked) return
    onSelect(category.id)
  }

  const handleKeyDown = (event) => {
    if (isLocked) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelect(category.id)
      return
    }
    onKeyDown(event)
  }

  return (
    <g
      ref={segmentRef}
      role="tab"
      aria-selected={isSelected}
      aria-controls={compact ? 'skill-details-panel-compact' : 'skill-details-panel'}
      aria-label={`${category.index} of ${String(totalCount).padStart(2, '0')}: ${category.label}`}
      tabIndex={isSelected ? 0 : -1}
      data-selected={isSelected ? 'true' : 'false'}
      data-locked={isLocked ? 'true' : 'false'}
      className={`skills-segment-interactive ${compact ? 'skills-segment-compact' : 'skills-segment-desktop'}`}
      onPointerEnter={handlePointerEnter}
      onClick={handleClick}
      onFocus={handleFocus}
      onKeyDown={handleKeyDown}
    >
      <path d={d} className="skills-segment-path" />
      <path d={activeOuterArc} className="skills-segment-outer-accent" aria-hidden="true" />
      <line
        x1={tickStart.x.toFixed(2)}
        y1={tickStart.y.toFixed(2)}
        x2={tickEnd.x.toFixed(2)}
        y2={tickEnd.y.toFixed(2)}
        className="skills-segment-tick"
        aria-hidden="true"
      />
      {isSelected && (
        <circle
          cx={connectorDot.x.toFixed(2)}
          cy={connectorDot.y.toFixed(2)}
          r={compact ? 2.5 : 3.2}
          className="skills-segment-dot"
          aria-hidden="true"
        />
      )}
      <text
        x={indexPoint.x.toFixed(2)}
        y={indexPoint.y.toFixed(2)}
        textAnchor="middle"
        dominantBaseline="central"
        className={`skills-segment-index ${compact ? 'skills-segment-index-compact' : ''}`}
        aria-hidden="true"
      >
        {category.index}
      </text>
      <title>{`${category.index} · ${category.label}`}</title>
    </g>
  )
}
