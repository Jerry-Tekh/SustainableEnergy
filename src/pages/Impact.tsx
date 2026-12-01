import { motion } from 'framer-motion'
import { ArrowRight, BarChart3, CircleCheck, Leaf, Scale, Sprout } from 'lucide-react'
import { Link } from 'react-router-dom'
import RevealSection from '../components/RevealSection'
import leaves from '../../brabuary-jukebox-bg-removed.png'
import wheat from '../../riceleaf-jukebox-bg-removed.png'
import styles from './Impact.module.css'

const principles = [
  { icon: Scale, title: 'Set a clear boundary', text: 'Define which site, activities and time period are included. Keep the scope consistent when comparing results.' },
  { icon: BarChart3, title: 'Start with a baseline', text: 'Record energy use before a project begins, then compare actual performance against that documented starting point.' },
  { icon: CircleCheck, title: 'Show the working', text: 'Explain data sources, grid emissions factors, assumptions and any estimation methods alongside reported results.' },
  { icon: Sprout, title: 'Count what is additional', text: 'Distinguish new renewable generation from certificates or avoided emissions, and avoid counting the same benefit twice.' },
]

export default function Impact() {
  return (
    <>
      <RevealSection className={`${styles.hero} page-width`}>
        <div className={styles.heroCopy}>
          <span className="eyebrow">Our impact, in the open</span>
          <h1>Show the change.<br /><span>Keep the proof.</span></h1>
          <p>A cleaner energy story is stronger when people can see what changed, how it was measured, and what still needs work.</p>
          <Link className="button" to="/contact">Talk about your goals <ArrowRight size={15} /></Link>
        </div>
        <div className={styles.heroArt}>
          <img src={leaves} alt="Tomato vines with green and ripe tomatoes" />
        </div>
      </RevealSection>

      <RevealSection className={styles.promise}>
        <div className={`${styles.promiseInner} page-width`}>
          <span className="eyebrow">A practical commitment</span>
          <p>We won’t put a glossy number ahead of a truthful one.</p>
          <span>Transparent assumptions. Useful context. Room to improve.</span>
        </div>
      </RevealSection>

      <RevealSection className={`${styles.measure} page-width`}>
        <div className={styles.measureIntro}>
          <span className="eyebrow">A useful way to measure</span>
          <h2 className="section-heading">Measure the work.<br />Not just the headline.</h2>
          <p className="section-copy">Impact is more than a single carbon number. Follow energy, emissions, reliability and local considerations, and make the method visible.</p>
          <Link className="arrow-link" to="/resources">Explore trusted research <ArrowRight size={15} /></Link>
        </div>
        <div className={styles.principleGrid}>
          {principles.map(({ icon: Icon, title, text }, index) => (
            <motion.article
              className={styles.principle}
              key={title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
            >
              <span className={styles.principleIcon}><Icon size={18} /></span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </motion.article>
          ))}
        </div>
      </RevealSection>

      <RevealSection className={`${styles.indicators} page-width`}>
        <div className={styles.indicatorIntro}>
          <span className="eyebrow">Look beyond one number</span>
          <h2 className="section-heading">A useful record has more than one measure.</h2>
        </div>
        <div className={styles.indicatorList}>
          <article><span>01</span><div><h3>Energy</h3><p>How much power is generated and used, and when does it happen?</p></div><span className={styles.indicatorTag}>kWh / MWh</span></article>
          <article><span>02</span><div><h3>Emissions</h3><p>Which boundary and emissions factors were used to calculate the result?</p></div><span className={styles.indicatorTag}>Method shown</span></article>
          <article><span>03</span><div><h3>Reliability</h3><p>How does the system perform when demand or weather changes?</p></div><span className={styles.indicatorTag}>Over time</span></article>
          <article><span>04</span><div><h3>Local outcomes</h3><p>What changed for the people and place around the project?</p></div><span className={styles.indicatorTag}>In context</span></article>
        </div>
      </RevealSection>

      <RevealSection className={`${styles.impactCard} page-width`}>
        <div className={styles.impactVisual}>
          <img src={wheat} alt="Golden wheat and grains" loading="lazy" />
          <span>GROWTH, WITH GOOD ROOTS</span>
        </div>
        <div className={styles.impactCopy}>
          <span className="eyebrow">A living scorecard</span>
          <h2>One record for<br />the whole journey.</h2>
          <p>For each project, keep the baseline, generation, energy use, operating assumptions and progress in one place. A record is only useful when people can understand where it came from.</p>
          <ul>
            <li><CircleCheck size={16} /> Energy generated and consumed</li>
            <li><CircleCheck size={16} /> Emissions factors and calculation notes</li>
            <li><CircleCheck size={16} /> Operational and community considerations</li>
          </ul>
          <Link className="button button--lime" to="/solutions">Explore the building blocks <ArrowRight size={15} /></Link>
        </div>
      </RevealSection>

      <RevealSection className={`${styles.nextStep} page-width`}>
        <Leaf size={19} />
        <h2>Make your next energy decision with better information.</h2>
        <Link className="arrow-link" to="/contact">Let’s get started <ArrowRight size={16} /></Link>
      </RevealSection>
    </>
  )
}
