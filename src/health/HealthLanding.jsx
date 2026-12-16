import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { events, trackEvent } from '../lib/analytics'
import { useScrollTracking } from '../lib/useScrollTracking'
import { BOOKING_URL, SHOP_URL, GREENE_URL, withSource } from './config'
import { symptoms, stages, specialists, testimonials, faqs } from './data'

import heroWomen from '../assets/Images/hero/hero-women.png'
import fundadora from '../assets/Images/originsection/fundadora.png'
import womenGroup from '../assets/Images/image-break-section/women-group.jpg'
import howWomen from '../assets/Images/how-it-works-section/how-it-works-women.png'
import ebookPeso from './assets/ebook-peso.jpg'
import ebookSexo from './assets/ebook-sexo.jpg'
import ebookEstoy from './assets/ebook-estoy.jpg'

import './health.css'

gsap.registerPlugin(ScrollTrigger)

/* ── Pequeños iconos ─────────────────────────────────────── */
const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)
const Star = () => (
  <svg width="13" height="13" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path d="M10 1l2.39 4.84 5.34.78-3.87 3.77.91 5.32L10 13.27l-4.77 2.51.91-5.32L2.27 6.62l5.34-.78L10 1z" />
  </svg>
)
const Check = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
)

function BookButton({ source, children = 'Agenda tu consulta', variant = 'solid', className = '' }) {
  return (
    <a
      href={withSource(BOOKING_URL, source)}
      className={`mh-btn mh-btn--${variant} ${className}`}
      onClick={() => trackEvent('booking_cta_clicked', { source })}
    >
      <span>{children}</span>
      <span className="mh-btn__icon"><Arrow /></span>
    </a>
  )
}

/* ── 1. Hero ─────────────────────────────────────────────── */
const ROTATING = ['dormir bien', 'tener energía', 'pensar claro', 'sentirte tú']

function Hero() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const id = setInterval(() => setI((n) => (n + 1) % ROTATING.length), 2400)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="mh-hero" aria-label="Inicio">
      <div className="mh-hero__glow" aria-hidden="true" />
      <div className="mh-container mh-hero__grid">
        <div className="mh-hero__copy">
          <p className="mh-eyebrow mh-anim-in">
            <span className="mh-dot" /> Especialistas en menopausia y perimenopausia
          </p>
          <h1 className="mh-hero__title mh-anim-in">
            Vuelve a
            <span className="mh-rotator" aria-live="polite">
              {ROTATING.map((w, idx) => (
                <em key={w} className={idx === i ? 'is-on' : ''} aria-hidden={idx !== i}>
                  {w}.
                </em>
              ))}
            </span>
          </h1>
          <p className="mh-hero__lead mh-anim-in">
            Doctoras especialistas en salud hormonal, 100% en línea. Atención médica
            personalizada y las prescripciones que realmente necesitas, desde donde estés.
          </p>
          <div className="mh-hero__actions mh-anim-in">
            <BookButton source="hero">Agenda tu primera consulta</BookButton>
            <a href="#sintomas" className="mh-link">
              ¿Será la menopausia? Descúbrelo <Arrow />
            </a>
          </div>
          <ul className="mh-hero__proof mh-anim-in" aria-label="Lo que incluye">
            <li><strong>6</strong> doctoras con cédula verificable</li>
            <li><strong>60 min</strong> de primera consulta</li>
            <li><strong>100%</strong> en línea, en español</li>
          </ul>
        </div>

        <div className="mh-hero__visual">
          <div className="mh-hero__arch">
            <img src={heroWomen} alt="Mujeres sonriendo y sintiéndose bien con su salud hormonal" />
          </div>
          <div className="mh-float mh-float--review" aria-hidden="true">
            <div className="mh-stars">{[0, 1, 2, 3, 4].map((n) => <Star key={n} />)}</div>
            <p>“Por fin alguien que entiende lo que vivo todos los días.”</p>
          </div>
          <div className="mh-float mh-float--chip" aria-hidden="true">
            <span className="mh-pulse" /> Consulta por videollamada
          </div>
          <svg className="mh-hero__ring" viewBox="0 0 200 200" aria-hidden="true">
            <defs>
              <path id="mh-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
            </defs>
            <text>
              <textPath href="#mh-circle">
                no es estrés · no es la edad · no te lo imaginas ·
              </textPath>
            </text>
          </svg>
        </div>
      </div>
    </section>
  )
}

