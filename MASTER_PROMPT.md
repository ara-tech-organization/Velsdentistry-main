# Master Prompt: Dr Vel's Dentistry Website

## 1. Role and goal
Act as a senior front-end engineer and UI designer. Rebuild https://drvelsdentistry.com/ as a fast, modern, multi-page website that keeps the clinic's black-and-gold identity and publishes every page and every line of copy in the client document "Dr Vel Dentistry - Website Content".

## 2. Content rules (strict)
- The client document is the only source of copy. Publish it completely and word for word.
- Do not invent copy, statistics, reviews, qualifications, prices or timings.
- Where the document says "Keep this section", reuse that section from the live site (images, videos, reviews, "Who are we?").
- Editor notes ("[CLIENT TO CONFIRM]", "(3 cards with icons)", "[CTA]") are instructions, never visible text.
- Long text (treatments, privacy, terms) is converted from the document export by script, not retyped.

## 3. Pages and menu
Menu: Home, About, Our Team, Treatments (dropdown of 12), Gallery, Contact, WhatsApp.

| Page | URL |
|---|---|
| Home | / |
| About | /about/ |
| Our Team | /our-team/ |
| Treatments | /treatments/ |
| Geriatric Dentistry | /geriatric-dentistry/ |
| Pediatric Dentistry | /pediatric-dentistry/ |
| Aligners and Braces | /aligners-braces/ |
| Implant Dentistry | /implant-dentistry/ |
| Root Canal | /root-canal/ |
| Laser Dentistry | /laser-dentistry/ |
| Tooth Whitening | /tooth-whitening/ |
| Crowns and Bridges | /crowns-bridges/ |
| Wisdom Tooth Removal | /wisdom-tooth-removal/ |
| Smile Design Dentistry | /smile-design-dentistry/ |
| Gum Treatment | /gum-treatment/ |
| Complete Denture | /complete-denture/ |
| Gallery | /gallery/ |
| Contact | /contact/ |
| Privacy Policy | /privacy-policy/ |
| Terms and Conditions | /terms-and-conditions/ |

The longer URLs in the document's internal-linking table redirect to these.

## 4. Home page order
Sticky contact bar, award ticker, header, hero slideshow with three stat cards, H1 introduction with call-back form, Dr Sakthivel, Specialist Team, Who We Are, Why Families Choose Us, What Our Patients Say, award strip, 12 treatments (4 x 3 grid), Kids Dentistry with Excellence Showcase, Mobile Dental Van, First Visit in 4 Steps, Real Smiles, FAQ, booking form with map, footer.

## 5. Design
- Colours: gold `#cea505`, black `#0b0b0c`, dark `#191919`, warm cream `#fbf7ea`, body text `#3d424d`. Gold buttons carry black text. No gold small text on white.
- Font: Poppins only (300 to 700).
- Icons: `lucide-react` only. No emojis anywhere.
- Rounded corners (14 to 24px), soft shadows, generous spacing.

## 6. Motion
Smooth and restrained: scroll reveal with stagger, hero cross-fade, award ticker, card hover lift, accordion open, header shadow on scroll, page fade. Honour `prefers-reduced-motion`.

## 7. Technical
- Vite and React 19. No router library; a small history-based router.
- Per-page meta title, description, keywords, Open Graph, Twitter and JSON-LD from the document. A post-build step writes them into a static `index.html` per URL.
- Forms open WhatsApp with the entered details (no server yet).
- Responsive from 320px up, keyboard accessible, lazy-loaded media, alt text from the document.
