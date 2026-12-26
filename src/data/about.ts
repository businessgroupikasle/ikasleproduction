import { Camera, Compass, Link2, type LucideIcon } from 'lucide-react'

/**
 * Copy for the About page — written for IKASLÉ Productions in Coimbatore, Tamil Nadu.
 * Preserves authentic studio identity with zero invented metrics, awards, or client claims.
 */
export const aboutHero = {
  badge: 'ABOUT / THE STUDIO',
  description:
    'IKASLÉ Productions brings photography, filmmaking, content, and creative thinking together under one production-minded approach — serving ambitious brands from Coimbatore across Tamil Nadu and India.',
  metaDescription:
    'Meet IKASLÉ Productions, a Coimbatore-based creative production studio delivering photography, commercial filmmaking, social content, and creative direction across Tamil Nadu and South India.',
  metaTags: ['Photography', 'Filmmaking', 'Content', 'Creative Thinking', 'Coimbatore Studio', 'Tamil Nadu & India'],
  focusNote: '1639/ A, 2nd Floor, Hopes, Coimbatore 641004 · Mobile units across Tamil Nadu',
} as const

/** Frames cycled in the hero viewfinder. */
export interface AboutFrame {
  id: string
  label: string
  caption: string
  image: string
  alt: string
  focus?: string
}

export const ABOUT_FRAMES: readonly AboutFrame[] = [
  {
    id: 'on-set',
    label: 'ON SET',
    caption: 'Commercial film crew executing a coordinated studio shoot in Coimbatore',
    image: '/assets/projects/kinetic-brand-film.webp',
    alt: 'Film crew shooting a commercial on a studio set with cinema cameras and softbox lighting in Coimbatore',
    focus: 'center 55%',
  },
  {
    id: 'in-the-room',
    label: 'IN THE ROOM',
    caption: 'Turning Tamil Nadu brand briefs into clear visual treatments',
    image: '/assets/gallery/creative-studio-session.jpg',
    alt: 'Creative production team reviewing visual concepts and moodboards inside the studio',
  },
  {
    id: 'behind-the-lens',
    label: 'BEHIND THE LENS',
    caption: 'Precision optics, controlled lighting, and cinema-ready capture',
    image: '/assets/services/video-production/cine-wide.jpg',
    alt: 'Cinema camera rig lit by a single overhead spotlight inside a dark production stage',
  },
]

export const aboutManifesto = {
  eyebrow: '02 / THE APPROACH',
  statement: 'Creative thinking belongs close to the camera.',
  paragraphs: [
    'We shape work from the first conversation through delivery. Whether we are filming in Coimbatore, Tiruppur, Erode, Salem, Madurai, or Chennai, the creative idea stays tightly connected to what can be built on set—purposefully, cleanly, and without compromise.',
    'Our role can begin with a defined brief or a blank page. In both cases, we craft the clearest visual language for your brand, your Tamil Nadu and national audience, and the channels where your story will live.',
  ],
} as const

export interface AboutPrinciple {
  index: string
  icon: LucideIcon
  title: string
  text: string
}

export const ABOUT_PRINCIPLES: readonly AboutPrinciple[] = [
  {
    index: '01',
    icon: Camera,
    title: 'Thinking beside the camera',
    text: 'Concept, direction, cinematography, and finishing happen inside one aligned crew—so the approved treatment and the final frame never drift apart.',
  },
  {
    index: '02',
    icon: Link2,
    title: 'Ambitious, and buildable',
    text: 'Every creative decision is grounded in real production planning: studio schedules, lighting setups, locations across Tamil Nadu, and multi-format delivery.',
  },
  {
    index: '03',
    icon: Compass,
    title: 'Brief or blank page',
    text: 'Start with a finished campaign deck or a single rough thought. Either way, we shape a clear, commercially sharp visual direction built to perform.',
  },
]

export const aboutProcess = {
  eyebrow: '03 / HOW WE WORK',
  title: 'FROM THE FIRST IDEA TO THE FINAL FRAME.',
  subtitle: 'Six structured stages from brief to final delivery across studio and on-location shoots in Tamil Nadu and India.',
} as const

export const aboutCta = {
  eyebrow: 'READY WHEN YOU ARE',
  description:
    'Based in Hopes, Coimbatore with production crews travelling across Tiruppur, Erode, Salem, Madurai, Chennai, and all of India — share your brief and let us build the production around it.',
} as const
