import { Aperture, Camera, Clapperboard, Film, Lightbulb, Send, Share2, Smartphone, Compass, type LucideIcon } from 'lucide-react'
import { PHOTOGRAPHY_DELIVERABLES, PHOTOGRAPHY_SERVICES } from './photography'

/** Which screen effect + sound the hero "signature" button fires. */
export type SignatureEffect = 'shutter' | 'clapper' | 'publish' | 'spark'

/** Which HUD treatment wraps the discipline preview image. */
export type PreviewStyle = 'camera' | 'cinema' | 'format' | 'studio'

/** Frame ratios available in the Content Creation format switcher. */
export type FrameFormat = '9:16' | '4:5' | '1:1' | '16:9'

export interface ServiceDiscipline {
  id: string
  index: string
  title: string
  tagline: string
  description: string
  deliverables: string[]
  specs: string
  image: string
  alt: string
  /** CSS object-position used to frame the image inside the 16:10 preview. */
  focus?: string
  /** Default frame ratio for the `format` preview style. */
  format?: FrameFormat
}

export interface ServiceDetailConfig {
  slug: string
  badge: string
  badgeIcon: LucideIcon
  title: string
  description: string
  metaDescription: string
  metaTags: string[]
  signature: {
    effect: SignatureEffect
    icon: LucideIcon
    label: string
    ariaLabel: string
    hint: string
    note: string
  }
  deliverables: readonly { title: string; description: string }[]
  deliverablesFootnote: string
  previewStyle: PreviewStyle
  previewIcon: LucideIcon
  disciplines: {
    title: string
    subtitle: string
    items: ServiceDiscipline[]
  }
  cta: { description: string }
}

const photography: ServiceDetailConfig = {
  slug: 'photography',
  badge: 'SERVICES / 01 · CRAFT & VISION',
  badgeIcon: Aperture,
  title: 'PHOTOGRAPHY',
  description:
    'Purposeful image-making for brands, products, portraits, and editorial stories — from visual planning through the final grade.',
  metaDescription:
    'Commercial, product, wedding, event, fashion, corporate, portrait, food, architectural, and industrial photography in Coimbatore, Tiruppur, Erode, Salem, Madurai, Chennai, and across Tamil Nadu.',
  metaTags: ['Coimbatore & Tamil Nadu', 'Product & Fashion', 'Industrial & Corporate', 'Calibrated Retouching'],
  signature: {
    effect: 'shutter',
    icon: Camera,
    label: 'Trigger Studio Shutter',
    ariaLabel: 'Trigger studio camera shutter sound',
    hint: 'Click to trigger camera shutter',
    note: 'Studio & On-Location Photography Across Tamil Nadu',
  },
  deliverables: PHOTOGRAPHY_DELIVERABLES,
  deliverablesFootnote: 'Calibrated proofing & print/digital master delivery',
  previewStyle: 'camera',
  previewIcon: Camera,
  disciplines: {
    title: 'PHOTOGRAPHY SERVICES.',
    subtitle:
      'Ten specialized photography disciplines delivered from Coimbatore across Tiruppur, Erode, Salem, Madurai, Chennai, and pan-India campaigns.',
    items: PHOTOGRAPHY_SERVICES,
  },
  cta: {
    description:
      'Whether you need e-commerce product shots in Tiruppur, industrial factory photography in Coimbatore, or a full commercial campaign in Chennai, we bring precision lighting and editorial craft to every frame.',
  },
}

