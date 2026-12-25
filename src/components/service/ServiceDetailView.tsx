import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { services } from '../../data/site'
import type { ServiceDetailConfig } from '../../data/serviceDetails'
import { useReveal } from '../../hooks/useReveal'
import { Marquee } from '../fx/Marquee'
import { PageCTA } from '../page/PageCTA'
import { PageAtmosphere, SectionDivider } from '../page/PageChrome'
import { ServiceDisciplines } from './ServiceDisciplines'
import { ServiceHero } from './ServiceHero'

/**
 * The shared layout for every service detail page:
 * breadcrumb, hero + deliverables, interactive disciplines, and a closing call to action.
 * Content, imagery and the signature effect all come from `config`.
 */
export function ServiceDetailView({ config }: { config: ServiceDetailConfig }) {
  const pageRef = useRef<HTMLDivElement>(null)
  useReveal(pageRef)

  // Instant jump to top (the document uses smooth scrolling for anchors).
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [])

  return (
    <div
      ref={pageRef}
      className="page service-detail-page"
      data-service={config.slug}
      data-effect={config.signature.effect}
    >
      <PageAtmosphere />
      <nav className="service-breadcrumb" aria-label="Breadcrumb">
        <ol>
          <li>
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
          </li>
          <li>
            <Link to="/services">Services</Link>
            <span aria-hidden="true">/</span>
          </li>
          <li aria-current="page">{config.title}</li>
        </ol>
      </nav>
      <ServiceHero config={config} />
      <Marquee className="fx-band" items={config.metaTags} duration={44} />
      <SectionDivider label="02 / SERVICES LIST" />
      <ServiceDisciplines config={config} />
      <SectionDivider label="03 / EXPLORE OTHER SERVICES" />
      <nav className="service-related-section" aria-label="Related production services">
        <div className="service-related-grid">
          {services
            .filter((s) => s.slug !== config.slug)
            .map((related) => {
              const Icon = related.icon
              return (
                <Link key={related.slug} to={`/services/${related.slug}`} className="service-related-card glass">
                  <div className="service-related-top">
                    <span>{related.index}</span>
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <h3>{related.title}</h3>
                  <p>{related.description}</p>
                  <span className="service-related-cta">
                    Explore {related.title} <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              )
            })}
        </div>
      </nav>
      <SectionDivider label="04 / START A PRODUCTION" />
      <PageCTA description={config.cta.description} />
    </div>
  )
}
