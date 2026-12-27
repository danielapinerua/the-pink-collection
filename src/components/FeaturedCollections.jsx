import { Link } from 'react-router'
import collections from '../data/collections'
import './FeaturedCollections.css'

function FeaturedCollections() {
  const featuredCollections = collections.filter(
    (collection) => collection.featured
  )

  return (
    <section className="featured-collections">
      <div className="section-heading">
        <span className="section-eyebrow">
          NUESTRAS COLECCIONES
        </span>

        <h2>
          Encontrá tu <span>estilo</span>
        </h2>

        <p>
          Descubrí colecciones pensadas para cada momento.
        </p>
      </div>

      <div className="collections-grid">
        {featuredCollections.map((collection, index) => (
          <Link
            key={collection.id}
            to={`/coleccion/${collection.id}`}
            className="collection-card"
          >
            <div className="collection-image">
              <img
                src={collection.image}
                alt={collection.name}
                loading="lazy"
              />

              <span className="collection-number">
                {String(index + 1).padStart(2, '0')}
              </span>

              <div className="collection-overlay">
                <h3>{collection.name}</h3>
                <span>DESCUBRIR →</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default FeaturedCollections
