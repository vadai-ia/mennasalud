// Aviso de Privacidad Integral: texto único para la plataforma y para mennasalud.com.
// Este archivo es idéntico en los dos repositorios (menna: src/lib/legal/aviso-privacidad.ts, mennasalud:
// src/lib/aviso-privacidad.js). Si cambias uno, copia el otro: los dos sitios deben mostrar el mismo aviso.
// Un cambio sustancial se notifica con al menos 15 días naturales de anticipación (sección 11).
// Formato del texto: **negritas** y [texto](enlace).

export const avisoPrivacidad = {
  version: '3.0',
  publicado: '2026-12-23',
  vigente: '2027-01-11',
  publicadoTexto: '23 de diciembre de 2026',
  vigenteTexto: '11 de enero de 2027',
  cambios: [
    'Revisión de conversaciones de WhatsApp con apoyo de inteligencia artificial, ya sin datos que te identifiquen, para mejorar la atención. Es opcional y puedes oponerte (sección 3).',
    'Anthropic se agrega a la lista de proveedores (sección 5).',
    'Se explica que Daniela, quien te atiende primero por WhatsApp, es una asistente virtual con inteligencia artificial (sección 2).',
    'Se precisa qué guardan los registros técnicos y se actualizan las referencias a la ley vigente y a la autoridad (secciones 2, 7, 10, 12 y 13).',
  ],
  secciones: [
    {
      titulo: '',
      bloques: [
        { tipo: 'p', texto: 'Elaborado conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP), publicada en el Diario Oficial de la Federación el 20 de marzo de 2025, y demás normatividad aplicable.' },
      ],
    },
    {
      titulo: '1. Identidad y domicilio del Responsable',
      bloques: [
        { tipo: 'p', texto: '**MENNA SALUD LTD** ("MENNA"), sociedad constituida bajo las leyes de Inglaterra y Gales, con operaciones digitales dirigidas a usuarias en México y otros países de habla hispana, es la responsable del tratamiento de sus datos personales.' },
        { tipo: 'p', texto: '**Datos de contacto para asuntos de privacidad:**' },
        {
          tipo: 'ul',
          items: [
            'Correo: [privacidad@mennasalud.com](mailto:privacidad@mennasalud.com)',
            'WhatsApp: +52 55 2311 4388',
            'Sitio web: [mennasalud.com](https://mennasalud.com)',
          ],
        },
      ],
    },
    {
      titulo: '2. Datos personales que se recaban',
      bloques: [
        { tipo: 'p', texto: '**Datos de identificación y contacto:** nombre, apellidos, edad, fecha de nacimiento, país, número de teléfono / WhatsApp, correo electrónico.' },
        { tipo: 'p', texto: '**Datos de pago:** procesados directamente por Stripe. MENNA no almacena números de tarjeta ni datos financieros sensibles.' },
        { tipo: 'p', texto: '**Datos personales sensibles (categoría especial):** información de salud, síntomas menopáusicos y perimenopáusicos, antecedentes médicos, medicamentos, resultados de estudios, notas clínicas registradas por la profesional tratante, archivos adjuntos al expediente. MENNA reconoce expresamente esta información como **dato personal sensible** conforme al Art. 2, fracción VI de la LFPDPPP.' },
        { tipo: 'p', texto: '**Respuestas a cuestionarios de tamizaje:** las respuestas individuales a cada pregunta de los cuestionarios de síntomas (incluidos los relativos a estado de ánimo y vida sexual), el puntaje resultante y el perfil calculado. También son **datos personales sensibles**. Se recaban **de forma seudonimizada**: mientras la usuaria no proporcione voluntariamente sus datos de contacto, las respuestas no se asocian a ninguna persona identificada.' },
        { tipo: 'p', texto: '**Conversaciones por WhatsApp:** los mensajes que la usuaria intercambia con MENNA, incluidos los archivos y datos de salud que decida compartir por ese medio. La atención inicial la da Daniela, una **asistente virtual que funciona con inteligencia artificial**; no da diagnósticos ni consejo médico, y la usuaria puede pedir que la atienda una persona del equipo.' },
        { tipo: 'p', texto: '**Archivos clínicos:** recetas, resultados de laboratorio y estudios que la profesional tratante adjunta al expediente de la usuaria, junto con el nombre del archivo y las notas asociadas.' },
        { tipo: 'p', texto: '**Datos de la relación de servicio:** historial de citas (fecha, duración, estado, tipo de consulta), montos pagados, identificadores de la transacción, enlace de la videollamada, y las reseñas y calificaciones que la usuaria decida dejar tras su consulta.' },
        { tipo: 'p', texto: '**Datos técnicos y de trazabilidad:** dirección IP, tipo de navegador y registros de las peticiones realizadas a la plataforma. Se recaban por seguridad —prevención de abuso, detección de accesos indebidos y trazabilidad de operaciones sensibles— y las contraseñas y llaves de acceso se eliminan automáticamente de esos registros. Los registros pueden contener datos de contacto, y solo el personal autorizado puede consultarlos.' },
        { tipo: 'p', texto: '**Datos que MENNA NO recaba:** números de tarjeta, CVV ni fechas de vencimiento. La plataforma tampoco solicita CURP ni domicilio para el uso del servicio.' },
      ],
    },
    {
      titulo: '3. Finalidades del tratamiento',
      bloques: [
        { tipo: 'h', texto: 'Finalidades primarias (necesarias para el servicio):' },
        {
          tipo: 'ul',
          items: [
            'Agendar y gestionar consultas médicas virtuales',
            'Canalizar a la usuaria con profesionales de la salud independientes',
            'Facilitar recordatorios, confirmaciones y comunicación relacionada con la consulta (WhatsApp, correo electrónico)',
            'Procesar pagos a través de proveedores autorizados',
            'Mantener un historial clínico accesible por la usuaria y su profesional tratante',
            '**Aplicar cuestionarios de tamizaje de síntomas**, calcular su resultado y mostrárselo a la usuaria; y, si ella lo solicita expresamente, enviárselo por correo electrónico y ponerlo a disposición de la profesional que la atienda',
            'Cumplir obligaciones legales, fiscales y regulatorias',
            'Prevenir fraudes y garantizar la seguridad de la plataforma',
          ],
        },
        { tipo: 'h', texto: 'Finalidades secundarias (opcionales, requieren consentimiento adicional):' },
        {
          tipo: 'ul',
          items: [
            'Envío de contenido educativo y newsletter sobre menopausia y salud femenina',
            'Encuestas de satisfacción',
            'Análisis estadísticos anónimos para mejorar el servicio',
            '**Revisar conversaciones de WhatsApp para mejorar la atención y el proceso de agendado, con apoyo de herramientas de inteligencia artificial.** Antes de la revisión se eliminan el nombre, el teléfono, el correo y otros datos que identifican a la usuaria. No se revisan expedientes, estudios, imágenes ni audios, y el resultado no se usa para tomar decisiones médicas ni sobre una usuaria en particular. La usuaria puede oponerse en cualquier momento escribiendo a [privacidad@mennasalud.com](mailto:privacidad@mennasalud.com), sin que ello afecte su atención',
          ],
        },
        { tipo: 'p', texto: 'La usuaria puede oponerse a las finalidades secundarias en cualquier momento, sin que ello afecte la prestación del servicio principal, escribiendo a [privacidad@mennasalud.com](mailto:privacidad@mennasalud.com).' },
      ],
    },
    {
      titulo: '4. Consentimiento expreso para datos de salud',
      bloques: [
        { tipo: 'p', texto: 'Dado que la información de salud constituye **dato personal sensible**, MENNA requiere **consentimiento expreso** de la usuaria para su tratamiento (Art. 8 LFPDPPP). Al aceptar este Aviso mediante la casilla de consentimiento en el formulario de registro, en el flujo de agendamiento o al ingresar al portal, la usuaria manifiesta expresamente su consentimiento para que MENNA y la profesional tratante recaben, almacenen y utilicen sus datos de salud exclusivamente con las finalidades primarias descritas.' },
        { tipo: 'p', texto: '**Cuestionarios de tamizaje:** se recaban dos consentimientos independientes, ambos mediante casilla que la usuaria debe marcar y que **nunca viene premarcada**. El primero, antes de la primera pregunta, autoriza guardar y procesar sus respuestas para calcular y mostrarle su resultado. El segundo, opcional y posterior a ver el resultado, autoriza a MENNA a contactarla y enviárselo. La usuaria puede ver su resultado completo sin proporcionar ningún dato de contacto: negarse a lo segundo no le impide acceder a nada.' },
        { tipo: 'p', texto: 'La usuaria puede revocar su consentimiento en cualquier momento mediante correo a [privacidad@mennasalud.com](mailto:privacidad@mennasalud.com). La revocación no tendrá efectos retroactivos respecto a tratamientos ya realizados.' },
      ],
    },
    {
      titulo: '5. Transferencias de datos a terceros',
      bloques: [
        { tipo: 'p', texto: 'Para operar el servicio, MENNA comparte datos con los proveedores listados abajo. Salvo el caso de las profesionales de la salud, todos actúan como **encargados del tratamiento**: tratan los datos por cuenta y bajo instrucciones de MENNA, sin finalidades propias, y están obligados contractualmente a guardar confidencialidad y aplicar medidas de seguridad equivalentes.' },
        { tipo: 'p', texto: 'La remisión de datos a un encargado no constituye transferencia en términos de la LFPDPPP. La puesta a disposición del expediente a la profesional que atiende a la usuaria es **necesaria para la prestación del servicio médico solicitado** y queda amparada por el consentimiento expreso descrito en la sección 4.' },
        { tipo: 'p', texto: 'La columna «Datos sensibles» indica qué proveedores llegan a procesar información de salud, para que la usuaria conozca con precisión el alcance de cada uno.' },
        {
          tipo: 'tabla',
          columnas: ['Proveedor', 'Finalidad', 'Datos sensibles', 'País'],
          filas: [
            ['Supabase Inc.', 'Base de datos, autenticación y almacenamiento de archivos clínicos', 'Sí', 'EE. UU. / UE'],
            ['Resend, Inc.', 'Correo transaccional, incluido el envío de resultados de cuestionarios', 'Sí', 'EE. UU.'],
            ['WHAAPY', 'Mensajería de WhatsApp y asistente virtual con inteligencia artificial', 'Sí, los que la usuaria comparta en la conversación', 'México'],
            ['Anthropic (API de Claude)', 'Revisión de conversaciones sin datos de identificación, para mejorar la atención', 'Posibles menciones de síntomas, sin identificar a la usuaria', 'EE. UU.'],
            ['Google LLC (Calendar, Meet)', 'Agenda y videoconsulta. Recibe el nombre de la paciente en el título del evento', 'Relación médica', 'EE. UU.'],
            ['Stripe, Inc.', 'Procesamiento de pagos', 'No', 'EE. UU. / Irlanda'],
            ['Vercel Inc.', 'Alojamiento de la plataforma y del sitio, y medición agregada de visitas', 'No', 'EE. UU.'],
            ['Microsoft Corporation (Clarity)', 'Análisis de uso del sitio mennasalud.com, solo si se aceptan las cookies analíticas', 'No', 'EE. UU.'],
            ['Upstash, Inc.', 'Control de frecuencia de peticiones (dirección IP)', 'No', 'EE. UU.'],
            ['n8n', 'Automatización de notificaciones y seguimiento', 'Relación médica', 'Según despliegue'],
            ['Profesionales de la salud independientes', 'Prestación del servicio médico', 'Sí', 'México / país de la profesional'],
          ],
        },
        { tipo: 'p', texto: 'MENNA **no vende, alquila ni comercializa** datos personales de las usuarias, ni los utiliza para elaborar perfiles con fines publicitarios de terceros.' },
        { tipo: 'h', texto: '5.1 Transferencia internacional de datos' },
        { tipo: 'p', texto: 'MENNA SALUD LTD está constituida bajo las leyes de Inglaterra y Gales, y la infraestructura tecnológica que opera la plataforma se encuentra alojada principalmente en **Estados Unidos y la Unión Europea**. Esto significa que los datos personales de la usuaria, **incluidos sus datos sensibles de salud**, se almacenan y procesan fuera del territorio nacional mexicano.' },
        { tipo: 'p', texto: 'Al otorgar su consentimiento expreso conforme a la sección 4, la usuaria **consiente expresamente esta transferencia internacional**. MENNA exige contractualmente a cada proveedor el mismo nivel de protección previsto en la LFPDPPP y en este Aviso, incluyendo confidencialidad, medidas de seguridad y prohibición de uso para finalidades propias.' },
        { tipo: 'p', texto: 'Si la usuaria no desea que sus datos se traten fuera de México, no podrá utilizar la plataforma, ya que la totalidad del servicio depende de esta infraestructura. Puede solicitar la cancelación de sus datos en los términos de la sección 10, con las salvedades de conservación obligatoria descritas en la sección 8.' },
      ],
    },
    {
      titulo: '6. Uso de cookies y tecnologías de rastreo',
      bloques: [
        { tipo: 'p', texto: 'El portal de la plataforma utiliza cookies estrictamente necesarias para el funcionamiento del servicio (autenticación, sesión, preferencias). Estas cookies no requieren consentimiento porque son indispensables.' },
        { tipo: 'p', texto: 'El sitio de marketing ([mennasalud.com](https://mennasalud.com)) puede además utilizar cookies analíticas de terceros (Microsoft Clarity, Vercel Analytics) para medir el uso agregado del sitio. Estas cookies se cargan únicamente después de que la usuaria acepta el banner de consentimiento.' },
        {
          tipo: 'tabla',
          columnas: ['Categoría', 'Ejemplos', 'Consentimiento'],
          filas: [
            ['Estrictamente necesarias', 'Sesión, preferencia de consentimiento, idioma', 'No requieren consentimiento'],
            ['Analíticas', 'Microsoft Clarity, Vercel Analytics, Speed Insights', 'Requieren consentimiento'],
            ['Publicitarias', 'MENNA no utiliza cookies publicitarias en este momento', 'No aplica'],
          ],
        },
        { tipo: 'p', texto: 'Las cookies analíticas **no recaban ni almacenan datos de salud**. La usuaria puede rechazar o revocar su consentimiento en cualquier momento desde el mismo banner o borrando las cookies del navegador.' },
      ],
    },
    {
      titulo: '7. Medidas de seguridad',
      bloques: [
        { tipo: 'p', texto: 'MENNA implementa medidas administrativas, técnicas y físicas razonables para proteger los datos personales:' },
        {
          tipo: 'ul',
          items: [
            '**Cifrado en tránsito:** TLS 1.2 o superior en todas las comunicaciones.',
            '**Cifrado en reposo:** provisto por la infraestructura de base de datos, más cifrado adicional AES-256-GCM para los tokens de acceso a servicios de terceros.',
            '**Control de acceso a nivel de dato:** Row Level Security en todas las tablas, con principio de mínimo privilegio. Cada usuaria accede únicamente a lo que le corresponde por rol.',
            '**Segregación por rol:** paciente, profesional de la salud, administración y consulta de solo lectura, con permisos diferenciados.',
            '**Enmascaramiento de datos:** los datos de contacto se muestran parcialmente ocultos en las vistas donde el rol no requiere el dato completo.',
            '**Bitácora de operaciones:** registro de peticiones a la plataforma con identificación de origen, con eliminación automática de contraseñas y llaves de acceso en el contenido registrado.',
            '**Verificación por código de un solo uso:** para agendar una consulta de seguimiento se envía un código temporal por WhatsApp, que se almacena únicamente como hash y caduca.',
            '**Acceso al portal clínico:** mediante credencial personal enviada por WhatsApp a la paciente. La credencial puede reenviarse y regenerarse a solicitud.',
            '**Límite de intentos:** control de frecuencia de peticiones en formularios públicos y en las integraciones, para prevenir abuso y enumeración de datos.',
            '**Nunca se almacenan datos de tarjeta.** El cobro lo procesa íntegramente la pasarela de pagos; MENNA conserva solo identificadores de referencia y el monto.',
          ],
        },
        { tipo: 'p', texto: 'Estas medidas se revisan periódicamente. Ninguna medida de seguridad es infalible: MENNA no puede garantizar de forma absoluta la inviolabilidad de la información, y por ello mantiene el procedimiento de notificación de vulneraciones descrito en la sección 13.' },
      ],
    },
    {
      titulo: '8. Plazo de conservación',
      bloques: [
        {
          tipo: 'ul',
          items: [
            '**Datos de identificación y contacto:** mientras exista la cuenta y hasta 5 años posteriores a la última interacción (obligaciones fiscales, Art. 30 CFF).',
            '**Expediente clínico y notas de consulta:** mínimo 5 años conforme a la **NOM-004-SSA3-2012**.',
            '**Registros de pagos y facturación:** 5 años.',
            '**Cookies analíticas:** hasta 13 meses.',
            '**Respuestas a cuestionarios de tamizaje:** mientras el resultado permanezca seudonimizado —es decir, sin datos de contacto asociados— **no constituye expediente clínico** y se conserva un máximo de **180 días**, tras los cuales se elimina. Si la usuaria proporciona sus datos de contacto, se conserva junto con sus datos de identificación conforme al primer inciso. Si además agenda una consulta y el resultado se pone a disposición de su profesional tratante, pasa a formar parte de la información clínica y le aplica la conservación mínima de 5 años de la NOM-004-SSA3-2012.',
          ],
        },
      ],
    },
    {
      titulo: '9. Menores de edad',
      bloques: [
        { tipo: 'p', texto: 'La plataforma está dirigida exclusivamente a personas mayores de 18 años. MENNA no recaba conscientemente datos de menores. En caso de detectar una cuenta correspondiente a un menor de edad, la cuenta será suspendida y los datos eliminados.' },
      ],
    },
    {
      titulo: '10. Derechos ARCO y revocación del consentimiento',
      bloques: [
        { tipo: 'p', texto: 'La usuaria tiene derecho a solicitar en cualquier momento:' },
        {
          tipo: 'ul',
          items: [
            '**Acceso** a los datos que MENNA tiene sobre ella.',
            '**Rectificación** de datos inexactos o incompletos.',
            '**Cancelación** de sus datos cuando considere que no están siendo utilizados conforme a los principios legales aplicables.',
            '**Oposición** al tratamiento para finalidades específicas, incluida la revisión de conversaciones con inteligencia artificial descrita en la sección 3.',
            '**Revocación** del consentimiento otorgado y limitación del uso o divulgación.',
          ],
        },
        { tipo: 'p', texto: '**Procedimiento:** enviar solicitud a [privacidad@mennasalud.com](mailto:privacidad@mennasalud.com) incluyendo:' },
        {
          tipo: 'ol',
          items: [
            'Nombre completo y medio para recibir respuesta (correo electrónico).',
            'Copia de documento oficial de identificación (INE, pasaporte).',
            'Descripción clara del derecho a ejercer y de los datos involucrados.',
            'Cualquier documento adicional que facilite la localización de los datos.',
          ],
        },
        { tipo: 'p', texto: 'MENNA responderá en un plazo máximo de **20 días hábiles** conforme al Art. 31 de la LFPDPPP.' },
      ],
    },
    {
      titulo: '11. Cambios al aviso',
      bloques: [
        { tipo: 'p', texto: 'MENNA podrá actualizar este Aviso. La versión vigente estará siempre disponible en [mennasalud.com/privacidad](https://mennasalud.com/privacidad) y en el portal de la plataforma. Los cambios sustanciales serán notificados por correo electrónico o WhatsApp con al menos 15 días naturales de anticipación.' },
      ],
    },
    {
      titulo: '12. Autoridad de protección de datos',
      bloques: [
        { tipo: 'p', texto: 'Si la usuaria considera vulnerados sus derechos en materia de protección de datos personales, puede acudir ante la autoridad competente. Conforme a la reforma de 2025 a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares, las atribuciones que correspondían al Instituto Nacional de Transparencia, Acceso a la Información y Protección de Datos Personales (INAI) fueron asumidas por la **Secretaría Anticorrupción y Buen Gobierno** del Gobierno de México.' },
        { tipo: 'p', texto: 'Acudir ante la autoridad no requiere haber presentado antes una solicitud a MENNA, aunque recomendamos hacerlo para poder resolver de forma directa y más rápida.' },
      ],
    },
    {
      titulo: '13. Notificación de vulneraciones de seguridad',
      bloques: [
        { tipo: 'p', texto: 'Conforme al Art. 19 de la LFPDPPP, si ocurriera una vulneración de seguridad que afecte de forma significativa los derechos patrimoniales o morales de la usuaria, MENNA se lo notificará **de forma inmediata** por correo electrónico y WhatsApp, informando: la naturaleza del incidente, los datos personales comprometidos, las recomendaciones para que proteja sus intereses, las acciones correctivas emprendidas y el medio para obtener más información.' },
        { tipo: 'p', texto: 'Dado que la plataforma trata datos personales sensibles de salud, cualquier incidente que involucre expediente clínico, resultados de cuestionarios, archivos clínicos o credenciales de acceso al portal se considera de notificación obligatoria.' },
      ],
    },
    {
      titulo: '14. Limitación de uso y divulgación',
      bloques: [
        { tipo: 'p', texto: 'Además de los derechos ARCO, la usuaria puede solicitar que MENNA **limite el uso o la divulgación** de sus datos sin necesidad de cancelarlos: por ejemplo, dejar de recibir comunicaciones de contenido educativo, o que su información no se utilice para finalidades secundarias. La solicitud se envía al mismo correo de privacidad y queda registrada en un listado interno de exclusión.' },
        { tipo: 'p', texto: 'La limitación no afecta las comunicaciones estrictamente necesarias para la prestación del servicio (confirmaciones, recordatorios de cita, resultados clínicos y avisos de seguridad).' },
      ],
    },
    {
      titulo: '15. Versión de este aviso',
      bloques: [
        { tipo: 'p', texto: '**Versión 3.0** · publicada el 23 de diciembre de 2026 · vigente a partir del 11 de enero de 2027. Hasta esa fecha sigue vigente la versión 2.0, de agosto de 2026, y ninguna conversación se revisa con inteligencia artificial para la finalidad secundaria descrita en la sección 3.' },
        { tipo: 'p', texto: 'El consentimiento otorgado por la usuaria se asocia a la versión vigente al momento de otorgarlo. Las versiones anteriores se conservan para efectos de acreditación del consentimiento y pueden solicitarse a [privacidad@mennasalud.com](mailto:privacidad@mennasalud.com).' },
      ],
    },
  ],
}
