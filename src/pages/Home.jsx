import { Link } from 'react-router'
import './Home.css'

function Home() {
  return (
    <main className="home">

      <section className="hero">
        <div className="hero-content">
          <span className="hero-eyebrow">
            THE PINK COLLECTION
          </span>

          <h1>
            Discover Your
            <span> Most Glamorous Self</span>
          </h1>

          <p className="hero-description">
            Fashion, beauty and lifestyle.
            Everything you love, in one place.
          </p>

          <Link to="/catalogo" className="hero-button">
            SHOP NOW
          </Link>

          <span className="hero-caption">
            A LITTLE TOUCH OF LUXURY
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
            PINK LUXURY · EST. WITH LOVE
          </span>
        </div>
      </section>

    </main>
  )
}

export default Home