/* ── 2. Cinta de síntomas ────────────────────────────────── */
function Ticker() {
  const words = ['Bochornos', 'Insomnio', 'Niebla mental', 'Ansiedad', 'Fatiga', 'Cambios de humor', 'Baja libido', 'Dolor articular', 'Palpitaciones']
  const row = [...words, ...words]
  return (
    <div className="mh-ticker" aria-hidden="true">
      <div className="mh-ticker__track">
        {row.map((w, k) => (
          <span key={k}>{w}<i>✺</i></span>
        ))}
      </div>
    </div>
  )
}

/* ── 3. Manifiesto (se ilumina palabra por palabra al hacer scroll) ── */
const MANIFESTO =
  'No es estrés. No es “cosa de la edad”. No te lo estás imaginando. Hay razones hormonales reales detrás de lo que sientes, y tienen tratamiento.'

function Manifesto() {
  return (
    <section className="mh-manifesto" aria-label="Lo que estás viviendo tiene una explicación">
      <div className="mh-container">
        <p className="mh-kicker">Lo que estás viviendo tiene una explicación</p>
        <p className="mh-manifesto__text">
          {MANIFESTO.split(' ').map((w, k) => (
            <span key={k} className="mh-word">{w} </span>
          ))}
        </p>
      </div>
    </section>
  )
}

/* ── 4. Autoevaluación de síntomas ───────────────────────── */
function SymptomCheck() {
  const [selected, setSelected] = useState(() => new Set())
  const n = selected.size
  const toggle = (label) =>
    setSelected((prev) => {
      const next = new Set(prev)
      next.has(label) ? next.delete(label) : next.add(label)
      return next
    })

  let title = 'Toca lo que estás sintiendo'
  let body = 'Elige todos los que apliquen. Nadie más ve tus respuestas.'
  if (n >= 1 && n <= 2) {
    title = n === 1 ? 'Ya diste el primer paso' : 'Dos señales que vale la pena escuchar'
    body = 'Muchas mujeres empiezan así. Una especialista puede ayudarte a entender si hay un cambio hormonal detrás.'
  } else if (n >= 3) {
    title = `${n} señales. No estás sola.`
    body = 'Varias de estas señales juntas suelen estar relacionadas con la perimenopausia o la menopausia. Hablarlo con una especialista es el siguiente paso.'
  }
  const pct = Math.min(100, Math.round((n / 6) * 100))

  return (
    <section className="mh-section mh-check" id="sintomas">
      <div className="mh-container">
        <header className="mh-head">
          <p className="mh-kicker">Autoevaluación · 30 segundos</p>
          <h2 className="mh-h2">
            Si algo de esto te está pasando, <em>no estás sola</em>
          </h2>
        </header>

        <div className="mh-check__grid">
          <div className="mh-chips" role="group" aria-label="Síntomas">
            {symptoms.map((s) => {
              const on = selected.has(s.label)
              return (
                <button
                  key={s.label}
                  type="button"
                  className={`mh-chip ${on ? 'is-on' : ''}`}
                  aria-pressed={on}
                  onClick={() => toggle(s.label)}
                >
                  <img src={s.icon} alt="" aria-hidden="true" />
                  <span>{s.label}</span>
                </button>
              )
            })}
          </div>

          <aside className={`mh-result ${n ? 'is-active' : ''}`} aria-live="polite">
            <div className="mh-result__meter" aria-hidden="true">
              <svg viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="52" className="mh-meter-bg" />
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  className="mh-meter-fg"
                  style={{ strokeDashoffset: 327 - (327 * pct) / 100 }}
                />
              </svg>
              <span className="mh-result__count">{n}</span>
            </div>
            <h3 className="mh-result__title">{title}</h3>
            <p className="mh-result__body">{body}</p>
            <BookButton source="sintomas" variant={n ? 'solid' : 'ghost'}>
              Quiero hablar con una especialista
            </BookButton>
            <a className="mh-result__alt" href={withSource(GREENE_URL, 'sintomas')}>
              O haz la escala de Greene completa <Arrow />
            </a>
            <p className="mh-fine">Esta herramienta no es un diagnóstico médico.</p>
          </aside>
        </div>
      </div>
    </section>
  )
}

