import content from '../data/content.json'
import { buildRoutes } from './routes.js'

export { content }
export const routes = buildRoutes(content)

export const PHONE = '+91 98849 19289'
export const TEL = 'tel:+919884919289'
export const WHATSAPP = '+91 96553 22266'
export const WA = 'https://wa.me/919655322266'
export const EMERGENCY = '+91 98598 55533'
export const EMERGENCY_TEL = 'tel:+919859855533'
export const EMAIL = 'drvelsdentistry@gmail.com'
export const MAPS = 'https://maps.app.goo.gl/q9sTaDc7eWFqmwRz9'
export const MAP_EMBED = 'https://maps.google.com/maps?q=Dr%20Vel%27s%20Dentistry%2C%20No.225%2F3A%2C%20Sekarams%20Grandium%2C%20Perumbakkam%20Main%20Rd%2C%20Nookampalayam%2C%20Chennai%20600100&t=m&z=14&output=embed'
export const FACEBOOK = 'https://www.facebook.com/drvelsdentistry/'
export const INSTAGRAM = 'https://www.instagram.com/dr.vels_dentistry'
export const ADDRESS = 'No. 225/3A, Sekarams Grandium, Perumbakkam Main Road, Nookampalayam, Chennai 600100'
export const TAGLINE = "Dr Vel's Dentistry – Kids & Family Dentistry in Perumbakkam, Chennai"
export const VIDEOS = [1, 2, 7, 6].map((n) => `https://drvelsdentistry.com/wp-content/uploads/2025/08/vels_${n}.mp4`)
