import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, BatteryCharging, CircleHelp, Leaf, Sun, Waves, Wind, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import RevealSection from '../components/RevealSection'
import corn from '../../corn-jukebox-bg-removed.png'
import styles from './Solutions.module.css'

const options = [
  { icon: Sun, title: 'Solar power', label: 'Make your own electricity', text: 'Rooftop, carport and ground mounted solar can turn available sunlight into local power. The right fit depends on your site, load profile, roof or land, and local rules.' },
  { icon: Wind, title: 'Wind energy', label: 'Use the wind where it works', text: 'Small and large wind projects can contribute where the resource, space, permitting and community conditions line up. A resource assessment is an important first step.' },
  { icon: BatteryCharging, title: 'Storage & flexibility', label: 'Keep useful power on hand', text: 'Batteries can shift electricity across hours, support backup strategies and help coordinate variable generation. They work best as part of a plan, not on their own.' },
  { icon: Zap, title: 'Efficiency & electrification', label: 'Need less. Get more from every unit.', text: 'Efficient equipment, better controls and electrified heating or transport can reduce fossil fuel use while making clean electricity work harder.' },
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
      <RevealSection className={`${styles.hero} page-width`}>
        <div className={styles.heroCopy}>
          <span className="eyebrow">Solutions, made practical</span>
          <h1>Make energy fit.<br /><span>Start with place.</span></h1>
          <p>Every place has a different energy story. Look at what the site needs, then find the right mix of power, efficiency and storage.</p>
          <a className="button" href="#energy-options">Explore energy options <ArrowDown size={15} /></a>
        </div>
        <div className={styles.heroArt}>
          <img src={corn} alt="Golden corn and green leaves" />
        </div>
      </RevealSection>

      <RevealSection id="energy-options" className={`${styles.options} page-width`}>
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
      </RevealSection>

      <RevealSection className={`${styles.checklist} page-width`}>
        <div className={styles.checklistIntro}>
          <span className="eyebrow">Before you size a system</span>
          <h2 className="section-heading">Read the place<br />before the plans.</h2>
          <p className="section-copy">A few grounded questions can prevent a promising idea from becoming the wrong project.</p>
        </div>
        <div className={styles.checklistItems}>
          <article><span>01</span><div><h3>When is energy needed?</h3><p>Look at a full year of use, not just a monthly total. Daily peaks and seasonal changes shape the solution.</p></div></article>
          <article><span>02</span><div><h3>What can the site support?</h3><p>Check roof condition, land, sunlight, wind, access and nearby neighbours before choosing equipment.</p></div></article>
          <article><span>03</span><div><h3>How will it connect?</h3><p>Grid capacity, local rules, permits and service arrangements all belong in the plan.</p></div></article>
          <article><span>04</span><div><h3>Who will look after it?</h3><p>Include monitoring, maintenance, replacements and end of life responsibilities from the start.</p></div></article>
        </div>
      </RevealSection>

      <RevealSection className={styles.process}>
        <div className={`${styles.processInner} page-width`}>
          <div className={styles.processHeading}>
            <span className="eyebrow">From question to next step</span>
            <h2 className="section-heading">Make the complex<br />feel manageable.</h2>
            <p className="section-copy">A good transition is a series of informed decisions, made in the right order.</p>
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
      </RevealSection>

      <RevealSection className={`${styles.faq} page-width`}>
        <div>
          <span className="eyebrow">A few good questions</span>
          <h2 className="section-heading">Before you get started.</h2>
          <p className="section-copy">The details depend on your project and location. These are useful questions to bring into an early conversation.</p>
        </div>
        <div className={styles.faqList}>
          <details>
            <summary><span>Where should I begin?</span><CircleHelp size={17} /></summary>
            <p>Gather recent utility bills, note when and how energy is used, and list the outcomes that matter most, such as cost stability, emissions, resilience or a mix. Then evaluate efficiency before sizing generation.</p>
          </details>
          <details>
            <summary><span>Is renewable energy a fit for every site?</span><CircleHelp size={17} /></summary>
            <p>No single technology fits everywhere. Resource quality, available space, grid access, permitting, financing and local priorities all shape what is feasible. An assessment of the specific site is essential.</p>
          </details>
          <details>
            <summary><span>How can I compare project impact?</span><CircleHelp size={17} /></summary>
            <p>Set a baseline and boundary, track actual energy use and generation over time, and state the emissions factors and assumptions used. See our <Link to="/impact">impact approach</Link> for more.</p>
          </details>
        </div>
      </RevealSection>
    </>
  )
}
