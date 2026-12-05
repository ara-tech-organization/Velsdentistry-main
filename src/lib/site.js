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
// Dr Vel's Dentistry profile (place id taken from the clinic's embed code)
export const MAPS = 'https://www.google.com/maps?cid=2735332720516569353'
export const MAP_EMBED = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.189799840987!2d80.19522407454554!3d12.895513916542868!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525b68d5ac31f5%3A0x25f5da9dece49909!2sDr%20Vel's%20Dentistry!5e0!3m2!1sen!2sin!4v1796449105948!5m2!1sen!2sin"
export const FACEBOOK = 'https://www.facebook.com/drvelsdentistry/'
export const INSTAGRAM = 'https://www.instagram.com/dr.vels_dentistry'
export const ADDRESS = 'No. 225/3A, Sekarams Grandium, Perumbakkam Main Road, Nookampalayam, Chennai 600100'
export const TAGLINE = "Dr Vel's Dentistry – Kids & Family Dentistry in Perumbakkam, Chennai"
export const VIDEOS = [1, 2, 7, 6].map((n) => `https://drvelsdentistry.com/wp-content/uploads/2025/08/vels_${n}.mp4`)
