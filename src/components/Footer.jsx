import { Link } from 'react-router'
import './Footer.css'

function Footer() {
  const whatsappMessage = encodeURIComponent(
    '¡Hola! Estuve viendo The Pink Collection y quería hacer una consulta.'
  )

  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span>THE</span>
            <strong>Pink</strong>
            <span>COLLECTION</span>
          </Link>

          <p>
            Un mundo de moda, belleza y estilo de vida.
            Productos seleccionados para darle un toque
            especial a cada momento.
          </p>

          <span className="footer-slogan">
            UN TOQUE DE LUJO 💗
          </span>
        </div>

        <div className="footer-column">
          <h3>LA TIENDA</h3>
          <Link to="/">Inicio</Link>
          <Link to="/catalogo">Catálogo</Link>
          <Link to="/catalogo?categoria=bags">Carteras</Link>
          <Link to="/catalogo?categoria=beauty">Belleza</Link>
          <Link to="/catalogo?categoria=accessories">Accesorios</Link>
        </div>

        <div className="footer-column">
          <h3>SEGUINOS</h3>

          <a
            href="https://www.instagram.com/thepinkcollectionofficial/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>

          <a
            href={`https://wa.me/5491122923491?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
        </div>

        <div className="footer-column">
          <h3>CONTACTANOS</h3>

          <p>¿Tenés alguna consulta?</p>

          <a
            href={`https://wa.me/5491122923491?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-contact"
          >
            Escribinos por WhatsApp →
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} The Pink Collection. Todos los derechos reservados.</p>
        <span>HECHO CON AMOR 💗</span>
      </div>
    </footer>
  )
}

export default Footer
