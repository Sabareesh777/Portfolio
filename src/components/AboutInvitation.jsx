export default function AboutInvitation({
  eyebrow,
  mainText,
  handwrittenCue,
  buttonAriaLabel,
  buttonRef,
  isHidden,
  onOpen,
}) {
  return (
    <div className="about-invitation-anchor" data-hidden={isHidden ? 'true' : 'false'}>
      <p className="m-0 mb-3 flex items-center gap-2.5 font-mono text-[11px] tracking-[0.15em] text-[var(--ink-subtle)] uppercase lg:mb-4">
        <span aria-hidden="true" className="h-px w-6 bg-[var(--accent-amber)]" />
        <span>{eyebrow}</span>
      </p>

      <button
        ref={buttonRef}
        type="button"
        onClick={onOpen}
        aria-haspopup="dialog"
        aria-expanded={!isHidden}
        aria-label={buttonAriaLabel}
        className="about-bubble liquid-glass group relative block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-amber)]"
      >
        {/* Subtle organic speech-bubble tail pointing toward Character */}
        <span aria-hidden="true" className="about-bubble-tail" />

        <span className="relative z-10 block">
          <span className="block text-[15.5px] leading-[1.45] font-medium tracking-[-0.015em] text-[var(--ink-primary)] sm:text-[16.5px]">
            {mainText}
          </span>

          <span className="mt-2.5 flex items-center justify-between gap-3">
            <span className="font-hand text-[19px] leading-[1.15] text-[var(--accent-amber)] sm:text-[21px]">
              {handwrittenCue}
            </span>

            <span
              aria-hidden="true"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[var(--ink-primary)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
            >
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none" focusable="false">
                <path
                  d="M3.5 10.5L10.5 3.5M10.5 3.5H5M10.5 3.5V9"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </span>
        </span>
      </button>
    </div>
  )
}
