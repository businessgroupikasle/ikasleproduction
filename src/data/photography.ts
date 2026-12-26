export interface PhotographyService {
  id: string
  index: string
  title: string
  tagline: string
  description: string
  deliverables: string[]
  specs: string
  image: string
  alt: string
}

export const PHOTOGRAPHY_DELIVERABLES = [
  {
    title: 'Campaign and Editorial Photography',
    description:
      'Concept treatments, on-set art direction, and cohesive key visuals crafted for brand launches, print campaigns, and digital rollouts across Tamil Nadu and India.',
  },
  {
    title: 'Product and People Photography',
    description:
      'Controlled studio lighting, clean material reflections, and natural executive or lifestyle portraiture directed for D2C brands, textile labels, and enterprises.',
  },
  {
    title: 'Retouching and Colour Finishing',
    description:
      'Color-calibrated retouching, skin-tone accuracy, and print-ready or web-optimized master exports delivered in every required aspect ratio.',
  },
] as const

export const PHOTOGRAPHY_SERVICES: PhotographyService[] = [
  {
    id: 'product',
    index: '01',
    title: 'Product Photography',
    tagline: 'Clean lighting, crisp textures, higher conversions',
    description:
      'Studio product photography built for e-commerce brands, FMCG labels, jewellery, cosmetics, and D2C launches across Coimbatore, Tiruppur, Erode, and Tamil Nadu.',
    deliverables: ['Hero studio product staging', 'Macro texture & detail plates', 'Clean white-background e-commerce sets', 'Lifestyle tabletop compositions'],
    specs: 'Medium Format Capture · Precision Softbox & Reflection Control · Print & Web Exports',
    image: '/assets/product_shoot/2.png',
    alt: 'Studio beverage product photography shoot with colorful soda bottles, softbox lighting, and tethered camera preview',
  },
  {
    id: 'wedding',
    index: '02',
    title: 'Wedding Photography',
    tagline: 'Timeless documentary craft & honest emotion',
    description:
      'Candid and editorial wedding photography across Coimbatore, Chennai, Madurai, and destination venues in South India—preserving rituals, family warmth, and quiet moments naturally.',
    deliverables: ['Full-day candid & traditional coverage', 'Editorial couple portrait sessions', 'Curated online gallery & print-ready masters', 'Quick sneak-peek selection'],
    specs: 'Dual Prime Camera Rigs · Natural & Ambient Light · Filmic Color Grading',
    image: '/assets/photography/wedding.jpg',
    alt: 'Candid golden-hour portrait of a Tamil bride in maroon Kanchipuram silk saree and groom in ivory veshti at a heritage courtyard',
  },
  {
    id: 'event',
    index: '03',
    title: 'Event Photography',
    tagline: 'Fast, unobtrusive coverage for live moments',
    description:
      'Dependable event photography for corporate summits, brand launches, college festivals, expos, and cultural celebrations throughout Coimbatore, Salem, Trichy, and Chennai.',
    deliverables: ['Stage, speaker & keynote coverage', 'Guest experience & networking frames', 'Brand activation & booth documentation', 'Fast-turnaround press & social selects'],
    specs: 'Low-Light Full-Frame Bodies · Fast Prime Optics · Rapid Selection Workflow',
    image: '/assets/photography/event.jpg',
    alt: 'Tamil keynote speaker presenting on a modern summit stage lit by violet, cyan, and warm amber beams in Coimbatore',
  },
  {
    id: 'fashion',
    index: '04',
    title: 'Fashion Photography',
    tagline: 'Lookbooks built for textile & apparel brands',
    description:
      'Campaign editorials, e-commerce catalogs, and seasonal lookbooks tailored for Tamil Nadu apparel, garment, and boutique fashion labels in Tiruppur, Erode, Coimbatore, and Chennai.',
    deliverables: ['Seasonal campaign lookbooks', 'On-model e-commerce catalogs', 'Editorial & outdoor fashion stories', 'Multi-ratio social & print crops'],
    specs: 'Studio & On-Location Styling · Calibrated Skin & Fabric Color · Campaign Retouching',
    image: '/assets/photography/fashion.jpg',
    alt: 'Tamil fashion model wearing a handloom silk-blend indigo and bronze editorial outfit against a slate-violet studio backdrop',
  },
  {
    id: 'corporate',
    index: '05',
    title: 'Corporate Photography',
    tagline: 'Confident leadership & authentic brand culture',
    description:
      'Executive headshots, team portraits, office lifestyle shoots, and annual-report imagery for IT companies, hospitals, educational institutions, and enterprises across Tamil Nadu.',
    deliverables: ['Executive & leadership headshots', 'Office & workplace storytelling', 'Team & department group frames', 'LinkedIn, website & PR image packs'],
    specs: 'Portable Studio Lighting · Consistent Color Profile · Tethered On-Set Review',
    image: '/assets/photography/corporate.jpg',
    alt: 'Executive corporate portrait captured inside a modern glass office building',
  },
  {
    id: 'commercial',
    index: '06',
    title: 'Commercial Photography',
    tagline: 'Advertising visuals designed to stop the scroll',
    description:
      'Concept-driven commercial photography aligning marketing strategy with bold visuals for billboards, digital ads, print catalogs, and nationwide launches from Coimbatore.',
    deliverables: ['Campaign key visual (KV) plates', 'Art-directed lifestyle storytelling', 'Billboard & print-resolution masters', '16:9, 4:5 & 9:16 social ad crops'],
    specs: 'High-Resolution Capture · Tethered Art Direction · Color-Proofed Delivery',
    image: '/assets/photography/commercial.jpg',
    alt: 'Tamil commercial photographer and creative director shooting a minimalist watch on a dark slate pedestal inside a Coimbatore studio',
  },
  {
    id: 'portrait',
    index: '07',
    title: 'Portrait Photography',
    tagline: 'Expressive character studies & sculpted light',
    description:
      'Studio and environmental portraits crafted for founders, artists, authors, doctors, and creative professionals across Coimbatore and South India.',
    deliverables: ['Editorial studio portraits', 'Founder & personal-brand sets', 'Monochrome & fine-art finishes', 'Print-ready high-resolution files'],
    specs: '85mm & 50mm Prime Glass · Directional Studio Lighting · Refined Retouching',
    image: '/assets/photography/portrait.jpg',
    alt: 'Sculpted monochrome studio portrait highlighting natural expression and light',
  },
  {
    id: 'food',
    index: '08',
    title: 'Food Photography',
    tagline: 'Appetite-first lighting for restaurants & FMCG',
    description:
      'Vibrant food and beverage photography for restaurants, cafes, cloud kitchens, catering brands, and packaged food companies across Coimbatore, Madurai, and Chennai.',
    deliverables: ['Hero menu & signature dish plates', 'Beverage, pour & splash frames', 'Swiggy/Zomato & website catalog sets', 'Kitchen craft & chef storytelling'],
    specs: 'Macro Lenses · Backlit Steam & Texture Control · Natural Appetizing Grade',
    image: '/assets/photography/food.jpg',
    alt: 'South Indian gourmet dosa, sambar in brass katori, coconut chutney, and steaming filter coffee on dark stoneware under warm directional lighting',
  },
  {
    id: 'architectural',
    index: '09',
    title: 'Architectural Photography',
    tagline: 'Clean geometry, daylight & spatial harmony',
    description:
      'Interior and exterior photography for architects, interior designers, builders, hotels, and commercial spaces across Coimbatore, Chennai, and Tamil Nadu.',
    deliverables: ['Daylight & twilight exterior studies', 'Interior spatial compositions', 'Material, lighting & joinery details', 'Perspective-corrected master files'],
    specs: 'Wide & Tilt-Shift Optics · Multi-Exposure Blending · Accurate Verticals',
    image: '/assets/photography/architectural.jpg',
    alt: 'Modern architectural interior and exterior captured with clean lines at dusk',
  },
  {
    id: 'industrial',
    index: '10',
    title: 'Industrial Photography',
    tagline: 'Precision documentation for manufacturing leaders',
    description:
      'High-impact factory, machinery, engineering, and workforce photography built for Tamil Nadu industrial hubs including Coimbatore, Tiruppur, Hosur, Salem, Erode, and Chennai.',
    deliverables: ['Manufacturing floor & machinery shots', 'Process & quality-control narratives', 'Safety-compliant workforce portraits', 'Brochure, website & trade-expo packs'],
    specs: 'Rugged On-Site Kits · High Dynamic Range · Industrial Safety Readiness',
    image: '/assets/photography/industrial.jpg',
    alt: 'Industrial manufacturing photography capturing precision machinery and dramatic light',
  },
]
