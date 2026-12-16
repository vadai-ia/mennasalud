import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { trackEvent, events } from '../lib/analytics'
import { BOOKING_URL, SHOP_URL, WHATSAPP_URL, withSource } from './config'
import logoGreen from '../assets/logos/logo-green.svg'
import logoWhite from '../assets/logos/logo-white.svg'

const links = [
  { label: 'Síntomas', href: '/#sintomas' },
  { label: 'Cómo funciona', href: '/#como-funciona' },
  { label: 'Especialistas', href: '/#especialistas' },
  { label: 'Nuestra historia', href: '/#nuestra-historia' },
  { label: 'Preguntas', href: '/#faq' },
]

const OTHER_PAGES = ['/terminos-y-condiciones', '/privacidad', '/credenciales', '/version-anterior']

// En la home los anclajes son "#x"; desde otras páginas, "/#x".
function useAnchor() {
  const { pathname } = useLocation()
  const onHome = !OTHER_PAGES.includes(pathname)
  return (href) => (onHome ? href.replace(/^\//, '') : href)
}

export function HealthNav() {
  const anchor = useAnchor()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`mh-nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="mh-nav__bar">
        <a href={anchor('/#')} className="mh-nav__logo" aria-label="MENNA Health, inicio">
          <img src={logoGreen} alt="MENNA" />
          <span>Health</span>
        </a>
        <nav className="mh-nav__links" aria-label="Navegación principal">
          {links.map((l) => (
            <a key={l.href} href={anchor(l.href)}>{l.label}</a>
          ))}
          <a href={withSource(SHOP_URL, 'nav')} className="mh-nav__shop" onClick={() => trackEvent('shop_cta_clicked', { source: 'nav' })}>
            Tienda <span aria-hidden="true">↗</span>
          </a>
        </nav>
        <a
          href={withSource(BOOKING_URL, 'nav')}
          className="mh-btn mh-btn--solid mh-btn--sm mh-nav__cta"
          onClick={() => trackEvent('booking_cta_clicked', { source: 'nav' })}
        >
          <span>Agendar consulta</span>
        </a>
        <button
          type="button"
          className="mh-nav__burger"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span /><span />
        </button>
      </div>
      {open && (
        <nav className="mh-nav__mobile" aria-label="Menú">
          {links.map((l) => (
            <a key={l.href} href={anchor(l.href)} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a href={withSource(SHOP_URL, 'menu')}>Tienda ↗</a>
          <a href={withSource(BOOKING_URL, 'menu')} className="mh-btn mh-btn--solid">
            <span>Agenda tu consulta</span>
          </a>
        </nav>
      )}
    </header>
  )
}

export function HealthFooter() {
  const anchor = useAnchor()
  return (
    <footer className="mh-footer">
      <div className="mh-container">
        <div className="mh-footer__top">
          <div className="mh-footer__brand">
            <div className="mh-nav__logo mh-nav__logo--light">
              <img src={logoWhite} alt="MENNA" />
              <span>Health</span>
            </div>
            <p>Salud hormonal femenina, con especialistas que sí te escuchan.</p>
          </div>
          <div className="mh-footer__cols">
            <div>
              <h4>Consulta</h4>
              <a href={withSource(BOOKING_URL, 'footer')}>Agendar consulta</a>
              <a href={anchor('/#como-funciona')}>Cómo funciona</a>
              <a href={anchor('/#especialistas')}>Especialistas</a>
              <Link to="/credenciales">Credenciales médicas</Link>
            </div>
            <div>
              <h4>Tienda</h4>
              <a href={withSource(SHOP_URL, 'footer')}>Suplementos</a>
              <a href={withSource(SHOP_URL, 'footer-ebooks')}>Ebooks</a>
            </div>
            <div>
              <h4>Contacto</h4>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={events.whatsappCta}>WhatsApp</a>
              <a href="https://www.instagram.com/adrianamont.menopausia" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href="https://www.tiktok.com/@adrianamontmenopausia" target="_blank" rel="noopener noreferrer">TikTok</a>
              <a href="https://youtube.com/@adrianamontmenopausia" target="_blank" rel="noopener noreferrer">YouTube</a>
            </div>
          </div>
        </div>
        <p className="mh-footer__giant" aria-hidden="true">menna health</p>
        <div className="mh-footer__bottom">
          <span>© 2026 MENNA Health. Todos los derechos reservados.</span>
          <span>
            <Link to="/terminos-y-condiciones">Términos</Link> · <Link to="/privacidad">Privacidad</Link>
          </span>
        </div>
      </div>
    </footer>
  )
}
