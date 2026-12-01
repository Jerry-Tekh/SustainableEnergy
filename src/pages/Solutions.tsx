import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, BatteryCharging, CircleHelp, Leaf, Sun, Waves, Wind, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import corn from '../../corn-jukebox-bg-removed.png'
import styles from './Solutions.module.css'

const options = [
  { icon: Sun, title: 'Solar power', label: 'Make your own electricity', text: 'Rooftop, carport and ground-mounted solar can turn available sunlight into local power. The right fit depends on your site, load profile, roof or land, and local rules.' },
  { icon: Wind, title: 'Wind energy', label: 'Use the wind where it works', text: 'Small or utility-scale wind can contribute where the resource, space, permitting and community conditions line up. A resource assessment is an important first step.' },
  { icon: BatteryCharging, title: 'Storage & flexibility', label: 'Keep useful power on hand', text: 'Batteries can shift electricity across hours, support backup strategies and help coordinate variable generation. They work best as part of a plan, not on their own.' },
  { icon: Zap, title: 'Efficiency & electrification', label: 'Need less. Get more from every unit.', text: 'Efficient equipment, better controls and electrified heating or transport can reduce fossil-fuel use while making clean electricity work harder.' },
  { icon: Waves, title: 'Biogas & local resources', label: 'Make use of what’s nearby', text: 'Where sustainable feedstocks and careful safeguards exist, biogas and other renewable fuels can serve specific heat, power or transport needs.' },
  { icon: Leaf, title: 'Microgrids & community power', label: 'Design for local resilience', text: 'A microgrid combines local generation, controls and often storage so a site or community can manage energy as a coordinated system.' },
]

const steps = [
  ['01', 'Understand the place', 'Start with energy bills, usage patterns, site conditions and the people who depend on the system.'],
  ['02', 'Compare the options', 'Assess technologies, costs, reliability, permitting and environmental considerations side by side.'],
  ['03', 'Plan for delivery', 'Build a phased roadmap with ownership, financing, operations and measurement in view.'],
]

export default function Solutions() {
  return (
    <>
      <section className={`${styles.hero} page-width`}>
        <div className={styles.heroCopy}>
          <span className="eyebrow">Solutions, made practical</span>
          <h1>Many sources.<br /><span>One thoughtful plan.</span></h1>
          <p>Every place has a different energy story. Explore the tools, then put the right mix together for yours.</p>
          <a className="button" href="#energy-options">Explore energy options <ArrowDown size={15} /></a>
        </div>
        <div className={styles.heroArt}>
          <div className={styles.artPanel} />
          <img src={corn} alt="Golden corn and green leaves" />
          <span className={styles.artLabel}><span /> CLEAN ENERGY, GROUNDED IN PLACE</span>
        </div>
      </section>

      <section id="energy-options" className={`${styles.options} page-width`}>
        <div className={styles.sectionIntro}>
          <span className="eyebrow">A useful energy toolkit</span>
          <h2 className="section-heading">Start with the need.<br />Choose the right tool.</h2>
          <p className="section-copy">Renewable generation is one part of a resilient energy system. Efficiency, storage, electrification and local conditions matter too.</p>
        </div>
        <div className={styles.optionGrid}>
          {options.map(({ icon: Icon, title, label, text }, index) => (
            <motion.article
              className={styles.optionCard}
              key={title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: (index % 3) * 0.07 }}
            >
              <span className={styles.optionIcon}><Icon size={20} strokeWidth={1.7} /></span>
              <span className={styles.optionLabel}>{label}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className={styles.process}>
        <div className={`${styles.processInner} page-width`}>
          <div className={styles.processHeading}>
            <span className="eyebrow">From question to next step</span>
            <h2 className="section-heading">Make the complex<br />feel manageable.</h2>
            <p className="section-copy">A good transition is a series of informed decisions—not a technology shopping list.</p>
            <Link className="arrow-link" to="/contact">Talk through your project <ArrowRight size={16} /></Link>
          </div>
          <div className={styles.steps}>
            {steps.map(([number, title, text]) => (
              <article className={styles.step} key={number}>
                <span>{number}</span>
                <div><h3>{title}</h3><p>{text}</p></div>
                <ArrowRight size={17} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.faq} page-width`}>
        <div>
          <span className="eyebrow">A few good questions</span>
          <h2 className="section-heading">Before you get started.</h2>
          <p className="section-copy">The details depend on your project and location. These are useful questions to bring into an early conversation.</p>
        </div>
        <div className={styles.faqList}>
          <details>
            <summary><span>Where should I begin?</span><CircleHelp size={17} /></summary>
            <p>Gather recent utility bills, note when and how energy is used, and list the outcomes that matter most—cost stability, emissions, resilience or a mix. Then evaluate efficiency before sizing generation.</p>
          </details>
          <details>
            <summary><span>Is renewable energy a fit for every site?</span><CircleHelp size={17} /></summary>
            <p>No single technology fits everywhere. Resource quality, available space, grid access, permitting, financing and local priorities all shape what is feasible. A site-specific assessment is essential.</p>
          </details>
          <details>
            <summary><span>How can I compare project impact?</span><CircleHelp size={17} /></summary>
            <p>Set a baseline and boundary, track actual energy use and generation over time, and state the emissions factors and assumptions used. See our <Link to="/impact">impact approach</Link> for more.</p>
          </details>
        </div>
      </section>
    </>
  )
}
