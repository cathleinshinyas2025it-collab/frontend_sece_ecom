
import { Link } from 'react-router-dom'

function Home() {
  return (
    <main className="page-shell">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Good finds. Better living.</p>
          <h1>Everyday essentials, <span>thoughtfully picked.</span></h1>
          <p>Discover pieces you’ll love to use — from wardrobe staples to little upgrades for your home.</p>
          <div className="hero-buttons">
            <Link className="button button-lime" to="/products">Explore the collection <span aria-hidden="true">→</span></Link>
            <Link className="button button-outline" to="/about">Our story</Link>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-product">
            <div className="hero-product-inner">
              <span className="hero-product-spark hero-product-spark-top">✦</span>
              <div className="hero-product-bag"><span>E</span></div>
              <span className="hero-product-spark hero-product-spark-bottom">✳</span>
            </div>
            <div className="float-note">
              <span className="float-note-mark" aria-hidden="true">✦</span>
              <span>A little more you<span>Curated for everyday</span></span>
            </div>
            <div className="hero-product-caption">THE EVERYDAY EDIT <span>01 / 03</span></div>
          </div>
        </div>
      </section>

      <section className="section-wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A better kind of shopping</p>
            <h2>Small details. Big difference.</h2>
          </div>
          <p>Less scrolling, more finding. We bring together useful, well-loved picks for the things you do every day.</p>
        </div>
        <div className="feature-grid">
          <article className="feature-card">
            <div className="feature-icon" aria-hidden="true">✦</div>
            <h3>Picked with purpose</h3>
            <p>A considered mix of everyday pieces across the categories you care about.</p>
          </article>
          <article className="feature-card">
            <div className="feature-icon" aria-hidden="true">♡</div>
            <h3>Made for real life</h3>
            <p>Discover timeless staples and practical upgrades that fit right into your routine.</p>
          </article>
          <article className="feature-card">
            <div className="feature-icon" aria-hidden="true">↗</div>
            <h3>Easy to explore</h3>
            <p>Browse a fresh collection and find your next favorite in just a few clicks.</p>
          </article>
        </div>
      </section>
    </main>
  )
}

export default Home