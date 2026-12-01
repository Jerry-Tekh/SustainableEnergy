import { motion } from 'framer-motion'
import { ArrowRight, Compass, HeartHandshake, Leaf, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import RevealSection from '../components/RevealSection'
import tomatoes from '../../fruit1-jukebox-bg-removed.png'
import styles from './About.module.css'

const values = [
  { icon: Compass, title: 'Start with the place', text: 'Every landscape, community and energy need is different. Good work begins by listening.' },
  { icon: Sparkles, title: 'Make it understandable', text: 'Clear options and honest trade offs help people make decisions they can stand behind.' },
  { icon: HeartHandshake, title: 'Share the progress', text: 'The transition is a team effort. We value useful partnerships and learning in the open.' },
]

const offerings = [
  { number: '01', title: 'Learn the landscape', text: 'Understand the technologies, the terminology and the choices that shape an energy plan.' },
  { number: '02', title: 'Compare what fits', text: 'Look at local conditions, energy use and trade offs before settling on a direction.' },
  { number: '03', title: 'Keep a clear record', text: 'Make room for baselines, real results and the assumptions behind the numbers.' },
]

export default function About() {
  return (
    <>
      <RevealSection className={`${styles.hero} page-width`}>
        <div className={styles.heroCopy}>
          <span className="eyebrow">A little about us</span>
          <h1>Rooted in place.<br /><span>Ready for change.</span></h1>
          <p>Root & Current is an energy guide focused on sustainability, clear choices and a connection to the places people call home.</p>
          <Link className="button" to="/contact">Come say hello <ArrowRight size={15} /></Link>
        </div>
        <div className={styles.heroArt}>
          <img src={tomatoes} alt="Green and ripe tomatoes on a vine" />
        </div>
      </RevealSection>

      <RevealSection className={`${styles.offerings} page-width`}>
        <div className={styles.offeringsIntro}>
          <span className="eyebrow">A field guide for the energy journey</span>
          <h2 className="section-heading">Useful from first question to first result.</h2>
        </div>
        <div className={styles.offeringsList}>
          {offerings.map(({ number, title, text }) => (
            <article key={number}>
              <span>{number}</span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </article>
          ))}
        </div>
      </RevealSection>

      <RevealSection className={styles.story}>
        <div className={`${styles.storyInner} page-width`}>
          <div className={styles.storyLabel}><span className="eyebrow">Our point of view</span><span>01 / The story</span></div>
          <div className={styles.storyCopy}>
            <h2>Energy is part of every story we tell about the future.</h2>
            <p>It powers homes, farms, workshops and the systems that connect us. Moving to cleaner energy is a big and sometimes complicated change. It works best when people can see how the pieces fit together.</p>
            <p>We created Root & Current to make those pieces easier to explore. We bring a practical lens to renewable power, efficiency and the decisions that turn good ideas into durable progress.</p>
            <Link className="arrow-link" to="/solutions">See what we believe in <ArrowRight size={15} /></Link>
          </div>
        </div>
      </RevealSection>

      <RevealSection className={`${styles.values} page-width`}>
        <div className={styles.valuesIntro}><span className="eyebrow">What guides us</span><h2 className="section-heading">Grounded in good<br />work and good intent.</h2></div>
        <div className={styles.valueGrid}>
          {values.map(({ icon: Icon, title, text }, index) => (
            <motion.article
              className={styles.valueCard}
              key={title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <span><Icon size={19} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </motion.article>
          ))}
        </div>
      </RevealSection>

      <RevealSection className={`${styles.closing} page-width`}>
        <div className={styles.closingIcon}><Leaf size={20} /></div>
        <div><span>ROOTED IN THE PRESENT, GROWING INTO WHAT’S NEXT</span><h2>There’s room for everyone in a better energy future.</h2></div>
        <Link className="button button--lime" to="/contact">Let’s make a start <ArrowRight size={15} /></Link>
      </RevealSection>
    </>
  )
}
