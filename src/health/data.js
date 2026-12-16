import iconBochornos from '../assets/icons/bochornos.svg'
import iconInsomnio from '../assets/icons/insomnio.svg'
import iconCambiosHumor from '../assets/icons/cambios-de-humor.svg'
import iconFatiga from '../assets/icons/fatiga.svg'
import iconSequedadVaginal from '../assets/icons/sequedad-vaginal.svg'
import iconAumentoPeso from '../assets/icons/aumento-de-peso.svg'
import iconBajaLibido from '../assets/icons/baja-de-libido.svg'
import iconAnsiedad from '../assets/icons/ansiedad.svg'
import iconDolorArticular from '../assets/icons/dolor-articular.svg'
import iconPalpitaciones from '../assets/icons/palpitaciones.svg'
import iconInfeccionesUrinarias from '../assets/icons/infecciones-urinarias.svg'
import iconNieblaMental from '../assets/icons/niebla-mental.svg'

import imgPerimenopausia from '../assets/Images/explanation-section/perimenopausia.jpg'
import imgMenopausia from '../assets/Images/explanation-section/menopausia.jpg'
import imgQuirurgica from '../assets/Images/explanation-section/quirurgica.jpg'
import imgTemprana from '../assets/Images/explanation-section/temprana-o-precoz.jpg'

import imgDaniaGalvez from '../assets/Images/doctors/Dania-galvez.png'
import imgRocioBaide from '../assets/Images/doctors/Rocio-Baide.png'
import imgMariaVictoria from '../assets/Images/doctors/maria-victoria.png'
import imgAngelicaHuante from '../assets/Images/doctors/Angelica-Huante.jpeg'
import imgMiriamGarcia from '../assets/Images/doctors/Miriam_Garcia.jpeg'

export const symptoms = [
  { label: 'Bochornos', icon: iconBochornos },
  { label: 'Insomnio', icon: iconInsomnio },
  { label: 'Cambios de humor', icon: iconCambiosHumor },
  { label: 'Fatiga', icon: iconFatiga },
  { label: 'Niebla mental', icon: iconNieblaMental },
  { label: 'Ansiedad', icon: iconAnsiedad },
  { label: 'Aumento de peso', icon: iconAumentoPeso },
  { label: 'Baja libido', icon: iconBajaLibido },
  { label: 'Sequedad vaginal', icon: iconSequedadVaginal },
  { label: 'Dolor articular', icon: iconDolorArticular },
  { label: 'Palpitaciones', icon: iconPalpitaciones },
  { label: 'Infecciones urinarias', icon: iconInfeccionesUrinarias },
]

export const stages = [
  {
    title: 'Perimenopausia',
    kicker: 'La transición',
    description:
      'La transición hormonal que puede durar años antes de la menopausia. Con síntomas reales que merecen atención.',
    image: imgPerimenopausia,
  },
  {
    title: 'Menopausia',
    kicker: 'Una etapa natural',
    description:
      'Un momento natural en la vida de toda mujer, que puede vivirse con bienestar y acompañamiento adecuado.',
    image: imgMenopausia,
  },
  {
    title: 'Menopausia quirúrgica',
    kicker: 'De forma súbita',
    description:
      'Cuando la menopausia llega de forma súbita por una intervención médica. Requiere atención especializada e inmediata.',
    image: imgQuirurgica,
  },
  {
    title: 'Menopausia temprana',
    kicker: 'Antes de los 45',
    description:
      'Cuando los cambios hormonales ocurren antes de los 45 años. Con el acompañamiento correcto, puede vivirse con bienestar.',
    image: imgTemprana,
  },
]

