export const HERO_CONTENT = {
  eyebrow: 'Sabareesh R · CS Developer',
  headline: 'Building resilient software with a security-first mindset.',
  description:
    'Computer Science developer focused on full-stack web engineering, clean architecture, and practical cybersecurity.',
  primaryCta: {
    id: 'projects',
    label: 'View Projects',
    href: '/projects',
  },
  secondaryCta: {
    id: 'about',
    label: 'About Me',
    href: '#about',
  },
}

// Keep URLs empty until real profile links are supplied;
// HeroContent hides any link without a non-empty URL.
export const SOCIAL_LINKS = [
  { id: 'github', label: 'GitHub', url: '' },
  { id: 'linkedin', label: 'LinkedIn', url: '' },
]

const CHARACTER_IMAGE_BASE = `${import.meta.env.BASE_URL}images/character/`
export const CHARACTER_ASSETS = {
  width: 1086,
  height: 1448,
  eyeSystem: {
    sclera: `${CHARACTER_IMAGE_BASE}eye-system/sclera.png`,
    iris: `${CHARACTER_IMAGE_BASE}eye-system/iris.png`,
    faceMask: `${CHARACTER_IMAGE_BASE}eye-system/face-mask.png`,
    eyelidsClosed: `${CHARACTER_IMAGE_BASE}eye-system/eyelids-closed.png`,
    // Compensation for unmodified 1254×1254 iris.png (visible circle bbox 141..1089, center 615.0, 624.5)
    irisOffsetX: '-49.043%',
    irisOffsetY: '-49.801%',
    eyes: {
      left: {
        // Center (486.0, 639.0) on 1086×1448; visible diameter 44px => box 58.141px
        leftPct: '44.751%',
        topPct: '44.130%',
        boxWidthPct: '5.354%',
        // Max ±17.5px X / ±7.5px Y expressed as % of the square 58.141px iris box
        maxXPct: 30.1,
        maxYPct: 12.9,
      },
      right: {
        // Center (679.0, 626.0) on 1086×1448; visible diameter 43px => box 56.820px
        leftPct: '62.523%',
        topPct: '43.232%',
        boxWidthPct: '5.232%',
        // Max ±16.5px X / ±7.0px Y expressed as % of the square 56.820px iris box
        maxXPct: 29.04,
        maxYPct: 12.32,
      },
    },
  },
  states: {
    idle: {
      label: 'Idle',
    },
    celebrate: {
      src: `${CHARACTER_IMAGE_BASE}celebrate.png`,
      label: 'Celebrate',
    },
    'thumbs-up': {
      src: `${CHARACTER_IMAGE_BASE}thumbs-up.png`,
      label: 'Thumbs Up',
    },
  },
}

export const CHARACTER_TIMINGS = {
  blinkMinMs: 2800,
  blinkMaxMs: 5800,
  blinkCloseMs: 120,
  reactionDurationMs: 1800,
}

export const REACTION_SEQUENCE = ['celebrate', 'thumbs-up']
