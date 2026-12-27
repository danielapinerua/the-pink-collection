import { Link } from 'react-router'
import './Categories.css'

const categories = [
  {
    id: 'bags',
    number: '01',
    name: 'Carteras',
    description: 'El complemento perfecto',
  },
  {
    id: 'beauty',
    number: '02',
    name: 'Belleza',
    description: 'Tus esenciales de belleza',
  },
  {
    id: 'accessories',
    number: '03',
    name: 'Accesorios',
    description: 'Los detalles hacen la diferencia',
  },
  {
    id: 'fragrances',
    number: '04',
    name: 'Perfumes',
    description: 'Una fragancia inolvidable',
  },
  {
    id: 'sleepwear',
    number: '05',
    name: 'Pijamas',
    description: 'Comodidad y elegancia',
  },
  {
    id: 'brands',
    number: '06',
    name: "Victoria's Secret",
    description: 'Descubrí tus favoritos',
  },
]

function Categories() {
  return (
    <section className="categories-section">
      <div className="section-heading">
        <span className="section-eyebrow">
          DESCUBRÍ NUESTRO MUNDO
        </span>

        <h2>
          Comprá por <span>categoría</span>
        </h2>

        <p>Todo lo que te encanta, cuidadosamente seleccionado.</p>
      </div>

      <div className="categories-grid">
        {categories.map((category) => (
          <Link
            key={category.id}
            to={`/catalogo?categoria=${category.id}`}
            className={`category-card category-${category.id}`}
          >
            <span className="category-number">
              {category.number}
            </span>

            <div className="category-card-content">
              <span className="category-description">
                {category.description}
              </span>

              <h3>{category.name}</h3>

              <span className="category-explore">
                DESCUBRIR COLECCIÓN →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default Categories
