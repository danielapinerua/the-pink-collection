import { Link } from 'react-router'
import './PromoBanner.css'

function PromoBanner() {
  return (
    <section className="promo-banner">
      <div className="promo-content">
        <span className="promo-eyebrow">
          THE PINK COLLECTION
        </span>

        <h2>
          Un mundo de detalles
          <span> pensado para vos.</span>
        </h2>

        <p>
          Encontrá ese producto especial que estabas buscando.
        </p>

        <Link to="/catalogo" className="promo-button">
          DESCUBRIR COLECCIÓN
        </Link>
      </div>

      <div className="promo-decoration">
        <span>THE</span>
        <strong>Pink</strong>
        <span>COLLECTION</span>
        <span className="promo-bow">🎀</span>
      </div>
    </section>
  )
}

export default PromoBanner
