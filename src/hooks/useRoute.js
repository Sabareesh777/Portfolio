
import { useCallback, useEffect, useState } from 'react'

const BASE_PATH = import.meta.env.BASE_URL.replace(/\/$/, '')

function normalizePath(rawPath) {
  if (!rawPath || rawPath === '/') return '/'
  const trimmed = rawPath.replace(/\/+$/, '')
  return trimmed || '/'
}

function stripBasePath(pathname) {
  const clean = normalizePath(pathname)

  if (BASE_PATH && clean.startsWith(`${BASE_PATH}/`)) {
    return clean.slice(BASE_PATH.length) || '/'
  }

  if (clean === BASE_PATH) return '/'

  return clean
}

function addBasePath(pathname) {
  const clean = normalizePath(pathname)
  return `${BASE_PATH}${clean === '/' ? '/' : clean}`
}

export function resolveHref(to) {
  if (!to || to.startsWith('#')) return to || '#'
  const [pathPart, hashPart] = to.split('#')
  const baseHref = addBasePath(pathPart || '/')
  return hashPart ? `${baseHref}#${hashPart}` : baseHref
}

export function parseRoute(pathname) {
  const clean = stripBasePath(pathname)

  if (clean === '/projects') {
    return { name: 'projects', pathname: clean, slug: null }
  }

  if (clean.startsWith('/projects/')) {
    const slug = decodeURIComponent(clean.slice('/projects/'.length))

    if (slug && !slug.includes('/')) {
      return { name: 'project-detail', pathname: clean, slug }
    }
  }

  return { name: 'home', pathname: '/', slug: null }
}

export function useRoute() {
  const [route, setRoute] = useState(() =>
    typeof window === 'undefined'
      ? { name: 'home', pathname: '/', slug: null }
      : parseRoute(window.location.pathname),
  )

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRoute(window.location.pathname))
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = useCallback((to, { replace = false } = {}) => {
    if (typeof window === 'undefined') return

    const [pathPart, hashPart] = to.split('#')
    const targetPath = normalizePath(pathPart || '/')
    const fullUrl = `${addBasePath(targetPath)}${hashPart ? `#${hashPart}` : ''}`

    if (replace) {
      window.history.replaceState(null, '', fullUrl)
    } else if (window.location.pathname + window.location.hash !== fullUrl) {
      window.history.pushState(null, '', fullUrl)
    }

    setRoute(parseRoute(fullUrl.split('#')[0]))

    if (hashPart) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          const targetEl = document.getElementById(hashPart)
          if (targetEl) {
            targetEl.scrollIntoView({ behavior: 'auto', block: 'start' })
          }
        })
      })
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [])

  return { route, navigate }
}