const videoProduction: ServiceDetailConfig = {
  slug: 'video-production',
  badge: 'SERVICES / 02 · MOTION & STORY',
  badgeIcon: Clapperboard,
  title: 'VIDEO PRODUCTION',
  description:
    'End-to-end film production in Coimbatore and across Tamil Nadu — scripts, crews, cinema shoots, edits, sound, colour, and multi-platform delivery.',
  metaDescription:
    'Commercial video production company in Coimbatore serving Tamil Nadu: ad films, brand films, corporate videos, product promos, event aftermovies, editing, sound design, and color grading.',
  metaTags: ['Ad Films & TVCs', 'Corporate & Industrial Films', '4K Cinema Capture', 'Color Grade & Sound'],
  signature: {
    effect: 'clapper',
    icon: Clapperboard,
    label: 'Call Action',
    ariaLabel: 'Call Action: play clapperboard snap and action sound',
    hint: 'Click to call action',
    note: 'Cinema cameras · Cine primes · Tamil Nadu & India crew',
  },
  deliverables: [
    {
      title: 'Creative treatment and planning',
      description: 'Scripts, storyboards, shot lists, casting, and shoot schedules locked before cameras roll.',
    },
    {
      title: 'Production and direction',
      description: 'Directors, cinematographers, lighting crews, and cinema camera packages coordinated under one roof.',
    },
    {
      title: 'Edit, sound and colour grade',
      description: 'Story-first editing, sound mixing, motion graphics, and calibrated color grading ready for web, broadcast, and social.',
    },
  ],
  deliverablesFootnote: 'Master exports, captions & social cutdowns included',
  previewStyle: 'cinema',
  previewIcon: Film,
  disciplines: {
    title: 'VIDEO PRODUCTION SERVICES.',
    subtitle:
      'From 30-second commercial ad films to corporate documentaries and event aftermovies, explore every film format we produce across Coimbatore and Tamil Nadu.',
    items: [
      {
        id: 'commercial',
        index: '01',
        title: 'Commercial Films',
        tagline: 'Ad films engineered to hold attention and drive action',
        description:
          'Concept-led TV, cinema, and digital ad films produced in Coimbatore for ambitious brands across Chennai, Madurai, Salem, Tiruppur, and South India.',
        deliverables: ['Concept & script development', 'Casting, locations & full-crew shoot', 'Hero spot + 15s & 30s cutdowns', 'Sound mix & multi-platform masters'],
        specs: 'Cinema Cameras · Prime Lenses · 4K DCI · 24 FPS',
        image: '/assets/projects/kinetic-brand-film.webp',
        alt: 'Commercial film crew shooting inside a studio set with cinema cameras and softbox lighting',
        focus: 'center 58%',
      },
      {
        id: 'brand',
        index: '02',
        title: 'Brand Films',
        tagline: 'Turn what your brand stands for into cinema',
        description:
          'Story-first origin films, manifestos, and campaign hero videos crafted to give Tamil Nadu and Indian brands an unmistakable visual identity.',
        deliverables: ['Manifesto & brand origin films', 'Director treatment & scripting', 'Narrative cinematography', 'Graded master for web & events'],
        specs: 'Anamorphic & Prime Optics · Sculpted Lighting · Filmic Grade',
        image: '/assets/services/video-production/cine-wide.jpg',
        alt: 'Cinema camera on a plinth beneath a dramatic studio spotlight',
      },
      {
        id: 'product',
        index: '03',
        title: 'Product Films',
        tagline: 'Tactile motion built for product launches',
        description:
          'Precision macro and studio motion cinematography for FMCG, jewellery, electronics, apparel, and D2C launches across Coimbatore, Erode, and Tiruppur.',
        deliverables: ['Hero product launch reveals', 'Macro texture & detail sequences', 'E-commerce & ad teaser edits', 'Looping packshots for retail displays'],
        specs: 'Macro Lenses · Motion Sliders & Gimbals · Controlled Studio Light',
        image: '/assets/services/video-production/cine-lens.jpg',
        alt: 'Close-up of a cinema lens and camera rig lit by studio spotlight',
      },
      {
        id: 'corporate',
        index: '04',
        title: 'Corporate Videos',
        tagline: 'Clear storytelling for leaders, factories & institutions',
        description:
          'Company profile films, factory walkthroughs, founder interviews, and investor videos tailored for manufacturing, IT, healthcare, and education leaders in Tamil Nadu.',
        deliverables: ['Leadership & founder interviews', 'Factory & workplace walkthroughs', 'Explainer & onboarding videos', 'Annual report & investor films'],
        specs: 'Dual-Camera Interview Rig · Clean Audio · Optional Teleprompter',
        image: '/assets/photography/corporate.jpg',
        alt: 'Corporate executive interview framing inside a contemporary office space',
      },
      {
        id: 'event',
        index: '05',
        title: 'Event Films',
        tagline: 'Capture the energy, scale, and key moments live',
        description:
          'Multi-camera live coverage and sharp aftermovies for business summits, product launches, trade expos, college fests, and concerts across South India.',
        deliverables: ['Multi-camera event coverage', 'Fast-turnaround highlight reels', 'Full aftermovies & recap cuts', 'Keynote & speaker capture'],
        specs: 'Multi-Cam Rigs · Low-Light Sensors · Direct Board Audio',
        image: '/assets/photography/event.jpg',
        alt: 'Event videography atmosphere with concert lighting and confetti',
      },
      {
        id: 'wedding',
        index: '06',
        title: 'Wedding Films',
        tagline: 'Honest emotion preserved like a feature film',
        description:
          'Cinematic wedding storytelling across Coimbatore, Madurai, Chennai, Trichy, and destination venues—capturing rituals, vows, and celebration energy timelessly.',
        deliverables: ['Full-day documentary coverage', 'Teaser & cinematic highlight film', 'Ceremony & speech edits', 'Balanced audio & filmic grade'],
        specs: 'Stabilized Dual-Cam Coverage · Natural Light · Emotive Editing',
        image: '/assets/photography/wedding.jpg',
        alt: 'Warm golden-hour wedding film portrait of a couple holding a bouquet',
      },
      {
        id: 'trailers',
        index: '07',
        title: 'Trailers & Short Films',
        tagline: 'Pacing, tension & an unforgettable opening hook',
        description:
          'Narrative teasers, launch trailers, music visuals, and short-form cinema crafted with strong sound design and dramatic visual rhythm.',
        deliverables: ['Launch trailers & teasers', 'Short-form narrative films', 'Music & performance visuals', 'Title design & poster stills'],
        specs: 'High-Contrast Cinematography · Sound-Led Cut · Custom Titles',
        image: '/assets/services/video-production/cine-smoke.jpg',
        alt: 'Cinema camera framed in atmospheric smoke and directional beam of light',
      },
      {
        id: 'post',
        index: '08',
        title: 'Post-Production & Grade',
        tagline: 'Editing, sound design, titles & colour finishing',
        description:
          'Dedicated post-production for brands and creators needing sharp edits, clean dialogue/audio mixes, motion graphics, and consistent color grading.',
        deliverables: ['Offline & online video editing', 'Sound design, cleanup & final mix', 'Motion graphics & animated titles', 'Color grading & multi-ratio exports'],
        specs: 'Log-to-Rec709 Pipeline · Calibrated Grading · Web & Broadcast Specs',
        image: '/assets/services/video-production/cine-tilt.jpg',
        alt: 'Angled cinema camera rig in moody studio smoke ready for finishing',
      },
    ],
  },
  cta: {
    description:
      'Planning an ad film, corporate video, product launch, or event aftermovie in Coimbatore or anywhere in Tamil Nadu? Share your goals and our production desk will map the shoot.',
  },
}

