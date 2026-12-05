import { Link } from '../router.jsx'
import { withBase } from '../lib/base.js'

export default function PageHero({ title, crumbs, children, image, alt }) {
  return (
    <section className="page-hero">
      <div className={`wrap page-hero-inner ${image ? 'has-image' : ''}`}>
        <div className="rise">
          {crumbs && (
            <p className="crumbs">
              <Link to="/">dental clinic in Perumbakkam</Link><span>/</span><Link to="/treatments/">Treatments</Link>
            </p>
          )}
          <h1>{title}</h1>
          {children}
        </div>
        {image && <img className="rise rise-late" src={withBase(image)} alt={alt} />}
      </div>
    </section>
  )
}
