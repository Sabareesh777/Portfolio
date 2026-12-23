import HeroContent from './HeroContent'

export default function Hero({ onPositiveHint, activeStage = 'hero', onNavigate }) {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      data-stage={activeStage}
      className="hero-scene relative flex w-full items-center pt-6 pb-14 sm:pt-8 sm:pb-16 lg:min-h-[100svh] lg:pt-28 lg:pb-0"
    >
      <div className="hero-scene-inner mx-auto grid w-full max-w-[90rem] grid-cols-1 items-center gap-4 px-5 sm:gap-6 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-8 lg:px-9 xl:gap-12 xl:px-10">
        <div className="relative z-30 lg:self-center lg:pb-20">
          <HeroContent onPositiveHint={onPositiveHint} onNavigate={onNavigate} />
        </div>

        {/* Right column reserves space for the shared sticky Character instance */}
        <div aria-hidden="true" className="hidden lg:block" />
      </div>
    </section>
  )
}