const contentCreation: ServiceDetailConfig = {
  slug: 'content-creation',
  badge: 'SERVICES / 03 · PLATFORM & PULSE',
  badgeIcon: Share2,
  title: 'CONTENT CREATION',
  description:
    'Social-first content systems designed for Instagram Reels, YouTube Shorts, and digital campaigns across Coimbatore, Tamil Nadu, and India.',
  metaDescription:
    'Social media content creation agency in Coimbatore: Instagram Reels, vertical 9:16 video, UGC-style brand content, fashion reels, monthly batch shoots, and multi-format cutdowns across Tamil Nadu.',
  metaTags: ['Instagram Reels & Shorts', 'Vertical 9:16 Video', 'Monthly Batch Shoots', 'Multi-Format Cutdowns'],
  signature: {
    effect: 'publish',
    icon: Send,
    label: 'Go Live',
    ariaLabel: 'Go Live: play publish sound and live effect',
    hint: 'Click to publish',
    note: 'Instagram Reels · YouTube Shorts · LinkedIn · Digital Ads',
  },
  deliverables: [
    {
      title: 'Content concepts and formats',
      description: 'Hook-led scripts, recurring series, and trend-aware formats tailored to your audience and niche.',
    },
    {
      title: 'Platform-ready production',
      description: 'Shot, edited, subtitled, and paced natively for Reels, Shorts, LinkedIn, and paid social feeds.',
    },
    {
      title: 'Modular aspect ratios and cutdowns',
      description: 'Every hero shoot exported cleanly in 9:16, 4:5, 1:1, and 16:9 versions for effortless posting.',
    },
  ],
  deliverablesFootnote: 'Named, captioned & ready-to-publish asset packs',
  previewStyle: 'format',
  previewIcon: Smartphone,
  disciplines: {
    title: 'CONTENT CREATION SERVICES.',
    subtitle:
      'From scroll-stopping Instagram Reels to repeatable monthly content engines built for Tamil Nadu D2C brands, retail stores, and founders.',
    items: [
      {
        id: 'reels',
        index: '01',
        title: 'Reels & Short-Form',
        tagline: 'Strong hooks built for the first three seconds',
        description:
          'Vertical 9:16 videos written, filmed, and edited specifically for Instagram Reels and YouTube Shorts—combining crisp lighting with native retention pacing.',
        deliverables: ['Hook-led scripts & shot lists', 'Vertical studio or location shoot', 'Dynamic captions & sound sync', 'Ready-to-post Reels & Shorts'],
        specs: '9:16 Native · 60/24 FPS · Retention-First Editing',
        image: '/assets/projects/vertical-culture-content-creation.webp',
        alt: 'Creator filming vertical 9:16 social content on a gimbal inside a bright studio',
        focus: 'center 40%',
        format: '9:16',
      },
      {
        id: 'campaigns',
        index: '02',
        title: 'Social Campaigns',
        tagline: 'Coordinated launch drops across every feed',
        description:
          'Turn a festival sale, store opening, or new product launch into a unified sequence of teaser reels, carousels, stories, and hero campaign cuts.',
        deliverables: ['Launch theme & key visuals', 'Teaser, launch & sustain rollout', 'Carousel, story & feed assets', 'Paid social ad variations'],
        specs: 'Instagram · Facebook · YouTube · LinkedIn',
        image: '/assets/gallery/editorial-just-do-it.jpg',
        alt: 'Editorial social campaign visual layout with bold typography',
        focus: 'center 30%',
        format: '4:5',
      },
      {
        id: 'creator',
        index: '03',
        title: 'Creator-Led Content',
        tagline: 'Human warmth backed by studio polish',
        description:
          'Authentic founder-led series, team stories, and UGC-style product demos that feel relatable in-feed while keeping your brand credibility intact.',
        deliverables: ['Founder & expert talking-head shoots', 'UGC-style product walkthroughs', 'Creator direction on set', 'Branded edit & subtitle polish'],
        specs: 'Founder Series · UGC Demos · Clean Audio',
        image: '/assets/gallery/photographer-mirror.jpg',
        alt: 'Creator capturing behind-the-scenes photography in a studio mirror',
        focus: 'center 45%',
        format: '9:16',
      },
      {
        id: 'lifestyle',
        index: '04',
        title: 'Fashion & Lifestyle Content',
        tagline: 'Editorial energy made for mobile discovery',
        description:
          'Fast, expressive photo and reel packs tailored for boutiques, textile houses, jewellery labels, and lifestyle brands across Tiruppur, Coimbatore, Erode, and Chennai.',
        deliverables: ['Outfit & lookbook reels', 'New-collection drop packs', 'Behind-the-scenes clips', 'High-res feed & story stills'],
        specs: 'Styling-Friendly Lighting · Color-Matched Stills & Video',
        image: '/assets/photography/fashion.jpg',
        alt: 'Fashion lifestyle shoot against teal wall with neon accent lighting',
        focus: 'center 60%',
        format: '4:5',
      },
      {
        id: 'systems',
        index: '05',
        title: 'Content Systems & Planning',
        tagline: 'Consistent monthly output without last-minute panic',
        description:
          'Structured monthly batch-shoot days, repeatable content pillars, and clear editing templates so your brand stays active and recognizable week after week.',
        deliverables: ['Monthly content pillars & calendars', 'Single-day batch shoot planning', 'Reusable typography & caption kits', 'Organized asset delivery folders'],
        specs: 'Batch Production · Monthly Retainers · Brand Consistency',
        image: '/assets/gallery/creative-studio-session.jpg',
        alt: 'Creative team organizing monthly social content plans on a studio wall',
        format: '1:1',
      },
      {
        id: 'cutdowns',
        index: '06',
        title: 'Cutdowns & Versioning',
        tagline: 'Maximize every minute captured on set',
        description:
          'Transform one master ad film or shoot day into tailored ad lengths, aspect ratios, and bilingual caption cuts for wider reach across Tamil Nadu and India.',
        deliverables: ['9:16, 4:5, 1:1 & 16:9 exports', '6s, 15s & 30s ad cutdowns', 'English / Tamil subtitle options', 'Platform-named final folders'],
        specs: '9:16 · 4:5 · 1:1 · 16:9',
        image: '/assets/photography/commercial.jpg',
        alt: 'Commercial production asset prepared for multi-format campaign cutdowns',
        focus: 'center 40%',
        format: '16:9',
      },
    ],
  },
  cta: {
    description:
      'Whether you need launch-week Reels, founder video series, or a steady monthly content engine in Coimbatore and Tamil Nadu, we build the formats that keep your brand visible.',
  },
}

