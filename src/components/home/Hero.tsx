import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import gsap from 'gsap'
import '../../styles/hero.css'

const HERO_PORTFOLIO_CARDS = [
  {
    title: 'Silk Sarees',
    alt: 'Silk saree commercial studio photography shoot with softbox lighting',
    src: '/assets/product_shoot/1.png',
    to: '/services/photography',
  },
  {
    title: 'Beverages',
    alt: 'Colorful beverage bottles commercial product shoot in studio',
    src: '/assets/product_shoot/2.png',
    to: '/services/photography',
  },
  {
    title: 'FMCG Foods',
    alt: 'Sugarcane jaggery packaged food product shoot in studio',
    src: '/assets/product_shoot/3.png',
    to: '/services/photography',
  },
  {
    title: 'Appliances',
    alt: 'Water purifier commercial appliance photography with teal lighting',
    src: '/assets/product_shoot/8.png',
    to: '/services/photography',
  },
  {
    title: 'Textiles',
    alt: 'Multi-saree textile collection catalog shoot with tethered capture',
    src: '/assets/product_shoot/5.png',
    to: '/services/photography',
  },
  {
    title: 'Packshots',
    alt: 'Lemon pickle jar warm studio packshot photography setup',
    src: '/assets/product_shoot/9.png',
    to: '/services/photography',
  },
] as const

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const displayIndex = hoveredIndex ?? activeIndex

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (hoveredIndex !== null) return
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_PORTFOLIO_CARDS.length)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [hoveredIndex])

  useEffect(() => {
    if (!root.current) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reducedMotion.matches) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from('.ikasle-hero-intro-text, .ikasle-hero-ctas, .ikasle-hero-meta', {
        opacity: 0,
        y: 20,
        stagger: 0.08,
        duration: 0.65,
      })
        .from(
          '.ikasle-hero-word',
          { opacity: 0, y: 42, scale: 0.97, duration: 0.8 },
          '-=0.42',
        )
        .from(
          '.ikasle-hero-subword',
          { opacity: 0, y: 14, duration: 0.5 },
          '-=0.45',
        )
        .from(
          '.ikasle-hero-card',
          { opacity: 0, y: 36, stagger: 0.07, duration: 0.65 },
          '-=0.38',
        )
        .from(
          '.ikasle-hero-camera',
          { opacity: 0, y: 60, scale: 0.94, duration: 0.9 },
          '-=0.55',
        )
    }, root)

    return () => ctx.revert()
  }, [])

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (!root.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = root.current.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    root.current.style.setProperty('--parallax-x', `${(nx * 24).toFixed(1)}px`)
    root.current.style.setProperty('--parallax-y', `${(ny * 18).toFixed(1)}px`)
  }

  const handlePointerLeave = () => {
    if (!root.current) return
    root.current.style.setProperty('--parallax-x', '0px')
    root.current.style.setProperty('--parallax-y', '0px')
  }

  return (
    <section
      ref={root}
      className="ikasle-hero"
      aria-labelledby="hero-title"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Background atmospheric grid with glowing intersection points */}
      <div className="ikasle-hero-grid" aria-hidden="true" />
      <div className="ikasle-hero-glow" aria-hidden="true" />

      {/* Left-side cinematographer with tripod silhouette */}
      <div className="ikasle-hero-operator" aria-hidden="true">
        <img
          src="/assets/camera/cinema-camera-placeholder.png"
          alt=""
          loading="eager"
          decoding="async"
          draggable={false}
        />
      </div>

      {/* Top introduction copy + CTAs + right brand positioning */}
      <div className="ikasle-hero-top">
        <div className="ikasle-hero-intro">
          <p className="ikasle-hero-intro-text">
            We turn ideas into powerful visual experiences. Crafted with creativity, captured with precision, and produced to make an impact.
          </p>
          <div className="ikasle-hero-ctas">
            <Link to="/portfolio" className="ikasle-hero-cta primary">
              Explore Our Work <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link to="/contact" className="ikasle-hero-cta secondary">
              Start Your Project
            </Link>
          </div>
        </div>

        <aside className="ikasle-hero-meta" aria-label="Studio positioning">
          <span className="ikasle-hero-year">© 2026</span>
          <p className="ikasle-hero-tagline">Every Frame. A Powerful Story.</p>
          <p className="ikasle-hero-location">Creative Production Studio in Coimbatore, Tamil Nadu.</p>
        </aside>
      </div>

      {/* Center layered typography + portfolio cards row + overlapping camera */}
      <div className="ikasle-hero-stage">
        <div className="ikasle-hero-brand">
          <h1 id="hero-title" className="ikasle-hero-h1">
            <img
              src="/assets/logo.png"
              alt="IKASLÉ Productions"
              className="ikasle-hero-logo"
              loading="eager"
              decoding="async"
              draggable={false}
            />
          </h1>
        </div>

        <div className="ikasle-hero-cards-wrap">
          <div
            className="ikasle-hero-cards"
            role="list"
            aria-label="Featured creative production categories"
            onPointerLeave={() => setHoveredIndex(null)}
          >
            {HERO_PORTFOLIO_CARDS.map((card, idx) => (
              <Link
                key={card.title}
                to={card.to}
                role="listitem"
                className={`ikasle-hero-card ${idx === displayIndex ? 'is-lens-active' : ''}`}
                onPointerEnter={() => setHoveredIndex(idx)}
                onFocus={() => setHoveredIndex(idx)}
                onBlur={() => setHoveredIndex(null)}
              >
                <img
                  src={card.src}
                  alt={card.alt}
                  loading="eager"
                  decoding="async"
                  draggable={false}
                />
                <span className="ikasle-hero-card-label">{card.title}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Foreground photorealistic DSLR camera playing the background reel images inside its lens */}
        <div className="ikasle-hero-camera" aria-hidden="true">
          <div className="ikasle-camera-photo-wrap">
            <img
              src="/assets/camera/ikasle-hero-camera.png"
              alt=""
              className="ikasle-camera-photo"
              loading="eager"
              decoding="async"
              draggable={false}
            />
            <div className="ikasle-lens-video-slot">
              {HERO_PORTFOLIO_CARDS.map((card, idx) => (
                <img
                  key={card.title}
                  src={card.src}
                  alt=""
                  className={`ikasle-camera-lens-slide ${idx === displayIndex ? 'is-active' : ''}`}
                  loading="eager"
                  decoding="async"
                  draggable={false}
                />
              ))}
              <div className="ikasle-camera-lens-reflection" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
