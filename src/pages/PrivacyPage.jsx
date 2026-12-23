import { useEffect } from 'react'
import { events } from '../lib/analytics'
import { avisoPrivacidad } from '../lib/aviso-privacidad'
import styles from './TermsPage.module.css'

// **negritas** y [texto](enlace), como lo escribe aviso-privacidad.js
function rich(texto) {
  return texto.split(/(\*\*.+?\*\*|\[[^\]]+\]\([^)]+\))/g).map((parte, i) => {
    const link = parte.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (link) {
      const externo = link[2].startsWith('http')
      return (
        <a key={i} href={link[2]} {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          {link[1]}
        </a>
      )
    }
    if (parte.startsWith('**')) return <strong key={i}>{parte.slice(2, -2)}</strong>
    return parte
  })
}

const cell = { textAlign: 'left', verticalAlign: 'top', padding: '10px 12px', borderBottom: '1px solid rgba(83,23,69,0.12)' }

function Bloque({ bloque }) {
  if (bloque.tipo === 'p') return <p className={styles.body}>{rich(bloque.texto)}</p>
  if (bloque.tipo === 'h') return <p className={styles.body}><strong>{bloque.texto}</strong></p>
  if (bloque.tipo === 'tabla') {
    return (
      <div style={{ overflowX: 'auto', marginBlock: 12 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
          <thead>
            <tr style={{ backgroundColor: 'rgba(83,23,69,0.08)' }}>
              {bloque.columnas.map((c) => <th key={c} style={cell}>{c}</th>)}
            </tr>
          </thead>
          <tbody>
            {bloque.filas.map((fila) => (
              <tr key={fila[0]}>
                {fila.map((valor, i) => <td key={i} style={cell}>{valor}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }
  const Lista = bloque.tipo
  return (
    <Lista className={styles.list} style={bloque.tipo === 'ol' ? { listStyle: 'decimal' } : undefined}>
      {bloque.items.map((item) => <li key={item} className={styles.listItem}>{rich(item)}</li>)}
    </Lista>
  )
}

export default function PrivacyPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
    events.privacyViewed()

    document.title = 'Aviso de privacidad | Menna Salud'

    const metaTags = {
      description: 'Aviso de Privacidad Integral de MENNA SALUD LTD conforme a la LFPDPPP mexicana: datos que se recaban, cookies, transferencias, derechos ARCO, consentimiento expreso para datos de salud.',
      robots: 'index, follow',
      'og:title': 'Aviso de privacidad | Menna Salud',
      'og:description': 'Aviso de Privacidad Integral de MENNA SALUD LTD conforme a la LFPDPPP mexicana.',
      'og:type': 'website',
      'og:url': 'https://mennasalud.com/privacidad',
    }

    const cleanups = []

    Object.entries(metaTags).forEach(([key, value]) => {
      const isOg = key.startsWith('og:')
      const attr = isOg ? 'property' : 'name'
      let el = document.querySelector(`meta[${attr}="${key}"]`)
      const existed = !!el
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute(attr, key)
        document.head.appendChild(el)
      }
      const prev = el.getAttribute('content')
      el.setAttribute('content', value)
      cleanups.push(() => {
        if (existed) {
          el.setAttribute('content', prev || '')
        } else {
          el.remove()
        }
      })
    })

    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Aviso de privacidad',
      url: 'https://mennasalud.com/privacidad',
      publisher: { '@type': 'Organization', name: 'Menna Salud' },
    })
    document.head.appendChild(script)

    return () => {
      cleanups.forEach((fn) => fn())
      script.remove()
      document.title = 'Menna — Especialistas en Menopausia y Perimenopausia'
    }
  }, [])

  return (
    <main>
      {/* Hero header */}
      <section className={styles.hero}>
        <div className="container">
          <h1 className={styles.heroTitle}>Aviso de Privacidad Integral</h1>
          <p className={styles.heroDate}>Versión {avisoPrivacidad.version} · Publicado el {avisoPrivacidad.publicadoTexto} · Vigente desde el {avisoPrivacidad.vigenteTexto}</p>
        </div>
      </section>

      {/* Content */}
      <section className={styles.content}>
        <div className="container">
          <div className={styles.reading}>
            <div className={styles.termSection} style={{ backgroundColor: 'rgba(83,23,69,0.06)', borderRadius: 12, padding: '20px 24px' }}>
              <p className={styles.body}><strong>Qué cambia en esta versión</strong></p>
              <ul className={styles.list}>
                {avisoPrivacidad.cambios.map((c) => <li key={c} className={styles.listItem}>{c}</li>)}
              </ul>
              <p className={styles.body} style={{ marginBottom: 0 }}>
                Estos cambios aplican a partir del {avisoPrivacidad.vigenteTexto}. Hasta entonces sigue vigente la versión anterior.
              </p>
            </div>

            {avisoPrivacidad.secciones.map((s) => (
              <div key={s.titulo} className={styles.termSection}>
                {s.titulo && <h2 className={styles.sectionTitle}>{s.titulo}</h2>}
                {s.bloques.map((b, i) => <Bloque key={i} bloque={b} />)}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
