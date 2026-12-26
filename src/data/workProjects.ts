export interface WorkProject {
  slug: string
  title: string
  category: string
  categorySlug: 'commercial-films' | 'photography' | 'brand-campaigns' | 'social-content' | 'creative-productions'
  year: string
  client: string
  tone: 'violet' | 'silver' | 'amber' | 'blue' | 'rose'
  summary: string
  tagline: string
  image: string
  aspectRatio: string
  timecode: string
  cameraPackage: string
  lensPackage: string
  lightingSetup: string
  colorGrade: string
  soundDesign: string
  deliverables: string[]
  tags: string[]
  quote: string
  btsImage: string
  btsTitle: string
  btsDescription: string
  hudData: {
    iso: string
    shutter: string
    wb: string
    fps: string
    iris: string
    lut: string
  }
}

export const WORK_PROJECTS: WorkProject[] = [
  {
    slug: 'kinetic-brand-film',
    title: 'Kinetic Brand Film',
    category: 'Commercial Films',
    categorySlug: 'commercial-films',
    year: 'Concept',
    client: 'Conceptual Showcase',
    tone: 'violet',
    summary:
      'A conceptual commercial film structure showing how IKASLÉ Productions plans pacing, camera movement, lighting, and multi-ratio cutdowns for brand launches in Coimbatore and Tamil Nadu.',
    tagline: 'Commercial storytelling framed in 2.39:1 widescreen.',
    image: '/assets/projects/kinetic-brand-film.webp',
    aspectRatio: '2.39:1 Anamorphic',
    timecode: 'TC 00:01:24:18',
    cameraPackage: 'ARRI Alexa Mini LF',
    lensPackage: 'Cooke Anamorphic /i Full Frame Plus',
    lightingSetup: 'ARRI SkyPanel S360-C & Astera Titan Tubes',
    colorGrade: 'Kodak 5219 500T Print Emulation',
    soundDesign: 'Layered Foley & Cinematic Mix',
    deliverables: ['60s Hero Film', '30s Commercial Cut', '15s Social Teasers', 'Key Visual Stills'],
    tags: ['Commercial Film', 'Brand Launch', 'Coimbatore Studio'],
    quote: 'Rhythm, clarity, and intentional motion inside every cut.',
    btsImage: '/assets/gallery/canon-cinema-rig.jpg',
    btsTitle: 'Studio Camera & Movement Prep',
    btsDescription: 'Planned with balanced lighting ratios and stabilized tracking setups to keep every commercial frame cohesive from opening hook to end card.',
    hudData: {
      iso: '800',
      shutter: '180.0°',
      wb: '5600K',
      fps: '24.00',
      iris: 'T2.0',
      lut: 'Log-C to Rec709',
    },
  },
  {
    slug: 'human-light',
    title: 'Human / Light',
    category: 'Photography',
    categorySlug: 'photography',
    year: 'Concept',
    client: 'Conceptual Showcase',
    tone: 'silver',
    summary:
      'A conceptual editorial portrait series demonstrating directional studio lighting, subtle shadow falloff, and honest expression for founders, artists, and fashion labels across Tamil Nadu.',
    tagline: 'Portraiture shaped by light, shadow, and calm presence.',
    image: '/assets/projects/human-light-photography.webp',
    aspectRatio: '4:5 Medium Format',
    timecode: 'FRAME #0412',
    cameraPackage: 'Medium Format Studio System',
    lensPackage: '100mm & 50mm Prime Optics',
    lightingSetup: 'Single-Source Key with Scrim & Negative Fill',
    colorGrade: 'Balanced Monochrome / Archival Contrast',
    soundDesign: 'Minimal Studio Ambience',
    deliverables: ['Curated Editorial Plates', 'Print & Web Masters', 'Social Crop Variations'],
    tags: ['Editorial', 'Portraits', 'Studio Lighting'],
    quote: 'Removing distractions so expression and light tell the story.',
    btsImage: '/assets/gallery/photographer-mirror.jpg',
    btsTitle: 'Directional Lighting Control',
    btsDescription: 'Designed around single-source soft lighting paired with negative fill to sculpt natural facial depth without harsh highlights.',
    hudData: {
      iso: '100',
      shutter: '1/250s',
      wb: '5200K',
      fps: 'Stills',
      iris: 'f/4.5',
      lut: 'Monochrome Print',
    },
  },
  {
    slug: 'objects-in-motion',
    title: 'Objects in Motion',
    category: 'Brand Campaigns',
    categorySlug: 'brand-campaigns',
    year: 'Concept',
    client: 'Conceptual Showcase',
    tone: 'amber',
    summary:
      'A conceptual campaign framework highlighting how controlled lighting, product macro detail, and art direction come together for product launches across Tiruppur, Erode, Coimbatore, and Chennai.',
    tagline: 'Tactile product storytelling built for modern campaigns.',
    image: '/assets/projects/objects-in-motion-creative-direction.webp',
    aspectRatio: '16:9 DCI 4K',
    timecode: 'TC 00:03:12:04',
    cameraPackage: '4K / 8K Cinema Camera Package',
    lensPackage: 'Cinema Primes & 90mm Macro',
    lightingSetup: 'Flicker-Free Continuous Studio Array',
    colorGrade: 'Warm Amber High-Contrast Look',
    soundDesign: 'Clean Product Foley & Transient Accents',
    deliverables: ['Campaign Hero Video', 'Macro Product Stills', 'Retail & Web Loop Assets'],
    tags: ['Brand Campaign', 'Product Macro', 'Art Direction'],
    quote: 'Every texture, edge, and material reflection carries intent.',
    btsImage: '/assets/gallery/creative-studio-session.jpg',
    btsTitle: 'Treatment & Visual Board Alignment',
    btsDescription: 'Every frame is mapped on moodboards and lighting diagrams ahead of shoot day so brand teams sign off with confidence.',
    hudData: {
      iso: '800',
      shutter: '180.0°',
      wb: '3200K',
      fps: '120.00',
      iris: 'T2.8',
      lut: 'Warm Tungsten LUT',
    },
  },
  {
    slug: 'vertical-culture',
    title: 'Vertical Culture',
    category: 'Social Content',
    categorySlug: 'social-content',
    year: 'Concept',
    client: 'Conceptual Showcase',
    tone: 'blue',
    summary:
      'A conceptual social-first content architecture built for Instagram Reels and YouTube Shorts, combining hook-first pacing with consistent studio visuals for growing Tamil Nadu brands.',
    tagline: 'Retention-focused storytelling designed natively for 9:16.',
    image: '/assets/projects/vertical-culture-content-creation.webp',
    aspectRatio: '9:16 Vertical',
    timecode: 'TC 00:00:45:22',
    cameraPackage: 'Dual Cinema Mirrorless Multi-Cam',
    lensPackage: '24-70mm & 50mm Fast Prime Glass',
    lightingSetup: 'Soft Diffused LED Key & Practical Fill',
    colorGrade: 'Clean High-Key Modern Grade',
    soundDesign: 'Punchy Mobile-Balanced Audio Mix',
    deliverables: ['Vertical Reels & Shorts Series', 'Caption-Ready Masters', 'Ad Hook Variations'],
    tags: ['Vertical 9:16', 'Reels', 'Content System'],
    quote: 'Win attention in the first three seconds, earn trust across the rest.',
    btsImage: '/assets/gallery/editorial-just-do-it.jpg',
    btsTitle: 'Hook-First Mobile Pacing',
    btsDescription: 'Framed cleanly inside mobile safe zones with modular hook intros so one shoot yields weeks of high-performing social posts.',
    hudData: {
      iso: '640',
      shutter: '180.0°',
      wb: '5600K',
      fps: '60.00',
      iris: 'f/1.8',
      lut: 'S-Log3 to Rec709',
    },
  },
  {
    slug: 'after-dark',
    title: 'After Dark',
    category: 'Creative Productions',
    categorySlug: 'creative-productions',
    year: 'Concept',
    client: 'Conceptual Showcase',
    tone: 'rose',
    summary:
      'A conceptual visual treatment exploring low-light cinematography, practical neon reflections, and atmospheric pacing for independent films, music visuals, and mood-driven brand stories.',
    tagline: 'Low-light visual storytelling sculpted with practical colour.',
    image: '/assets/projects/after-dark-creative-team.webp',
    aspectRatio: '2.40:1 CinemaScope',
    timecode: 'TC 00:02:58:11',
    cameraPackage: 'Dual-Native ISO Cinema Camera',
    lensPackage: 'Fast T1.3 Cinema Primes',
    lightingSetup: 'Practical Neon, Reflections & Ambient Haze',
    colorGrade: 'Cool Cyan Shadows with Warm Highlight Halation',
    soundDesign: 'Atmospheric Soundscape & Spatial Reverb',
    deliverables: ['Narrative Short Film Concept', 'Key Art Poster Frames', 'Teaser Cut'],
    tags: ['Low Light', 'Atmospheric', 'Creative Production'],
    quote: 'Shadow is not empty space—it is where mood and focus live.',
    btsImage: '/assets/services/video-production/cine-smoke.jpg',
    btsTitle: 'Atmospheric Haze & Contrast',
    btsDescription: 'Balanced practical lighting and gentle atmospheric haze separate subject depth cleanly inside nocturnal environments.',
    hudData: {
      iso: '3200',
      shutter: '180.0°',
      wb: '4300K',
      fps: '24.00',
      iris: 'T1.3',
      lut: 'Nocturne Cyan LUT',
    },
  },
]

export const WORK_CATEGORIES = [
  { id: 'all', label: 'All Works' },
  { id: 'commercial-films', label: 'Commercial Films' },
  { id: 'photography', label: 'Photography' },
  { id: 'brand-campaigns', label: 'Brand Campaigns' },
  { id: 'social-content', label: 'Social Content' },
  { id: 'creative-productions', label: 'Creative Productions' },
] as const
