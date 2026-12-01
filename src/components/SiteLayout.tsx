import { ArrowDownRight, ArrowRight, Leaf, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import styles from './SiteLayout.module.css'

const navigation = [
  { label: 'Solutions', to: '/solutions' },
  { label: 'Our impact', to: '/impact' },
  { label: 'Field notes', to: '/resources' },
  { label: 'Our story', to: '/about' },
]

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [homeHeaderScrolled, setHomeHeaderScrolled] = useState(false)
  const isHome = useLocation().pathname === '/'

  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    if (!isHome) return

    const updateHeader = () => setHomeHeaderScrolled(window.scrollY > 60)
    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })

    return () => window.removeEventListener('scroll', updateHeader)
  }, [isHome])

  return (
    <>
      <div className={`${styles.announcement} ${isHome ? styles.announcementHome : ''}`}>
        <span>Good energy, growing everywhere.</span>
        <Link to="/resources">
          The latest from the field <ArrowDownRight size={13} />
        </Link>
      </div>
      <header className={`${styles.header} ${isHome ? styles.headerHome : ''} ${isHome && homeHeaderScrolled ? styles.headerHomeScrolled : ''}`}>
        <div className={`${styles.navbar} page-width`}>
          <Link className={styles.brand} to="/" onClick={closeMenu} aria-label="Root and Current home">
            <span className={styles.brandMark}><Leaf size={17} strokeWidth={2.2} /></span>
            <span>root<span className={styles.brandAmpersand}> & </span>current</span>
          </Link>
          <button
            type="button"
            className={styles.menuToggle}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`} aria-label="Main navigation">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={closeMenu}
                className={({ isActive }) => isActive ? styles.activeLink : undefined}
              >
                {item.label}
              </NavLink>
            ))}
            <Link className={`${styles.contactButton} button`} to="/contact" onClick={closeMenu}>
              Let’s talk <ArrowRight size={15} />
            </Link>
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <footer className={styles.footer}>
        <div className={`${styles.footerTop} page-width`}>
          <div className={styles.footerBrand}>
            <Link className={styles.brand} to="/">
              <span className={styles.brandMark}><Leaf size={17} strokeWidth={2.2} /></span>
              <span>root<span className={styles.brandAmpersand}> & </span>current</span>
            </Link>
            <p>Good energy for a living planet.</p>
          </div>
          <div className={styles.footerLinks}>
            <div>
              <span className={styles.footerLabel}>Explore</span>
              <Link to="/solutions">Solutions</Link>
              <Link to="/impact">Our impact</Link>
              <Link to="/resources">Field notes</Link>
            </div>
            <div>
              <span className={styles.footerLabel}>Company</span>
              <Link to="/about">Our story</Link>
              <Link to="/contact">Contact</Link>
            </div>
          </div>
          <Link className={styles.footerCta} to="/contact">
            Start with a conversation <ArrowRight size={16} />
          </Link>
        </div>
        <div className={`${styles.footerBottom} page-width`}>
          <span>© {new Date().getFullYear()} Root & Current</span>
          <span>Thoughtful energy. Grounded in real life.</span>
        </div>
      </footer>
    </>
  )
}
