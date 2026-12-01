import { useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowDownRight, ArrowRight, Check, Leaf, Mail, MessageCircle } from 'lucide-react'
import RevealSection from '../components/RevealSection'
import styles from './Contact.module.css'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <RevealSection className={`${styles.contact} page-width`}>
        <div className={styles.contactIntro}>
          <span className="eyebrow">Good things start with a conversation</span>
          <h1>Tell us what<br /><span>you’re growing.</span></h1>
          <p>Have an energy project in mind, or just starting to explore? Share a little about it and we’ll help you find a useful next step.</p>
          <div className={styles.contactNotes}>
            <div><span className={styles.noteIcon}><MessageCircle size={17} /></span><span><strong>Start where you are</strong><small>Questions welcome. Early ideas too.</small></span></div>
            <div><span className={styles.noteIcon}><Leaf size={17} /></span><span><strong>Thoughtful, not pushy</strong><small>We’ll help make the options clearer.</small></span></div>
          </div>
          <a className="arrow-link" href="#contact-form">Write us a note <ArrowDownRight size={16} /></a>
        </div>

        <div className={styles.formCard} id="contact-form">
          {submitted ? (
            <div className={styles.success} role="status">
              <span className={styles.successIcon}><Check size={23} /></span>
              <span className="eyebrow">Note prepared</span>
              <h2>Thanks for starting the conversation.</h2>
              <p>This demo form doesn’t send or store your details yet. Connect it to an inbox or form service to receive real enquiries.</p>
              <button type="button" className="button button--light" onClick={() => setSubmitted(false)}>Write another note <ArrowRight size={15} /></button>
            </div>
          ) : (
            <>
              <div className={styles.formHeading}><span>LET’S BEGIN</span><Mail size={18} /></div>
              <h2>A few details to get us started.</h2>
              <p>We’ll use this to understand what would be most helpful.</p>
              <form onSubmit={handleSubmit}>
                <label>
                  Your name
                  <input name="name" type="text" autoComplete="name" placeholder="How should we address you?" required />
                </label>
                <label>
                  Email address
                  <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
                </label>
                <label>
                  What are you exploring?
                  <select name="topic" defaultValue="" required>
                    <option value="" disabled>Choose a starting point</option>
                    <option value="renewables">Renewable energy options</option>
                    <option value="efficiency">Efficiency and electrification</option>
                    <option value="impact">Measuring impact</option>
                    <option value="learning">Learning more</option>
                    <option value="other">Something else</option>
                  </select>
                </label>
                <label>
                  A little about your project
                  <textarea name="message" rows={4} placeholder="What are you hoping to make possible?" required />
                </label>
                <button className="button" type="submit">Prepare my note <ArrowRight size={15} /></button>
                <span className={styles.formDisclaimer}>Your details stay in this browser demo; nothing is sent or saved.</span>
              </form>
            </>
          )}
        </div>
      </RevealSection>
      <RevealSection className={`${styles.nextSteps} page-width`}>
        <div className={styles.nextIntro}>
          <span className="eyebrow">A useful place to begin</span>
          <h2 className="section-heading">Make the next decision a little clearer.</h2>
        </div>
        <div className={styles.nextStepList}>
          <article><span>01</span><div><h3>Name what matters</h3><p>Cost, reliability, emissions or resilience: start with the outcomes you care about.</p></div></article>
          <article><span>02</span><div><h3>Understand your site</h3><p>Usage patterns, local resources and grid access all shape the options available.</p></div></article>
          <article><span>03</span><div><h3>Compare the trade-offs</h3><p>Look at operating needs and assumptions alongside the technology itself.</p></div></article>
        </div>
      </RevealSection>
    </>
  )
}
