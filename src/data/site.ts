import { Aperture, Clapperboard, Lightbulb, Share2 } from 'lucide-react'

export const services = [
  {
    slug: 'photography',
    index: '01',
    title: 'Photography',
    icon: Aperture,
    description: 'Editorial, commercial, product, and people photography engineered to hold attention and build trust.',
    detail: 'From studio lighting and tactile product staging to fashion, corporate, wedding, event, food, architectural, and industrial commissions across Coimbatore and Tamil Nadu.',
    tags: ['Commercial & Product', 'Editorial & Portraits', 'Color-Calibrated Finishing'],
  },
  {
    slug: 'video-production',
    index: '02',
    title: 'Video Production',
    icon: Clapperboard,
    description: 'High-impact ad films, corporate films, and brand documentaries crafted from script to final grade.',
    detail: 'Full-spectrum filmmaking built around the story: creative treatments, production crews, cinema camera packages, editing, sound design, and broadcast-ready delivery.',
    tags: ['Commercial Ad Films', 'Brand Documentaries', 'Cinema Finishing'],
  },
  {
    slug: 'content-creation',
    index: '03',
    title: 'Content Creation',
    icon: Share2,
    description: 'Platform-native vertical Reels, episodic series, and modular content built for modern feeds.',
    detail: 'A repeatable digital content system combining sharp hooks, consistent art direction, and multi-ratio cutdowns tailored for Instagram, YouTube Shorts, and brand campaigns.',
    tags: ['Instagram Reels & 9:16', 'Campaign Cutdowns', 'Content Systems'],
  },
  {
    slug: 'creative-solutions',
    index: '04',
    title: 'Creative Solutions',
    icon: Lightbulb,
    description: 'Visual direction, concept development, and production design that connect bold ideas to execution.',
    detail: 'Strategic creative direction translating business goals into clear treatments, storyboards, moodboards, and practical visual worlds ready for set.',
    tags: ['Creative Direction', 'Visual Treatments', 'Production Design'],
  },
] as const

export const projects = [
  { slug: 'kinetic-brand-film', title: 'Kinetic Brand Film', category: 'Commercial Films', year: 'Concept', tone: 'violet', summary: 'A conceptual case-study frame exploring pace, precision camera movement, and modern commercial film structure.', image: '/assets/projects/kinetic-brand-film.webp' },
  { slug: 'human-light', title: 'Human / Light', category: 'Photography', year: 'Concept', tone: 'silver', summary: 'A conceptual editorial portrait series shaped by directional studio lighting, contrast, and unhurried human presence.', image: '/assets/projects/human-light-photography.webp' },
  { slug: 'objects-in-motion', title: 'Objects in Motion', category: 'Brand Campaigns', year: 'Concept', tone: 'amber', summary: 'A conceptual campaign treatment focused on material detail, controlled lighting, and purposeful product storytelling.', image: '/assets/projects/objects-in-motion-creative-direction.webp' },
  { slug: 'vertical-culture', title: 'Vertical Culture', category: 'Social Content', year: 'Concept', tone: 'blue', summary: 'A conceptual social-first content architecture designed for consistent 9:16 episodic storytelling.', image: '/assets/projects/vertical-culture-content-creation.webp' },
  { slug: 'after-dark', title: 'After Dark', category: 'Creative Productions', year: 'Concept', tone: 'rose', summary: 'A conceptual visual treatment built around shadow, atmosphere, and expressive independent art direction.', image: '/assets/projects/after-dark-creative-team.webp' },
] as const

export const process = [
  ['01', 'Discover', 'Clarify the brand goal, target audience, channels, and core creative objective.'],
  ['02', 'Concept', 'Shape the narrative, visual direction, moodboards, and actionable treatment.'],
  ['03', 'Pre-Production', 'Lock scripts, storyboards, shot lists, casting, locations, and shoot schedules.'],
  ['04', 'Production', 'Execute on set or on location with coordinated crews, lighting, and direction.'],
  ['05', 'Post-Production', 'Cut, color grade, mix sound, refine graphics, and review frame by frame.'],
  ['06', 'Delivery', 'Export calibrated master files ready for cinema, web, print, and social platforms.'],
] as const