/* ── 5. Etapas (acordeón horizontal) ─────────────────────── */
function Stages() {
  const [active, setActive] = useState(0)
  return (
    <section className="mh-section mh-stages" id="etapas">
      <div className="mh-container">
        <header className="mh-head mh-head--split">
          <h2 className="mh-h2">
            Cada etapa es distinta. <em>Tu tratamiento también.</em>
          </h2>
          <p className="mh-lead">
            Hay razones hormonales reales detrás de lo que sientes, y nuestras especialistas
            están aquí para identificarlas contigo.
          </p>
        </header>
        <div className="mh-stages__row">
          {stages.map((s, k) => (
            <button
              type="button"
              key={s.title}
              className={`mh-stage ${active === k ? 'is-open' : ''}`}
              onMouseEnter={() => setActive(k)}
              onFocus={() => setActive(k)}
              onClick={() => setActive(k)}
              aria-expanded={active === k}
            >
              <img src={s.image} alt="" loading="lazy" />
              <span className="mh-stage__shade" />
              <span className="mh-stage__num">0{k + 1}</span>
              <span className="mh-stage__body">
                <span className="mh-stage__kicker">{s.kicker}</span>
                <span className="mh-stage__title">{s.title}</span>
                <span className="mh-stage__desc">{s.description}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── 6. Cómo funciona + precio (bento) ───────────────────── */
function HowItWorks() {
  const steps = [
    ['Agenda en minutos', 'Elige día y hora desde tu celular. Pagas en línea de forma segura.'],
    ['Conecta con tu especialista', 'Una doctora experta en menopausia te atiende por videollamada.'],
    ['Recibe tu plan', 'Sales con un plan personalizado y las recetas que necesitas.'],
  ]
  return (
    <section className="mh-section mh-how" id="como-funciona">
      <div className="mh-container">
        <header className="mh-head">
          <p className="mh-kicker">Cómo funciona</p>
          <h2 className="mh-h2">
            Recibir ayuda es <em>más fácil de lo que crees</em>
          </h2>
        </header>

        <div className="mh-bento">
          <ol className="mh-bento__steps">
            {steps.map(([t, d], k) => (
              <li key={t} className="mh-step">
                <span className="mh-step__n">0{k + 1}</span>
                <div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mh-bento__photo">
            <img src={howWomen} alt="Médica especialista en consulta en línea" loading="lazy" />
            <span className="mh-tag">100% en línea</span>
          </div>

          <div className="mh-price mh-price--main">
            <p className="mh-price__label">Consulta de primera vez</p>
            <p className="mh-price__amount">$1,200 <small>MXN</small></p>
            <ul>
              <li><Check /> Evaluación médica completa</li>
              <li><Check /> Revisión detallada de síntomas</li>
              <li><Check /> Plan de tratamiento personalizado</li>
              <li><Check /> 1 hora, privada y en línea</li>
            </ul>
            <BookButton source="precio" variant="light">Agenda tu primera consulta</BookButton>
          </div>

          <div className="mh-price mh-price--follow">
            <p className="mh-price__label">Seguimiento</p>
            <p className="mh-price__amount">$1,000 <small>MXN</small></p>
            <p className="mh-price__note">
              40 min para evaluar tu progreso y ajustar tu tratamiento. Disponible después de tu
              primera consulta.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── 7. Especialistas ────────────────────────────────────── */
function Specialists() {
  const rail = useRef(null)
  const move = (dir) => {
    const el = rail.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
  }
  return (
    <section className="mh-section mh-docs" id="especialistas">
      <div className="mh-container">
        <header className="mh-head mh-head--split">
          <h2 className="mh-h2">
            Especialistas que <em>te acompañan</em> en cada etapa
          </h2>
          <div className="mh-docs__nav">
            <p className="mh-lead">
              Médicas especializadas en salud hormonal femenina, con años de experiencia y un
              enfoque humano.
            </p>
            <div className="mh-arrows">
              <button type="button" onClick={() => move(-1)} aria-label="Anterior"><span style={{ transform: 'scaleX(-1)', display: 'inline-flex' }}><Arrow /></span></button>
              <button type="button" onClick={() => move(1)} aria-label="Siguiente"><Arrow /></button>
            </div>
          </div>
        </header>
      </div>
      <div className="mh-docs__rail" ref={rail}>
        {specialists.map((d) => (
          <article key={d.name} className="mh-doc">
            <div className="mh-doc__img">
              <img src={d.photo} alt={d.name} loading="lazy" />
              <span className="mh-doc__badge"><Check /> {d.cedula}</span>
            </div>
            <h3>{d.name}</h3>
            <p className="mh-doc__spec">{d.specialty}</p>
            <p className="mh-doc__bio">{d.bio}</p>
          </article>
        ))}
      </div>
      <div className="mh-container">
        <p className="mh-fine mh-docs__cred">
          Consulta todas las cédulas en <Link to="/credenciales">Credenciales médicas</Link>. Las
          cédulas mexicanas se verifican en{' '}
          <a href="https://www.gob.mx/cedulaprofesional" target="_blank" rel="noopener noreferrer">
            gob.mx/cedulaprofesional
          </a>
          .
        </p>
      </div>
    </section>
  )
}

/* ── 8. Historia de la fundadora ─────────────────────────── */
function Origin() {
  return (
    <section className="mh-origin" id="nuestra-historia">
      <div className="mh-container mh-origin__grid">
        <div className="mh-origin__img">
          <img src={fundadora} alt="Adriana Mont, fundadora de MENNA" loading="lazy" />
        </div>
        <div className="mh-origin__copy">
          <p className="mh-kicker mh-kicker--light">Nuestra historia</p>
          <blockquote className="mh-origin__quote">
            “Viví cambios en mi cuerpo que no entendía… y para los que nadie tenía respuestas
            claras.”
          </blockquote>
          <p>
            <strong>Soy Adriana Mont.</strong> Me di cuenta de que no era la única. Había miles de
            mujeres pasando por lo mismo, sintiéndose confundidas, solas o no escuchadas.
          </p>
          <p className="mh-origin__punch">Por eso creé MENNA.</p>
          <p>
            Un espacio donde encuentras especialistas que realmente entienden esta etapa, y que te
            acompañan con claridad, empatía y conocimiento.
          </p>
          <BookButton source="historia" variant="light">Empieza tu proceso</BookButton>
        </div>
      </div>
    </section>
  )
}

/* ── 9. Tienda ───────────────────────────────────────────── */
function Shop() {
  const shop = (source) => withSource(SHOP_URL, source)
  const ebooks = [
    { title: '¿Estoy en la menopausia?', img: ebookEstoy },
    { title: 'El peso en la menopausia', img: ebookPeso },
    { title: 'Sexo, pareja y vida emocional', img: ebookSexo },
  ]
  return (
    <section className="mh-section mh-shop" id="tienda">
      <div className="mh-container">
        <header className="mh-head mh-head--split">
          <div>
            <p className="mh-kicker">MENNA Shop</p>
            <h2 className="mh-h2">
              Cuida esta etapa <em>también entre consultas</em>
            </h2>
          </div>
          <p className="mh-lead">
            ¿Aún no estás lista para agendar? Empieza por entender lo que pasa en tu cuerpo con
            nuestras guías, y conoce los suplementos MENNA.
          </p>
        </header>

        <div className="mh-shop__grid">
          <a className="mh-shop__feature" href={shop('suplementos')} onClick={() => trackEvent('shop_cta_clicked', { source: 'suplementos' })}>
            <span className="mh-badge">Próximamente · enero 2027</span>
            <span className="mh-shop__orb" aria-hidden="true" />
            <span className="mh-shop__feature-copy">
              <span className="mh-shop__title">Suplementos MENNA</span>
              <span className="mh-shop__desc">
                Formulados para acompañar la perimenopausia y la menopausia. Hechos en México.
              </span>
              <span className="mh-link mh-link--light">Conócelos en la tienda <Arrow /></span>
            </span>
          </a>

          {ebooks.map((e) => (
            <a
              key={e.title}
              className="mh-ebook"
              href={shop('ebook')}
              onClick={() => {
                events.ebooksCta()
                trackEvent('shop_cta_clicked', { source: 'ebook' })
              }}
            >
              <img src={e.img} alt={`Ebook: ${e.title}`} loading="lazy" />
              <span className="mh-ebook__label">Ebook</span>
            </a>
          ))}
        </div>
        <div className="mh-shop__cta">
          <a className="mh-btn mh-btn--outline" href={shop('tienda')} onClick={() => trackEvent('shop_cta_clicked', { source: 'tienda' })}>
            <span>Ir a la tienda</span>
            <span className="mh-btn__icon"><Arrow /></span>
          </a>
        </div>
      </div>
    </section>
  )
}

/* ── 10. Testimonios ─────────────────────────────────────── */
function Testimonials() {
  return (
    <section className="mh-section mh-voices" id="comunidad">
      <div className="mh-container">
        <header className="mh-head">
          <p className="mh-kicker">Comunidad</p>
          <h2 className="mh-h2">
            Mujeres que ya están <em>viviendo este proceso</em> con acompañamiento
          </h2>
        </header>
        <div className="mh-voices__grid">
          {testimonials.map((t, k) => (
            <figure key={t.name} className={`mh-voice mh-voice--${k}`}>
              <div className="mh-stars">{[0, 1, 2, 3, 4].map((n) => <Star key={n} />)}</div>
              <blockquote>“{t.text}”</blockquote>
              <figcaption>
                <span className="mh-avatar">{t.name[0]}</span> {t.name} · México
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── 11. Preguntas frecuentes ────────────────────────────── */
function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section className="mh-section mh-faq" id="faq">
      <div className="mh-container mh-faq__grid">
        <header>
          <p className="mh-kicker">Preguntas frecuentes</p>
          <h2 className="mh-h2">
            Lo que <em>todas</em> nos preguntan
          </h2>
          <p className="mh-lead">¿Tienes otra duda? Escríbenos por WhatsApp y te respondemos.</p>
        </header>
        <div className="mh-faq__list">
          {faqs.map((f, k) => {
            const isOpen = open === k
            return (
              <div key={f.q} className={`mh-faq__item ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => {
                    setOpen(isOpen ? -1 : k)
                    if (!isOpen) events.faqExpanded(f.q)
                  }}
                >
                  <span>{f.q}</span>
                  <span className="mh-faq__plus" aria-hidden="true" />
                </button>
                <div className="mh-faq__answer">
                  <div>
                    {f.a.map((p) => <p key={p}>{p}</p>)}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ── 12. Cierre ──────────────────────────────────────────── */
function FinalCta() {
  return (
    <section className="mh-final">
      <img src={womenGroup} alt="" aria-hidden="true" loading="lazy" />
      <div className="mh-final__shade" />
      <div className="mh-container mh-final__copy">
        <h2>
          Esta etapa no tiene que vivirse <em>en silencio.</em>
        </h2>
        <p>Agenda hoy tu primera consulta con una especialista en menopausia.</p>
        <div className="mh-final__actions">
          <BookButton source="cierre" variant="light">Agenda tu consulta</BookButton>
          <a className="mh-link mh-link--light" href={withSource(SHOP_URL, 'cierre')}>
            Visitar la tienda <Arrow />
          </a>
        </div>
      </div>
    </section>
  )
}

/* ── Página ──────────────────────────────────────────────── */
export default function HealthLanding() {
  const root = useRef(null)
  useScrollTracking()

  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const ctx = gsap.context(() => {
      gsap.from('.mh-anim-in', { y: 28, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08 })
      gsap.from('.mh-hero__arch', { clipPath: 'inset(100% 0 0 0 round 400px 400px 32px 32px)', duration: 1.3, ease: 'power4.out' })
      gsap.from('.mh-float', { y: 30, opacity: 0, duration: 0.8, delay: 0.7, stagger: 0.15, ease: 'back.out(1.6)' })

      gsap.to('.mh-word', {
        opacity: 1,
        stagger: 0.1,
        ease: 'none',
        scrollTrigger: { trigger: '.mh-manifesto', start: 'top 70%', end: 'bottom 60%', scrub: true },
      })

      gsap.utils.toArray('.mh-head, .mh-bento > *, .mh-doc, .mh-voice, .mh-shop__grid > *').forEach((el) => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        })
      })

      gsap.to('.mh-final img', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: { trigger: '.mh-final', start: 'top bottom', end: 'bottom top', scrub: true },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <main ref={root} className="mh">
      <Hero />
      <Ticker />
      <Manifesto />
      <SymptomCheck />
      <Stages />
      <HowItWorks />
      <Specialists />
      <Origin />
      <Shop />
      <Testimonials />
      <FAQ />
      <FinalCta />
    </main>
  )
}
