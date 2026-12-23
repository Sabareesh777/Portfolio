import { HERO_CONTENT, SOCIAL_LINKS } from '../data/hero'
import { resolveHref } from '../hooks/useRoute'

function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function handleSafeAnchorClick(event, href) {
  event.preventDefault()

  const targetId = href.startsWith('#') ? href.slice(1) : href
  const target = document.getElementById(targetId)
  if (!target) {
    return
  }

  const behavior = prefersReducedMotion() ? 'auto' : 'smooth'
  target.scrollIntoView({ behavior, block: 'start' })
  window.history.replaceState(null, '', href)
}

function ArrowRightIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
    >
      <path
        d="M3.5 8H12.5M9 4.5L12.5 8L9 11.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ArrowUpRightIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
    >
      <path
        d="M3.5 10.5L10.5 3.5M10.5 3.5H5M10.5 3.5V9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function HeroContent({ onPositiveHint, onNavigate }) {
  const activeSocialLinks = SOCIAL_LINKS.filter((link) => Boolean(link.url?.trim()))

  const setHint = (active) => {
    if (onPositiveHint) {
      onPositiveHint(active)
    }
  }

  const handleCtaClick = (event, href) => {
    if (href.startsWith('/') && onNavigate) {
      event.preventDefault()
      onNavigate(href)
      return
    }
    handleSafeAnchorClick(event, href)
  }

  return (
    <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
      <p className="hero-enter m-0 flex items-center gap-2.5 font-mono text-[11px] tracking-[0.14em] text-[var(--ink-subtle)] uppercase sm:text-[12px]">
        <span
          aria-hidden="true"
          className="h-px w-6 bg-[var(--accent-amber)]"
        />
        <span>{HERO_CONTENT.eyebrow}</span>
      </p>

      <h1
        id="hero-heading"
        className="hero-enter hero-delay-1 mt-5 mb-0 max-w-[16ch] text-[clamp(2rem,8.4vw,2.6rem)] leading-[1.06] font-medium tracking-[-0.032em] text-[var(--ink-primary)] sm:max-w-[18ch] sm:text-[clamp(2.5rem,5.8vw,3.3rem)] lg:max-w-[15ch] lg:text-[clamp(2.85rem,4.5vw,4.1rem)] lg:leading-[1.04]"
      >
        {HERO_CONTENT.headline}
      </h1>

      <p className="hero-enter hero-delay-2 mt-5 mb-0 max-w-[44ch] text-[15px] leading-[1.62] text-[var(--ink-muted)] sm:mt-6 sm:text-[16.5px] lg:max-w-[48ch] lg:text-[17.5px]">
        {HERO_CONTENT.description}
      </p>

      <div className="hero-enter hero-delay-3 mt-7 flex w-full max-w-[22rem] flex-col gap-3 sm:mt-8 sm:max-w-none sm:flex-row sm:justify-center lg:justify-start">
        <a
          href={resolveHref(HERO_CONTENT.primaryCta.href)}
          onClick={(event) => handleCtaClick(event, HERO_CONTENT.primaryCta.href)}
          onMouseEnter={() => setHint(true)}
          onMouseLeave={() => setHint(false)}
          onFocus={() => setHint(true)}
          onBlur={() => setHint(false)}
          className="group inline-flex min-h-[3rem] items-center justify-center gap-2 rounded-full bg-[var(--ink-primary)] px-6 py-3 text-[14.5px] font-medium tracking-[-0.01em] whitespace-nowrap text-[var(--cta-ink)] no-underline transition-colors duration-200 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-amber)] motion-reduce:transition-none"
        >
          <span>{HERO_CONTENT.primaryCta.label}</span>
          <ArrowRightIcon />
        </a>

        <a
          href={HERO_CONTENT.secondaryCta.href}
          onClick={(event) => handleSafeAnchorClick(event, HERO_CONTENT.secondaryCta.href)}
          onMouseEnter={() => setHint(true)}
          onMouseLeave={() => setHint(false)}
          onFocus={() => setHint(true)}
          onBlur={() => setHint(false)}
          className="inline-flex min-h-[3rem] items-center justify-center rounded-full border border-[var(--border-strong)] bg-transparent px-6 py-3 text-[14.5px] font-medium tracking-[-0.01em] whitespace-nowrap text-[var(--ink-primary)] no-underline transition-[background-color,border-color] duration-200 hover:border-[var(--accent-amber)] hover:bg-white/[0.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-amber)] motion-reduce:transition-none"
        >
          {HERO_CONTENT.secondaryCta.label}
        </a>
      </div>

      {activeSocialLinks.length > 0 && (
        <ul
          aria-label="Social profiles"
          className="hero-enter hero-delay-3 m-0 mt-7 flex list-none flex-wrap items-center justify-center gap-5 p-0 lg:justify-start"
        >
          {activeSocialLinks.map((link) => (
            <li key={link.id}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[2.75rem] items-center gap-1.5 font-mono text-[12px] tracking-[0.06em] text-[var(--ink-muted)] uppercase no-underline transition-colors duration-200 hover:text-[var(--ink-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-amber)] motion-reduce:transition-none"
              >
                <span>{link.label}</span>
                <ArrowUpRightIcon />
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
