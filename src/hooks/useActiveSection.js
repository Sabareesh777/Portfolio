import { useEffect, useState } from 'react'

export function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(null)

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return undefined
    }

    const targets = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (targets.length === 0) {
      return undefined
    }

    // Track visible height inside the observation band so short sections cannot
    // outrank taller sections occupying most of the reading area.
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

        for (const id of sectionIds) {
          const height = visibleHeights.get(id) ?? 0
          if (height > bestHeight) {
            bestHeight = height
            bestId = id
          }
        }

        setActiveId(bestId)
      },
      {
        rootMargin: '-20% 0px -45% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      },
    )

    for (const target of targets) {
      observer.observe(target)
    }

    return () => {
      observer.disconnect()
    }
  }, [sectionIds])

  return activeId
}
