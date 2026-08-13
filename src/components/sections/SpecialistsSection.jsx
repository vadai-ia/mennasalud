import { useRef } from 'react'
import { Link } from 'react-router-dom'
import StarRating from '../ui/StarRating'
import styles from './SpecialistsSection.module.css'
import imgDaniaGalvez from '../../assets/Images/doctors/Dania-galvez.png'
import imgDianaChacon from '../../assets/Images/doctors/Diana_Chacon.png'
import imgRocioBaide from '../../assets/Images/doctors/Rocio-Baide.png'
import imgMariaVictoria from '../../assets/Images/doctors/maria-victoria.png'
import imgAngelicaHuante from '../../assets/Images/doctors/Angelica-Huante.jpeg'
import imgMiriamGarcia from '../../assets/Images/doctors/Miriam_Garcia.jpeg'

const imgKarenGomez =
  'https://res.cloudinary.com/dvxrojzi1/image/upload/v1786647704/Karen_Ioaly_G%C3%B3mez_L%C3%B3pez_jig9wf.png'

const specialists = [
  {
    id: 2,
    name: 'Dra. Dania Gálvez',
    specialty: 'Ginecóloga Obstetra',
    country: 'México',
    rating: 4.8,
    bio: 'Especialista en menopausia y cuidado femenino. Te acompaño en un espacio profesional, humano y seguro en cada etapa de tu vida.',
    photo: imgDaniaGalvez,
    cedulas: [
      { label: 'Cédula Médico Cirujano', number: '12253855' },
    ],
  },
  {
    id: 4,
    name: 'Dra. Rocío Baide',
    specialty: 'Ginecóloga',
    country: 'México',
    rating: 4.8,
    bio: 'Ginecóloga especializada en menopausia y salud hormonal, con enfoque integral y basado en evidencia para el bienestar femenino.',
    photo: imgRocioBaide,
    cedulas: [
      { label: 'Cédula Médico Cirujano (HN)', number: '14753678' },
      { label: 'Cédula Especialidad Gineco. y Obst. (MX)', number: '15177835' },
    ],
  },
  {
    id: 5,
    name: 'Dra. Diana Chacón',
    specialty: 'Ginecología y Obstetricia',
    country: 'México',
    rating: 4.8,
    bio: 'Ginecóloga experta en menopausia, apasionada por el bienestar integral de la mujer en esta etapa de la vida.',
    photo: imgDianaChacon,
    cedulas: [
      { label: 'Registro RETHUS (CO)', number: '1085304966' },
    ],
  },
  {
    id: 6,
    name: 'Dra. María Victoria',
    specialty: 'Ginecología',
    country: 'México',
    rating: 4.8,
    bio: 'Dedicada al cuidado integral de la mujer, con un enfoque cercano y empático en cada consulta.',
    photo: imgMariaVictoria,
    cedulas: [
      { label: 'Cédula Estatal Jalisco', number: 'PEJ 397119' },
    ],
  },
  {
    id: 7,
    name: 'Dra. Angélica Huante',
    specialty: 'Ginecología',
    country: 'México',
    rating: 4.8,
    bio: 'Especialista en salud hormonal femenina, comprometida con acompañar a la mujer en cada etapa con una atención cálida y profesional.',
    photo: imgAngelicaHuante,
    cedulas: [
      { label: 'Cédula Especialidad Gineco. y Obst.', number: '15185134' },
    ],
  },
  {
    id: 8,
    name: 'Dra. Miriam García',
    specialty: 'Ginecología',
    country: 'México',
    rating: 4.8,
    bio: 'Apasionada por el bienestar femenino, con enfoque integral en menopausia y salud hormonal para acompañarte con confianza.',
    photo: imgMiriamGarcia,
    cedulas: [
      { label: 'Cédula Médico Cirujano', number: '15247846' },
    ],
  },
  {
    id: 9,
    name: 'Dra. Karen Ioaly Gómez López',
    specialty: 'Ginecología',
    country: 'México',
    rating: 4.8,
    bio: 'Enfocada en la salud hormonal de la mujer, acompaño cada consulta con escucha atenta, información clara y un plan personalizado para ti.',
    photo: imgKarenGomez,
    cedulas: [
      { label: 'Cédula Médico Cirujano y Partero', number: '13814966' },
    ],
  },
]

export default function SpecialistsSection() {
  const gridRef = useRef(null)

  const scroll = (direction) => {
    const grid = gridRef.current
    if (!grid) return
    const cardWidth = grid.querySelector(`.${styles.card}`)?.offsetWidth || 220
    const gap = 20
    const amount = (cardWidth + gap) * 2
    grid.scrollBy({ left: direction === 'left' ? -amount : amount, behavior: 'smooth' })
  }

  return (
    <section className={`section ${styles.section}`} id="especialistas">
      <div className="container">
        <div className={`section-header ${styles.header}`}>
          <h2 className="h2">
            Especialistas que{' '}
            <em className={styles.italic}>te acompañan</em>{' '}
            en cada etapa
          </h2>
          <p className="body-text">
            Nuestro equipo está formado por médicas especializadas en salud
            hormonal femenina, con años de experiencia y un enfoque humano.
          </p>
        </div>
      </div>

      <div className={styles.carouselWrapper}>
        {/* Left arrow — desktop only */}
        <button
          className={`${styles.navBtn} ${styles.navLeft}`}
          onClick={() => scroll('left')}
          aria-label="Anterior"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        {/* Cards */}
        <div className={styles.grid} ref={gridRef}>
          {specialists.map((doc) => (
            <article key={doc.id} className={styles.card}>
              <img
                src={doc.photo}
                alt={doc.name}
                className={styles.photo}
                loading="lazy"
              />
              <span className={styles.countryTag}>{doc.country}</span>
              <div className={styles.info}>
                <h3 className={styles.name}>{doc.name}</h3>
                <p className={styles.specialty}>{doc.specialty}</p>
                <p className={styles.bio}>{doc.bio}</p>
                <StarRating rating={doc.rating} />
                {doc.cedulas && doc.cedulas.length > 0 && (
                  <ul className={styles.cedulaList} aria-label="Cédulas profesionales">
                    {doc.cedulas.map((c) => (
                      <li key={c.number} className={styles.cedulaItem}>
                        <span className={styles.cedulaLabel}>{c.label}:</span>{' '}
                        <span className={styles.cedulaNumber}>{c.number}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Right arrow — desktop only */}
        <button
          className={`${styles.navBtn} ${styles.navRight}`}
          onClick={() => scroll('right')}
          aria-label="Siguiente"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 6 15 12 9 18" />
          </svg>
        </button>
      </div>

      <div className="container">
        <p className={styles.credentialsLink}>
          Consulta todas las cédulas y credenciales del equipo médico en{' '}
          <Link to="/credenciales">Credenciales médicas</Link>. Las cédulas mexicanas se verifican en{' '}
          <a href="https://www.gob.mx/cedulaprofesional" target="_blank" rel="noopener noreferrer">
            gob.mx/cedulaprofesional
          </a>
          .
        </p>
      </div>

    </section>
  )
}
