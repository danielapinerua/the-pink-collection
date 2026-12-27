import { Link } from 'react-router'
import categories from '../data/categories'
import './Categories.css'

function Categories() {
  return (
    <section className="categories-section">
      <div className="section-heading">
        <span className="section-eyebrow">
          DESCUBRÍ TUS FAVORITOS
        </span>

        <h2>
          Comprá por <span>categoría</span>
        </h2>

        <p>Descubrí nuestros productos de belleza y estilo de vida.</p>
      </div>

      <div className="categories-grid">
        {categories.map((category, index) => (
          <Link
            key={category.id}
            to={`/catalogo?categoria=${category.id}`}
            className={`category-card category-${category.id}`}
          >
            <span className="category-number">
              {String(index + 1).padStart(2, '0')}
            </span>

            <div className="category-card-content">
              <h3>{category.name}</h3>

              <span className="category-explore">
                DESCUBRIR →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default Categories
