import { useState } from 'react'
import { ArrowDownRight, ArrowUpRight, BookOpen, ChartNoAxesCombined, FileText, Sprout } from 'lucide-react'
import { Link } from 'react-router-dom'
import wheat from '../../brabuary-jukebox-bg-removed.png'
import styles from './Resources.module.css'

type ResourceKind = 'Research' | 'Data' | 'Guide'

const resources: {
  kind: ResourceKind
  title: string
  summary: string
  source: string
  date: string
  url: string
}[] = [
  {
    kind: 'Research',
    title: 'Renewables 2026',
    summary: 'The IEA’s annual analysis of renewable energy forecasts through 2031, including electricity, transport, heat, biogases and energy security.',
    source: 'International Energy Agency',
    date: 'November 2026',
    url: 'https://www.iea.org/reports/renewables-2026',
  },
  {
    kind: 'Research',
    title: 'Energy Efficiency 2026',
    summary: 'An overview of energy demand, intensity, investment and policy, with analysis across buildings, industry, transport and power systems.',
    source: 'International Energy Agency',
    date: 'November 2026',
    url: 'https://www.iea.org/reports/energy-efficiency-2026',
  },
  {
    kind: 'Data',
    title: 'Energy Efficiency Progress Tracker',
    summary: 'Explore how energy-efficiency progress is measured across regions and sectors with the IEA’s data explorer.',
    source: 'International Energy Agency',
    date: 'Data explorer',
    url: 'https://www.iea.org/data-and-statistics/data-tools/energy-efficiency-progress-tracker',
  },
  {
    kind: 'Data',
    title: 'Renewable Electricity Progress Tracker',
    summary: 'Follow renewable electricity developments and country ambitions using the IEA’s progress-tracking data.',
    source: 'International Energy Agency',
    date: 'Data explorer',
    url: 'https://www.iea.org/data-and-statistics/data-tools/renewable-electricity-progress-tracker',
  },
  {
    kind: 'Guide',
    title: 'What belongs in a practical energy plan?',
    summary: 'A project checklist from Root & Current: begin with energy use, test efficiency options, then compare generation, storage and delivery needs.',
    source: 'Root & Current field guide',
    date: 'A 5-minute read',
    url: '/solutions',
  },
]

const filters = ['All notes', 'Research', 'Data', 'Guide'] as const
type Filter = (typeof filters)[number]

export default function Resources() {
  const [activeFilter, setActiveFilter] = useState<Filter>('All notes')
  const visibleResources = activeFilter === 'All notes'
    ? resources
    : resources.filter((resource) => resource.kind === activeFilter)

  return (
    <>
      <section className={`${styles.hero} page-width`}>
        <div className={styles.heroCopy}>
          <span className="eyebrow">Field notes & useful reading</span>
          <h1>Good questions<br /><span>make better energy.</span></h1>
          <p>Research, data and plain-language starting points for everyone building a cleaner energy future.</p>
        </div>
        <div className={styles.heroArt}>
          <div className={styles.artPanel} />
          <img src={wheat} alt="Golden wheat, a symbol of sustainable growing" />
          <div className={styles.heroBadge}><BookOpen size={16} /><span>LEARN, THEN GROW</span></div>
        </div>
      </section>

      <section className={`${styles.library} page-width`}>
        <div className={styles.libraryTop}>
          <div><span className="eyebrow">The reading room</span><h2 className="section-heading">A little more context.</h2></div>
          <p>We start with primary sources and make space for the details behind the headline.</p>
        </div>
        <div className={styles.filters} aria-label="Filter field notes">
          {filters.map((filter) => (
            <button
              type="button"
              key={filter}
              className={activeFilter === filter ? styles.activeFilter : undefined}
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
            >
              {filter}
            </button>
          ))}
          <span>{visibleResources.length} {visibleResources.length === 1 ? 'note' : 'notes'}</span>
        </div>
        <div className={styles.resourceGrid}>
          {visibleResources.map((resource, index) => {
            const Icon = resource.kind === 'Research' ? FileText : resource.kind === 'Data' ? ChartNoAxesCombined : Sprout
            const external = resource.url.startsWith('http')
            return (
              <article className={styles.resourceCard} key={resource.title}>
                <div className={styles.cardMeta}><span><Icon size={14} />{resource.kind}</span><span>{resource.date}</span></div>
                <div className={`${styles.cardArt} ${index % 2 === 0 ? styles.cardArtGreen : styles.cardArtCream}`}>
                  <img src={wheat} alt="" loading="lazy" />
                  <span>{resource.kind === 'Research' ? 'THE BIG PICTURE' : resource.kind === 'Data' ? 'TRACK THE CHANGE' : 'A PLACE TO BEGIN'}</span>
                </div>
                <div className={styles.cardCopy}>
                  <span className={styles.source}>{resource.source}</span>
                  <h3>{resource.title}</h3>
                  <p>{resource.summary}</p>
                  {external ? (
                    <a className="arrow-link" href={resource.url} target="_blank" rel="noreferrer">
                      Read the source <ArrowUpRight size={15} />
                    </a>
                  ) : (
                    <Link className="arrow-link" to={resource.url}>
                      Explore the guide <ArrowDownRight size={15} />
                    </Link>
                  )}
                </div>
              </article>
            )
          })}
        </div>
        <p className={styles.disclaimer}>External research is linked to its original publisher. Summaries are for orientation; consult the source for full methods, assumptions and findings.</p>
      </section>
      <section className={`${styles.readingGuide} page-width`}>
        <div className={styles.guideIntro}>
          <span className="eyebrow">Read with a little care</span>
          <h2 className="section-heading">A useful source is only the beginning.</h2>
          <p className="section-copy">A few quick checks can help turn a headline into a decision you can trust.</p>
          <Link className="arrow-link" to="/impact">See our approach to impact <ArrowUpRight size={16} /></Link>
        </div>
        <div className={styles.guideSteps}>
          <article><span>01</span><div><h3>Check the date</h3><p>Energy policy, costs and forecasts change. Make sure a source is current enough for the decision in front of you.</p></div></article>
          <article><span>02</span><div><h3>Follow the method</h3><p>Look for the boundary, assumptions and whether a number describes measured results or a future projection.</p></div></article>
          <article><span>03</span><div><h3>Compare like with like</h3><p>Region, technology, time period and units all matter. Keep the context with the figure when you share it.</p></div></article>
        </div>
      </section>
    </>
  )
}