export const specialists = [
  {
    name: 'Dra. Dania Gálvez',
    specialty: 'Ginecóloga Obstetra',
    bio: 'Especialista en menopausia y cuidado femenino. Te acompaño en un espacio profesional, humano y seguro en cada etapa de tu vida.',
    photo: imgDaniaGalvez,
    cedula: 'Céd. esp. 15792648',
  },
  {
    name: 'Dra. Rocío Baide',
    specialty: 'Ginecóloga',
    bio: 'Ginecóloga especializada en menopausia y salud hormonal, con enfoque integral y basado en evidencia para el bienestar femenino.',
    photo: imgRocioBaide,
    cedula: 'Céd. esp. 15177835',
  },
  {
    name: 'Dra. María Victoria',
    specialty: 'Ginecología',
    bio: 'Dedicada al cuidado integral de la mujer, con un enfoque cercano y empático en cada consulta.',
    photo: imgMariaVictoria,
    cedula: 'Céd. PEJ 397119',
  },
  {
    name: 'Dra. Angélica Huante',
    specialty: 'Ginecología',
    bio: 'Especialista en salud hormonal femenina, comprometida con acompañar a la mujer en cada etapa con una atención cálida y profesional.',
    photo: imgAngelicaHuante,
    cedula: 'Céd. esp. 15185134',
  },
  {
    name: 'Dra. Miriam García',
    specialty: 'Ginecología',
    bio: 'Apasionada por el bienestar femenino, con enfoque integral en menopausia y salud hormonal para acompañarte con confianza.',
    photo: imgMiriamGarcia,
    cedula: 'Céd. 15247846',
  },
  {
    name: 'Dra. Karen Ioaly Gómez López',
    specialty: 'Ginecología',
    bio: 'Enfocada en la salud hormonal de la mujer, acompaño cada consulta con escucha atenta, información clara y un plan personalizado para ti.',
    photo:
      'https://res.cloudinary.com/dvxrojzi1/image/upload/v1786647704/Karen_Ioaly_G%C3%B3mez_L%C3%B3pez_jig9wf.png',
    cedula: 'Céd. 13814966',
  },
]

export const testimonials = [
  {
    name: 'María G.',
    text: 'Por primera vez una doctora me escuchó de verdad. Entendí qué estaba viviendo y cómo manejarlo. Menna cambió mi calidad de vida completamente.',
  },
  {
    name: 'Carla M.',
    text: 'Llevaba años con síntomas que nadie explicaba. En mi primera consulta ya tenía un plan claro. No puedo creer que esperé tanto.',
  },
  {
    name: 'Patricia V.',
    text: 'La atención es cálida, profesional y completamente personalizada. Me sentí contenida desde el primer minuto. Lo recomiendo sin dudarlo.',
  },
  {
    name: 'Lucía R.',
    text: 'Acceder a una especialista de este nivel de forma tan sencilla y en mi idioma fue un alivio enorme. El seguimiento es excelente.',
  },
]

export const faqs = [
  {
    q: '¿Qué es MENNA Health?',
    a: [
      'MENNA Health es una plataforma digital de referencia médica en salud hormonal femenina que facilita el acceso a especialistas capacitadas en menopausia y bienestar hormonal.',
      'Puedes recibir orientación, seguimiento y ser canalizada con profesionales que te acompañan según la etapa que estés viviendo, de forma clara, confiable y segura.',
    ],
  },
  {
    q: '¿Qué tipo de tratamientos se utilizan?',
    a: [
      'Tratamientos personalizados basados en evidencia científica y en las necesidades de cada mujer. Según tu caso, tu doctora puede recomendar terapia hormonal (cuando está indicada), tratamientos no hormonales, suplementación o cambios en tu estilo de vida.',
    ],
  },
  {
    q: '¿La menopausia tiene tratamiento?',
    a: [
      'Sí. La menopausia es un proceso hormonal natural y existen tratamientos médicos seguros y efectivos para controlar los síntomas. Cada mujer es diferente, por eso creamos planes personalizados.',
    ],
  },
  {
    q: '¿La terapia hormonal es segura?',
    a: [
      'Cuando la indica una especialista y se personaliza según tu historial médico, las principales organizaciones médicas internacionales la consideran segura y efectiva. En tu consulta se evalúa si es la opción adecuada para ti.',
    ],
  },
  {
    q: '¿Necesito estudios previos?',
    a: [
      'No. En tu primera consulta la doctora evalúa tus síntomas y tu historial, y te dice si necesitas estudios complementarios.',
    ],
  },
  {
    q: '¿Las consultas en línea funcionan?',
    a: [
      'Sí. Una consulta en línea permite una evaluación completa, revisar tus síntomas y crear tu plan de tratamiento. Para el manejo de la menopausia es igual de efectiva que una presencial.',
    ],
  },
]
