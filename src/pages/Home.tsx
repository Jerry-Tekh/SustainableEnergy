import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { ArrowRight, BatteryCharging, Building2, House, Leaf, Sprout, Sun, Wind } from 'lucide-react'
import { Link } from 'react-router-dom'
import RevealSection from '../components/RevealSection'
import wheat from '../../leave1-jukebox-bg-removed.png'
import tomatoes from '../../fruit1-jukebox-bg-removed.png'
import seedling from '../../plantgrow-jukebox-bg-removed.png'
import styles from './Home.module.css'

const reveal: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

const pathways = [
  { icon: Sun, title: 'Make power on site', text: 'Explore solar and other renewables that fit your roof, land and local conditions.' },
  { icon: BatteryCharging, title: 'Use power wisely', text: 'Pair generation with storage, efficiency and smarter timing to make each unit go further.' },
  { icon: Wind, title: 'Build for the long run', text: 'Plan for reliable operations, maintenance and the energy needs ahead.' },
]

const settings = [
  { icon: House, title: 'Homes and buildings', text: 'Lower everyday energy use, plan for efficient heating and cooling, and explore on site generation.' },
  { icon: Sprout, title: 'Farms and food', text: 'Bring power into the picture alongside irrigation, storage, processing and the seasons.' },
  { icon: Building2, title: 'Workplaces and communities', text: 'Understand the energy behind shared spaces, essential services and local business.' },
]

export default function Home() {
  return (
    <>
      <RevealSection className={`${styles.hero} page-width`}>
        <div className={styles.heroCopy}>
          <span className="eyebrow">A brighter kind of energy</span>
          <h1>Sustainable energy<br /><span>never out of sight.</span></h1>
          <p>Know where your energy comes from, what it powers, and where a cleaner choice can start.</p>
          <div className={styles.heroActions}>
            <Link className="button" to="/solutions">Explore solutions <ArrowRight size={16} /></Link>
            <Link className="arrow-link" to="/about">Get to know us <ArrowRight size={16} /></Link>
          </div>
          <div className={styles.heroNote}>
            <span className={styles.noteIcon}><Leaf size={16} /></span>
            <span><strong>Rooted in real life</strong><small>Practical plans. Measurable progress.</small></span>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <img className={styles.heroWheat} src={wheat} alt="Golden wheat stalks" />
        </div>
      </RevealSection>

      <RevealSection className={styles.proofStrip}>
        <div className={`${styles.proofInner} page-width`}>
          <div className={styles.proofStatement}>
            <span className="eyebrow">The energy record</span>
            <strong>One clear picture.<br />Every source in context.</strong>
          </div>
          <div className={styles.proofMetrics}>
            <div><strong>06</strong><span>energy options</span></div>
            <div><strong>03</strong><span>planning steps</span></div>
            <div><strong>05</strong><span>field notes</span></div>
          </div>
        </div>
      </RevealSection>

      <RevealSection className={`${styles.intro} page-width`}>
        <motion.div className={styles.introCopy} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={reveal}>
          <span className="eyebrow">A system that works together</span>
          <h2 className="section-heading">A lighter footprint.<br />A stronger foundation.</h2>
          <p className="section-copy">No two places use energy in quite the same way. Bring renewable generation, efficiency and storage into one practical picture, shaped around the people and place it serves.</p>
          <Link className="arrow-link" to="/solutions">See how it comes together <ArrowRight size={16} /></Link>
        </motion.div>
        <div className={styles.seedlingPanel}>
          <div className={styles.seedlingText}><span>Start with what’s already there</span><strong>Good decisions<br />take root.</strong><Link to="/solutions">Find your starting point <ArrowRight size={15} /></Link></div>
          <img src={seedling} alt="A new green seedling growing from soil" loading="lazy" />
        </div>
      </RevealSection>

      <RevealSection className={`${styles.energyRecord} page-width`}>
        <div className={styles.recordImage}>
          <img src={tomatoes} alt="Tomatoes growing on the vine" loading="lazy" />
        </div>
        <div className={styles.recordCopy}>
          <span className="eyebrow">Every record begins with its source</span>
          <h2 className="section-heading">Know where energy comes from, and where it goes.</h2>
          <p className="section-copy">A useful energy picture connects generation, storage and everyday use. That makes it easier to see the choices available and the decisions that matter.</p>
          <div className={styles.recordFlow}>
            <span><strong>01</strong> Generate</span>
            <span><strong>02</strong> Store</span>
            <span><strong>03</strong> Use</span>
          </div>
          <Link className="arrow-link" to="/impact">See how to measure progress <ArrowRight size={16} /></Link>
        </div>
      </RevealSection>

      <RevealSection className={`${styles.settings} page-width`}>
        <div className={styles.settingsHeading}>
          <span className="eyebrow">Energy meets real life</span>
          <h2 className="section-heading">Different places.<br />Different first moves.</h2>
          <p className="section-copy">A good plan starts with the work energy needs to do, then looks at the options that suit that place.</p>
        </div>
        <div className={styles.settingsList}>
          {settings.map(({ icon: Icon, title, text }, index) => (
            <article key={title}>
              <span className={styles.settingNumber}>0{index + 1}</span>
              <span className={styles.settingIcon}><Icon size={24} strokeWidth={1.5} /></span>
              <div><h3>{title}</h3><p>{text}</p></div>
              <Link to="/solutions" aria-label={`Explore energy solutions for ${title}`}><ArrowRight size={19} /></Link>
            </article>
          ))}
        </div>
      </RevealSection>

      <RevealSection className={styles.pathways}>
        <div className={`${styles.pathwaysInner} page-width`}>
          <div className={styles.pathwaysHeading}>
            <div><span className="eyebrow">The building blocks</span><h2 className="section-heading">A good plan has<br />more than one source.</h2></div>
            <Link className="arrow-link" to="/solutions">Explore all solutions <ArrowRight size={16} /></Link>
          </div>
          <div className={styles.pathwayGrid}>
            {pathways.map(({ icon: Icon, title, text }, index) => (
              <motion.article key={title} className={styles.pathwayCard} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal} transition={{ delay: index * 0.08 }}>
                <span className={styles.pathwayIcon}><Icon size={20} strokeWidth={1.7} /></span>
                <span className={styles.cardIndex}>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
                <Link to="/solutions" aria-label={`Learn about ${title}`}><ArrowRight size={17} /></Link>
              </motion.article>
            ))}
          </div>
        </div>
      </RevealSection>

      <RevealSection className={`${styles.fieldNote} page-width`}>
        <div className={styles.fieldNoteImage}><img src={wheat} alt="" loading="lazy" /></div>
        <div className={styles.fieldNoteCopy}>
          <span className="eyebrow">The bigger picture</span>
          <h2>Stay curious.<br />Follow the change.</h2>
          <p>Renewable energy is moving fast. Our field notes bring together useful explainers, trusted research and the questions worth asking next.</p>
          <Link className="button button--lime" to="/resources">Read the field notes <ArrowRight size={15} /></Link>
        </div>
        <span className={styles.fieldNoteTag}><Leaf size={14} /> GROWING WITH PURPOSE</span>
      </RevealSection>
    </>
  )
}
