// ─────────────────────────────────────────
// MENNA Health · enlaces de la web nueva
// Un solo lugar para cambiar a dónde llevan los botones.
// ─────────────────────────────────────────

// Embudo corto: /agendar en la plataforma de citas (decidido 16-dic).
// Hoy el embudo público vive en /book de la plataforma; cuando exista
// el embudo nuevo (slugs en español) sólo hay que cambiar esta línea.
export const BOOKING_URL = 'https://citas.mennahealth.com/agendar'

// Tienda Shopify (suplementos + ebooks).
export const SHOP_URL = 'https://shop.mennahealth.com'

// SUPUESTO: la escala de Greene ya existe en la plataforma (/escala-de-greene).
export const GREENE_URL = 'https://citas.mennahealth.com/escala-de-greene'

export const WHATSAPP_URL = 'https://wa.me/525523114388'

export const BRAND = 'MENNA Health'

// Añade UTM simples para saber desde qué botón llega cada paciente.
export function withSource(url, source) {
  try {
    const u = new URL(url)
    u.searchParams.set('utm_source', 'mennahealth.com')
    u.searchParams.set('utm_content', source)
    return u.toString()
  } catch {
    return url
  }
}
