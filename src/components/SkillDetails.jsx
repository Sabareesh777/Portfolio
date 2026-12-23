export default function SkillDetails({
  category,
  totalCount,
  panelId = 'skill-details-panel',
}) {
  if (!category) return null

  return (
    <div
      key={category.id}
      id={panelId}
      role="tabpanel"
      aria-label={category.label}
      tabIndex={0}
      className="skills-detail-enter flex w-full flex-col items-start text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-amber)]"
    >
      <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.16em] text-[var(--ink-subtle)] uppercase">
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--accent-amber)]" />
        <span>
          {category.index} / {String(totalCount).padStart(2, '0')}
        </span>
      </div>

      <h3 className="mt-3 mb-0 text-[clamp(1.45rem,2.4vw,2rem)] leading-[1.14] font-medium tracking-[-0.025em] text-[var(--ink-primary)]">
        {category.label}
      </h3>

      {category.description && (
        <p className="mt-3.5 mb-0 max-w-[40ch] text-[14.5px] leading-[1.65] text-[var(--ink-muted)] lg:text-[15px]">
          {category.description}
        </p>
      )}

      {category.context && (
        <p className="mt-2.5 mb-0 max-w-[40ch] font-mono text-[12px] tracking-[0.04em] text-[var(--ink-subtle)]">
          {category.context}
        </p>
      )}

      <div aria-hidden="true" className="mt-6 h-px w-full max-w-[26rem] bg-[var(--border-hairline)]" />

      {category.items.length > 0 ? (
        <ul className="m-0 mt-5 flex list-none flex-wrap justify-start gap-2.5 p-0">
          {category.items.map((skill) => (
            <li
              key={skill}
              className="rounded-full border border-[rgba(196,172,232,0.24)] bg-[rgba(186,156,224,0.07)] px-4 py-2 text-[13.5px] font-medium tracking-[-0.005em] text-[var(--ink-primary)]"
            >
              {skill}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-5 mb-0 text-[14.5px] leading-[1.55] text-[var(--ink-subtle)]">
          {category.emptyNote || 'Skills to be added.'}
        </p>
      )}
    </div>
  )
}