const creativeSolutions: ServiceDetailConfig = {
  slug: 'creative-solutions',
  badge: 'SERVICES / 04 · IDEA & DIRECTION',
  badgeIcon: Lightbulb,
  title: 'CREATIVE SOLUTIONS',
  description:
    'Production-led creative direction that turns business briefs into clear, shoot-ready visual worlds across Coimbatore and Tamil Nadu.',
  metaDescription:
    'Creative direction studio in Coimbatore: campaign concept development, visual treatments, storyboards, art direction, production design, and cohesive brand visual systems across Tamil Nadu & India.',
  metaTags: ['Creative Direction', 'Visual Treatments', 'Storyboards & Pre-Vis', 'Production Design'],
  signature: {
    effect: 'spark',
    icon: Lightbulb,
    label: 'Spark an Idea',
    ariaLabel: 'Spark an Idea: play chime and light effect',
    hint: 'Click to spark an idea',
    note: 'Strategy · Concept · Treatment · Production Design',
  },
  deliverables: [
    {
      title: 'Creative direction',
      description: 'A sharp creative point of view—defining the core idea, tone, audience angle, and visual language before production begins.',
    },
    {
      title: 'Visual treatments and story systems',
      description: 'Look decks, moodboards, scripts, and storyboards that let every stakeholder see the campaign before shoot day.',
    },
    {
      title: 'Production design and supervision',
      description: 'Set design, props, styling, and on-set creative supervision so the finished frame matches the approved vision.',
    },
  ],
  deliverablesFootnote: 'Shoot-ready decks, storyboards & creative briefs',
  previewStyle: 'studio',
  previewIcon: Compass,
  disciplines: {
    title: 'CREATIVE DISCIPLINES.',
    subtitle:
      'From blank-page brainstorming to on-set art direction, explore how we structure creative campaigns for brands across Tamil Nadu and India.',
    items: [
      {
        id: 'direction',
        index: '01',
        title: 'Creative Direction',
        tagline: 'One coherent visual voice across every asset',
        description:
          'We align marketing objectives, storytelling tone, and cinematography references so your films, photos, and social posts feel unmistakably connected.',
        deliverables: ['Brief discovery & positioning', 'Campaign core idea & tone', 'Visual & lighting direction', 'On-set & post supervision'],
        specs: 'Strategy · Tone · End-to-End Oversight',
        image: '/assets/projects/objects-in-motion-creative-direction.webp',
        alt: 'Creative directors reviewing visual campaign layouts inside a bright studio',
        focus: 'center 22%',
      },
      {
        id: 'concept',
        index: '02',
        title: 'Concept Development',
        tagline: 'Distinct ideas built to be produced cleanly',
        description:
          'Structured ideation sessions that deliver practical, high-impact campaign concepts suited to your budget, timeline, and regional Tamil Nadu or national audience.',
        deliverables: ['Discovery & ideation sessions', 'Multiple creative route options', 'Script & hook outlines', 'Decision-ready pitch decks'],
        specs: 'Ideation · Campaign Routes · Scripting',
        image: '/assets/gallery/creative-studio-session.jpg',
        alt: 'Team developing campaign concepts and pinning visual references to a wall',
      },
      {
        id: 'treatments',
        index: '03',
        title: 'Visual Treatments & Moodboards',
        tagline: 'Approve the look before cameras roll',
        description:
          'Detailed look decks featuring lighting references, color palettes, wardrobe cues, and lens tone so everyone walks onto set completely aligned.',
        deliverables: ['Director look decks & moodboards', 'Color & lighting palettes', 'Visual pacing references', 'Framing & styling guides'],
        specs: 'Look Decks · Color Studies · References',
        image: '/assets/projects/objects-in-motion-creative-direction.webp',
        alt: 'Printed moodboard frames and color studies arranged on a studio table',
        focus: 'center 92%',
      },
      {
        id: 'storyboards',
        index: '04',
        title: 'Storyboards & Pre-Vis',
        tagline: 'Decide every key frame before shoot day',
        description:
          'Shot lists, storyboards, and practical schedules that eliminate wasted hours on set and guarantee complete coverage for every deliverable.',
        deliverables: ['Frame-by-frame storyboards', 'Detailed shot & gear lists', 'Location & call-sheet planning', 'Pre-production shoot packs'],
        specs: 'Boards · Shot Lists · Schedule Locks',
        image: '/assets/projects/kinetic-brand-film.webp',
        alt: 'Production team reviewing camera framing and lighting setup on set',
        focus: 'center 28%',
      },
      {
        id: 'production-design',
        index: '05',
        title: 'Production Design & Styling',
        tagline: 'Environments and props that serve the story',
        description:
          'Thoughtful backdrops, set builds, surface textures, props, and wardrobe direction supervised live on shoot day for authentic on-camera results.',
        deliverables: ['Set & backdrop direction', 'Prop sourcing & tabletop styling', 'Wardrobe look coordination', 'Live art-department oversight'],
        specs: 'Set Styling · Props · On-Set Supervision',
        image: '/assets/photography/architectural.jpg',
        alt: 'Carefully composed interior environment with warm architectural lighting',
      },
      {
        id: 'visual-systems',
        index: '06',
        title: 'Brand Visual Systems',
        tagline: 'Campaign consistency across print, web & social',
        description:
          'Reusable key-visual frameworks, typography guidelines, and framing templates that help your internal marketing team scale campaigns smoothly.',
        deliverables: ['Campaign key visual kits', 'Color & typography rules', 'Social & ad layout templates', 'Organized asset handoff guides'],
        specs: 'Key Visuals · Guidelines · Templates',
        image: '/assets/gallery/editorial-just-do-it.jpg',
        alt: 'Bold editorial key visual combining structured typography and high-contrast photography',
        focus: 'center 12%',
      },
    ],
  },
  cta: {
    description:
      'Have a product launch, rebrand, or campaign idea in Coimbatore or Tamil Nadu? We turn rough briefs into structured creative treatments and shoot-ready production plans.',
  },
}

export const serviceDetails: Record<string, ServiceDetailConfig> = {
  [photography.slug]: photography,
  [videoProduction.slug]: videoProduction,
  [contentCreation.slug]: contentCreation,
  [creativeSolutions.slug]: creativeSolutions,
}

/** Content Creation format switcher options (ratio value + human label). */
export const FRAME_FORMATS: readonly { value: FrameFormat; label: string; ratio: number }[] = [
  { value: '9:16', label: 'Reels', ratio: 9 / 16 },
  { value: '4:5', label: 'Feed', ratio: 4 / 5 },
  { value: '1:1', label: 'Square', ratio: 1 },
  { value: '16:9', label: 'Wide', ratio: 16 / 9 },
]
