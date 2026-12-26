/**
 * Centralized SEO configuration and structured data builders for IKASLÉ Productions.
 * Aligned to the verified live domain with zero keyword cannibalization across routes.
 * Primary studio location: 1639/ A, 2nd Floor, Hopes, Coimbatore, Tamil Nadu 641004, India.
 */

export const SITE_META = {
  name: 'IKASLÉ Productions',
  legalName: 'IKASLÉ Productions',
  url: 'https://ikasleproduction.vercel.app',
  email: 'ikasleproduction@gmail.com',
  phone: '+91 78451 32962',
  phoneSchema: '+91-78451-32962',
  location: {
    streetAddress: '1639/ A, 2nd Floor, Hopes',
    city: 'Coimbatore',
    region: 'Tamil Nadu',
    postalCode: '641004',
    country: 'IN',
    countryName: 'India',
    lat: 11.0168,
    lng: 76.9558,
  },
  defaultTitle: 'IKASLÉ Productions — Creative Production Studio in Coimbatore, Tamil Nadu',
  titleTemplate: (pageTitle: string) =>
    pageTitle.includes('IKASLÉ') ? pageTitle : `${pageTitle} — IKASLÉ Productions`,
  defaultDescription:
    'IKASLÉ Productions is a full-service creative production studio in Coimbatore, Tamil Nadu delivering commercial video production, brand films, photography, content creation, and creative direction across India.',
  defaultKeywords: [
    'creative production company Coimbatore',
    'video production Coimbatore',
    'commercial photography Coimbatore',
    'brand films Tamil Nadu',
    'content creation agency Coimbatore',
    'ad film makers Coimbatore',
    'product photography studio Coimbatore',
    'creative direction studio South India',
    'IKASLÉ Productions',
  ],
  defaultImage: '/assets/gallery/canon-cinema-rig.jpg',
  defaultImageAlt: 'IKASLÉ Productions cinema camera rig on set in Coimbatore',
} as const

export const SERVICE_AREAS = [
  { '@type': 'City', name: 'Coimbatore' },
  { '@type': 'City', name: 'Tiruppur' },
  { '@type': 'City', name: 'Erode' },
  { '@type': 'City', name: 'Salem' },
  { '@type': 'City', name: 'Madurai' },
  { '@type': 'City', name: 'Chennai' },
  { '@type': 'State', name: 'Tamil Nadu' },
  { '@type': 'Country', name: 'India' },
] as const

export interface PageSEOConfig {
  title: string
  description: string
  keywords: string[]
  canonicalPath: string
  image?: string
  imageAlt?: string
  type?: 'website' | 'article'
  noindex?: boolean
  structuredData?: Record<string, unknown>
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_META.url}${item.path.startsWith('/') ? item.path : `/${item.path}`}`,
    })),
  }
}

export function buildFAQSchema(faqs: ReadonlyArray<{ q: string; a: string }>) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  }
}

const PROVIDER_REF = {
  '@type': ['LocalBusiness', 'ProfessionalService'],
  '@id': `${SITE_META.url}/#organization`,
  name: SITE_META.name,
  url: `${SITE_META.url}/`,
  telephone: SITE_META.phoneSchema,
  email: SITE_META.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE_META.location.streetAddress,
    addressLocality: SITE_META.location.city,
    addressRegion: SITE_META.location.region,
    postalCode: SITE_META.location.postalCode,
    addressCountry: SITE_META.location.country,
  },
}

/**
 * Primary keyword mapping (one clear focus per page to prevent cannibalization):
 * - /                           -> creative production studio in Coimbatore
 * - /about                      -> about IKASLÉ Productions Coimbatore
 * - /services                   -> creative production services Tamil Nadu
 * - /services/photography       -> commercial & product photography Coimbatore
 * - /services/video-production  -> commercial video production & ad films Coimbatore
 * - /services/content-creation  -> social media content creation & Reels agency Coimbatore
 * - /services/creative-solutions-> creative direction & production design Coimbatore
 * - /portfolio                  -> commercial film & photography portfolio Coimbatore
 * - /contact                    -> contact video production studio Coimbatore
 */
