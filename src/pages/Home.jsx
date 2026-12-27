import { Link } from 'react-router'
import './Home.css'
import Categories from '../components/Categories'
import FeaturedProducts from '../components/FeaturedProducts'
import FeaturedBrands from '../components/FeaturedBrands'
import PromoBanner from '../components/PromoBanner'

function Home() {
    return (
        <main className="home">

            <section className="hero">
                <div className="hero-content">
                    <span className="hero-eyebrow">
                        THE PINK COLLECTION
                    </span>

                    <h1>
                        Descubrí tu lado
                        <span> más glamoroso</span>
                    </h1>

                    <p className="hero-description">
                        Moda, belleza y estilo de vida.
                        Todo lo que te encanta, en un solo lugar.
                    </p>

                    <Link to="/catalogo" className="hero-button">
                        COMPRAR AHORA
                    </Link>

                    <span className="hero-caption">
                        UN TOQUE DE LUJO
                    </span>
                </div>

                <div className="hero-visual">
                    <div className="hero-decoration">
                        <span className="decoration-the">THE</span>
                        <span className="decoration-pink">Pink</span>
                        <span className="decoration-collection">
                            COLLECTION
                        </span>
                        <span className="decoration-bow">🎀</span>
                    </div>

                    <span className="hero-side-text">
                        LUJO ROSA · HECHO CON AMOR
                    </span>
                </div>
            </section>

            <Categories />
            <FeaturedProducts />
            <FeaturedBrands />
            <PromoBanner />

        </main>
    )
}

export default Home
