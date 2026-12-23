export const BRAND = {
  label: 'Sabareesh',
  monogram: 'R',
  href: '#top',
  ariaLabel: 'Sabareesh — back to top',
}

export const NAV_LINKS = [
  { id: 'about', label: 'About', href: '#about', index: '01' },
  { id: 'skills', label: 'Skills', href: '#skills', index: '02' },
  { id: 'projects', label: 'Projects', href: '/projects', index: '03' },
  { id: 'experience', label: 'Experience', href: '#experience', index: '04' },
]

export const CONTACT_CTA = {
  id: 'contact',
  label: 'Contact',
  href: '#contact',
}

export const TRACKED_SECTION_IDS = [
  ...NAV_LINKS.map((link) => link.id),
  CONTACT_CTA.id,
]