export const PAGE_SEO: Record<string, PageSEOConfig> = {
  home: {
    title: 'IKASLÉ Productions — Creative Production Studio in Coimbatore, Tamil Nadu',
    description:
      'Coimbatore creative production studio for commercial video production, brand films, photography, social-first content creation, and creative direction across Tiruppur, Erode, Salem, Madurai, Chennai, and India.',
    keywords: [
      'creative production studio Coimbatore',
      'creative agency Tamil Nadu',
      'brand film production studio Coimbatore',
      'commercial film and photography Coimbatore',
      'IKASLÉ Productions',
      'production house South India',
      'creative studio Tiruppur Erode Salem',
      'visual storytelling studio Chennai Madurai',
    ],
    canonicalPath: '/',
    image: '/assets/gallery/canon-cinema-rig.jpg',
    imageAlt: 'IKASLÉ Productions cinema camera rig inside Coimbatore studio',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': ['LocalBusiness', 'ProfessionalService'],
      '@id': `${SITE_META.url}/#organization`,
      name: SITE_META.name,
      url: `${SITE_META.url}/`,
      logo: `${SITE_META.url}/assets/logo.png`,
      image: `${SITE_META.url}/assets/gallery/canon-cinema-rig.jpg`,
      description: SITE_META.defaultDescription,
      telephone: SITE_META.phoneSchema,
      email: SITE_META.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: SITE_META.location.streetAddress,
        addressLocality: SITE_META.location.city,
        addressRegion: SITE_META.location.region,
        postalCode: SITE_META.location.postalCode,
        addressCountry: SITE_META.location.country,
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: SITE_META.location.lat,
        longitude: SITE_META.location.lng,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '09:00',
          closes: '19:00',
        },
      ],
      areaServed: SERVICE_AREAS,
      sameAs: [
        'https://www.instagram.com/ikasleproductions',
        'https://www.youtube.com/@ikasleproductions',
        'https://vimeo.com/ikasleproductions',
        'https://wa.me/917845132962',
      ],
      priceRange: '₹₹–₹₹₹',
    },
  },

  about: {
    title: 'About IKASLÉ Productions — Creative Studio & Filmmaking Approach',
    description:
      'Discover how IKASLÉ Productions brings photography, filmmaking, content creation, and creative direction together under one production-minded workflow in Coimbatore, Tamil Nadu.',
    keywords: [
      'about IKASLÉ Productions',
      'filmmaking workflow Coimbatore',
      'creative production team Tamil Nadu',
      'production studio Hopes Coimbatore',
      'visual storytelling philosophy',
    ],
    canonicalPath: '/about',
    image: '/assets/gallery/creative-studio-session.jpg',
    imageAlt: 'IKASLÉ Productions creative team planning visual concepts in studio',
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'AboutPage',
          name: 'About IKASLÉ Productions',
          url: `${SITE_META.url}/about`,
          description:
            'IKASLÉ Productions brings photography, filmmaking, content, and creative thinking together under one production-minded approach in Coimbatore.',
        },
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ]),
      ],
    },
  },

  services: {
    title: 'Creative Production Services in Tamil Nadu — Photo, Film & Content',
    description:
      'Full-service production capabilities from Coimbatore across Tamil Nadu and India: Commercial Photography, Video Production, Social Content Creation, and Creative Solutions.',
    keywords: [
      'creative production services Tamil Nadu',
      'photography and video production services Coimbatore',
      'corporate and commercial production Chennai Madurai',
      'brand content production Tiruppur Erode Salem',
      'end-to-end production house India',
    ],
    canonicalPath: '/services',
    image: '/assets/services/video-production/cine-wide.jpg',
    imageAlt: 'Cinema camera setup representing IKASLÉ Productions full-service capabilities',
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          serviceType: 'Creative Production & Filmmaking',
          provider: PROVIDER_REF,
          areaServed: SERVICE_AREAS,
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'IKASLÉ Productions Services',
            itemListElement: [
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Photography',
                  url: `${SITE_META.url}/services/photography`,
                  description:
                    'Product, wedding, event, fashion, corporate, commercial, portrait, food, architectural, and industrial photography.',
                },
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Video Production',
                  url: `${SITE_META.url}/services/video-production`,
                  description:
                    'Commercial films, brand documentaries, promotional videos, editing, sound design, and color grading.',
                },
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Content Creation',
                  url: `${SITE_META.url}/services/content-creation`,
                  description:
                    'Platform-native vertical Reels, episodic digital series, and modular social content systems.',
                },
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Creative Solutions',
                  url: `${SITE_META.url}/services/creative-solutions`,
                  description:
                    'Concept development, visual treatments, storyboards, art direction, and production design.',
                },
              },
            ],
          },
        },
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ]),
      ],
    },
  },

  photography: {
    title: 'Commercial, Product & Editorial Photography in Coimbatore',
    description:
      'Specialized photography services in Coimbatore & Tamil Nadu: Product, Wedding, Event, Fashion, Corporate, Commercial, Portrait, Food, Architectural & Industrial photography with color-calibrated retouching.',
    keywords: [
      'commercial photographer Coimbatore',
      'product photography studio Coimbatore',
      'wedding photography Coimbatore',
      'event photographer Coimbatore',
      'fashion photography Tamil Nadu',
      'corporate headshot photography Coimbatore',
      'editorial portrait photographer Coimbatore',
      'food photography studio Coimbatore',
      'architectural photography Tamil Nadu',
      'industrial photography Coimbatore Tiruppur',
    ],
    canonicalPath: '/services/photography',
    image: '/assets/photography/commercial.jpg',
    imageAlt: 'Commercial studio lighting and camera setup at IKASLÉ Productions Coimbatore',
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: 'Photography Services — IKASLÉ Productions',
          serviceType: 'Commercial, Product & Editorial Photography',
          provider: PROVIDER_REF,
          areaServed: SERVICE_AREAS,
          url: `${SITE_META.url}/services/photography`,
          description:
            'Purposeful image-making across 10 specialized disciplines: product, wedding, event, fashion, corporate, commercial, portrait, food, architectural, and industrial photography.',
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Photography Disciplines',
            itemListElement: [
              'Product Photography',
              'Wedding Photography',
              'Event Photography',
              'Fashion Photography',
              'Corporate Photography',
              'Commercial Photography',
              'Portrait Photography',
              'Food Photography',
              'Architectural Photography',
              'Industrial Photography',
            ].map((name) => ({
              '@type': 'Offer',
              itemOffered: { '@type': 'Service', name },
            })),
          },
        },
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: 'Photography', path: '/services/photography' },
        ]),
      ],
    },
  },

  videoProduction: {
    title: 'Commercial Video Production & Ad Film Makers in Coimbatore',
    description:
      'End-to-end video production company in Coimbatore: commercial ad films, brand documentaries, promotional videos, corporate films, cinema camera shoots, sound design, and color grading across Tamil Nadu & India.',
    keywords: [
      'video production company Coimbatore',
      'ad film makers Coimbatore',
      'commercial video production Tamil Nadu',
      'brand film production Chennai Madurai',
      'corporate film makers Coimbatore',
      'promotional video production Tiruppur Erode',
      'post production color grading Coimbatore',
      'cinematic storytelling India',
    ],
    canonicalPath: '/services/video-production',
    image: '/assets/services/video-production/cine-wide.jpg',
    imageAlt: 'Cinema camera rig under studio spotlight for commercial film production in Coimbatore',
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: 'Video Production Services — IKASLÉ Productions',
          serviceType: 'Commercial Video Production & Ad Filmmaking',
          provider: PROVIDER_REF,
          areaServed: SERVICE_AREAS,
          url: `${SITE_META.url}/services/video-production`,
          description:
            'End-to-end film production from scripts, treatments, and studio shoots to editing, sound mixing, and color grading.',
        },
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: 'Video Production', path: '/services/video-production' },
        ]),
      ],
    },
  },

  contentCreation: {
    title: 'Social Media Content Creation & Reels Agency in Coimbatore',
    description:
      'Social-first content creation agency in Coimbatore: Instagram Reels, vertical 9:16 videos, product launch cutdowns, and repeatable monthly content systems for brands across Tamil Nadu & India.',
    keywords: [
      'content creation agency Coimbatore',
      'Instagram Reels production Coimbatore',
      'short-form video agency Tamil Nadu',
      'vertical 9:16 video production',
      'social media content studio Coimbatore',
      'brand content systems India',
      'digital content production Tiruppur Erode',
    ],
    canonicalPath: '/services/content-creation',
    image: '/assets/projects/vertical-culture-content-creation.webp',
    imageAlt: 'Vertical 9:16 social content production shoot in studio',
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: 'Content Creation Services — IKASLÉ Productions',
          serviceType: 'Digital & Social Media Content Creation',
          provider: PROVIDER_REF,
          areaServed: SERVICE_AREAS,
          url: `${SITE_META.url}/services/content-creation`,
          description:
            'Repeatable, platform-native content systems built for Instagram Reels, YouTube Shorts, digital campaigns, and multi-format brand storytelling.',
        },
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: 'Content Creation', path: '/services/content-creation' },
        ]),
      ],
    },
  },

  creativeSolutions: {
    title: 'Creative Direction, Concept Development & Production Design',
    description:
      'Production-led creative direction in Coimbatore: visual treatments, storyboarding, art direction, campaign concept development, and production design for ambitious brands across India.',
    keywords: [
      'creative direction studio Coimbatore',
      'concept development agency Tamil Nadu',
      'visual treatments and storyboards',
      'production design Coimbatore',
      'campaign art direction India',
      'brand visual system studio',
    ],
    canonicalPath: '/services/creative-solutions',
    image: '/assets/gallery/creative-studio-session.jpg',
    imageAlt: 'Creative direction moodboard and concept planning session at IKASLÉ Productions',
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: 'Creative Solutions — IKASLÉ Productions',
          serviceType: 'Creative Direction & Production Design',
          provider: PROVIDER_REF,
          areaServed: SERVICE_AREAS,
          url: `${SITE_META.url}/services/creative-solutions`,
          description:
            'Creative direction connecting bold briefs to production-ready visual worlds, treatments, storyboards, and art direction.',
        },
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: 'Creative Solutions', path: '/services/creative-solutions' },
        ]),
      ],
    },
  },

  work: {
    title: 'Portfolio & Selected Works — IKASLÉ Productions',
    description:
      'Explore IKASLÉ Productions portfolio across commercial films, editorial photography, brand campaigns, vertical content, and atmospheric visual treatments crafted in Coimbatore.',
    keywords: [
      'commercial film portfolio Coimbatore',
      'photography portfolio Tamil Nadu',
      'brand campaign showcase',
      'creative production portfolio India',
      'IKASLÉ Productions work',
    ],
    canonicalPath: '/portfolio',
    image: '/assets/projects/kinetic-brand-film.webp',
    imageAlt: 'Selected commercial film frame from IKASLÉ Productions portfolio',
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          name: 'Portfolio — IKASLÉ Productions',
          url: `${SITE_META.url}/portfolio`,
          description:
            'Explore IKASLÉ Productions selected frames — commercial films, editorial photography, brand campaigns, and creative productions.',
        },
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Portfolio', path: '/portfolio' },
        ]),
      ],
    },
  },

  portfolio: {
    title: 'Portfolio & Selected Works — IKASLÉ Productions',
    description:
      'Explore IKASLÉ Productions portfolio across commercial films, editorial photography, brand campaigns, vertical content, and atmospheric visual treatments crafted in Coimbatore.',
    keywords: [
      'commercial film portfolio Coimbatore',
      'photography portfolio Tamil Nadu',
      'brand campaign showcase',
      'creative production portfolio India',
      'IKASLÉ Productions work',
    ],
    canonicalPath: '/portfolio',
    image: '/assets/projects/kinetic-brand-film.webp',
    imageAlt: 'Selected commercial film frame from IKASLÉ Productions portfolio',
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          name: 'Portfolio — IKASLÉ Productions',
          url: `${SITE_META.url}/portfolio`,
          description:
            'Explore IKASLÉ Productions selected frames — commercial films, editorial photography, brand campaigns, and creative productions.',
        },
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Portfolio', path: '/portfolio' },
        ]),
      ],
    },
  },

  contact: {
    title: 'Contact IKASLÉ Productions — Book a Shoot in Coimbatore',
    description:
      'Start a photography, commercial film, social content, or creative direction project with IKASLÉ Productions at 1639/ A, 2nd Floor, Hopes, Coimbatore 641004. Call +91 78451 32962.',
    keywords: [
      'contact video production studio Coimbatore',
      'book commercial photographer Coimbatore',
      'film studio Hopes Coimbatore',
      'IKASLÉ Productions phone WhatsApp',
      'production inquiry Tamil Nadu',
    ],
    canonicalPath: '/contact',
    image: '/assets/gallery/canon-cinema-rig.jpg',
    imageAlt: 'Contact IKASLÉ Productions studio in Hopes, Coimbatore',
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ContactPage',
          name: 'Contact IKASLÉ Productions',
          url: `${SITE_META.url}/contact`,
          description:
            'Commission commercial films, photography, content creation, and creative direction with IKASLÉ Productions in Coimbatore, Tamil Nadu.',
          mainEntity: PROVIDER_REF,
        },
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ]),
      ],
    },
  },

  privacy: {
    title: 'Privacy Policy',
    description:
      'Read the privacy policy of IKASLÉ Productions to learn how your personal and project enquiry information is handled and safeguarded.',
    keywords: ['privacy policy', 'IKASLÉ Productions privacy', 'data protection'],
    canonicalPath: '/privacy-policy',
  },

  terms: {
    title: 'Terms & Conditions',
    description:
      'Review the commercial engagement terms, intellectual property policies, and production conditions for IKASLÉ Productions.',
    keywords: ['terms and conditions', 'production terms of service', 'client agreement'],
    canonicalPath: '/terms-and-conditions',
  },

  notFound: {
    title: '404 — Frame Not Found',
    description: 'The requested page or shot did not make the final cut. Return to the home page.',
    keywords: ['404 not found'],
    canonicalPath: '/404',
    noindex: true,
  },
}

