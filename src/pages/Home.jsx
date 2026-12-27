import { Link } from 'react-router'
import './Home.css'
import Categories from '../components/Categories'
import FeaturedProducts from '../components/FeaturedProducts'
import FeaturedBrands from '../components/FeaturedBrands'
import PromoBanner from '../components/PromoBanner'
import FeaturedCollections from '../components/FeaturedCollections'

function Home() {
    return (
        <main className="home">

            <section className="hero">
                <div className="hero-content">
                    <span className="hero-eyebrow">
                        THE PINK COLLECTION
                    </span>

                    <h1>
                        Discover your
                        <span> most glamorous self</span>
                    </h1>

                    <p className="hero-description">
                        Moda, belleza y estilo de vida.
                        Todo lo que te encanta, en un solo lugar.
                    </p>

                    <Link to="/catalogo" className="hero-button">
                        DESCUBRIR COLECCIÓN
                    </Link>

                    <span className="hero-caption">
                        UN TOQUE DE LUJO
                    </span>
                </div>

                <div className="hero-visual">
                    <div className="hero-placeholder">
                        <span className="placeholder-the">THE</span>
                        <span className="placeholder-pink">PINK</span>
                        <span className="placeholder-collection">
                            COLLECTION
                        </span>
                        <span className="placeholder-bow">🎀</span>
                    </div>

                    <span className="hero-side-text">
                        LUJO ROSA · HECHO CON AMOR
                    </span>
                </div>
            </section>

            <Categories />
            <FeaturedCollections />
            <FeaturedProducts />
            <FeaturedBrands />
            <PromoBanner />

        </main>
    )
}

export default Home
