import { motion } from 'framer-motion'
import { ArrowRight, BarChart3, CircleCheck, Leaf, Scale, Sprout } from 'lucide-react'
import { Link } from 'react-router-dom'
import leaves from '../../leave1-jukebox-bg-removed.png'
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
      <section className={`${styles.hero} page-width`}>
        <div className={styles.heroCopy}>
          <span className="eyebrow">Our impact, in the open</span>
          <h1>Progress you can<br /><span>see and understand.</span></h1>
          <p>Good intentions deserve good measurement. We believe the path to cleaner energy should be clear about what changed—and what still needs work.</p>
          <Link className="button" to="/contact">Talk about your goals <ArrowRight size={15} /></Link>
        </div>
        <div className={styles.heroArt}>
          <div className={styles.impactCycle}><span>Measure</span><span>Learn</span><span>Improve</span></div>
          <img src={leaves} alt="Tomato vines with green and ripe tomatoes" />
          <span className={styles.artNote}>Better outcomes start with honest baselines.</span>
        </div>
      </section>

      <section className={styles.promise}>
        <div className={`${styles.promiseInner} page-width`}>
          <span className="eyebrow">A practical commitment</span>
          <p>We won’t put a glossy number ahead of a truthful one.</p>
          <span>Transparent assumptions. Useful context. Room to improve.</span>
        </div>
      </section>

      <section className={`${styles.measure} page-width`}>
        <div className={styles.measureIntro}>
          <span className="eyebrow">A useful way to measure</span>
          <h2 className="section-heading">Measure the work.<br />Not just the headline.</h2>
          <p className="section-copy">Impact is more than a single carbon number. A responsible view follows energy, emissions, resilience and local considerations—and makes the methods visible.</p>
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
      </section>

      <section className={`${styles.impactCard} page-width`}>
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
      </section>

      <section className={`${styles.nextStep} page-width`}>
        <Leaf size={19} />
        <h2>Make your next energy decision a better-informed one.</h2>
        <Link className="arrow-link" to="/contact">Let’s get started <ArrowRight size={16} /></Link>
      </section>
    </>
  )
}