/**
 * Helper to generate SEO metadata + BreadcrumbList + CreativeWork schema
 * for individual portfolio project detail pages.
 */
export function getProjectSEO(project: {
  slug: string
  title: string
  summary: string
  category: string
  image?: string
  tagline?: string
}): PageSEOConfig {
  const imagePath = project.image ?? SITE_META.defaultImage
  return {
    title: `${project.title} — ${project.category} Case Study`,
    description: `${project.summary} ${project.tagline ? project.tagline : ''} Crafted by IKASLÉ Productions, Coimbatore.`.trim(),
    keywords: [
      project.title,
      project.category,
      'creative production case study',
      'IKASLÉ Productions Coimbatore',
      'commercial showcase Tamil Nadu',
    ],
    canonicalPath: `/work/${project.slug}`,
    image: imagePath,
    imageAlt: `${project.title} — ${project.category} by IKASLÉ Productions`,
    type: 'article',
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CreativeWork',
          name: project.title,
          headline: project.title,
          description: project.summary,
          genre: project.category,
          image: `${SITE_META.url}${imagePath}`,
          creator: {
            '@type': 'Organization',
            '@id': `${SITE_META.url}/#organization`,
            name: SITE_META.name,
          },
        },
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Portfolio', path: '/portfolio' },
          { name: project.title, path: `/work/${project.slug}` },
        ]),
      ],
    },
  }
}
