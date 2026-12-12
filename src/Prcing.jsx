
import { Link } from 'react-router-dom'

function Prcing() {
  return (
    <main className="page-shell">
      <section className="page-intro">
        <p className="eyebrow">Clear from the start</p>
        <h1>Simple shopping. No surprises.</h1>
        <p>There are no membership fees to browse our collection. Just pick what you love and see the price before you decide.</p>
      </section>
      <section className="section-wrap plan-grid">
        <article className="plan-card">
          <h2>Browse</h2>
          <p>Take a look around and get inspired.</p>
          <div className="plan-price">Free</div>
          <ul><li>Explore the full collection</li><li>Discover products by category</li><li>No account needed</li></ul>
          <Link className="button button-outline" to="/products">Start exploring</Link>
        </article>
        <article className="plan-card featured">
          <h2>Your account</h2>
          <p>Get set up for a more personal experience.</p>
          <div className="plan-price">Free</div>
          <ul><li>Quick, easy sign-up</li><li>One place for your account</li><li>Support when you need it</li></ul>
          <Link className="button" to="/register">Create an account</Link>
        </article>
        <article className="plan-card">
          <h2>Need a hand?</h2>
          <p>Our support page is here when you need help.</p>
          <div className="plan-price">Here <span>for you</span></div>
          <ul><li>Reach out with questions</li><li>Help with your account</li><li>A simple way to get in touch</li></ul>
          <Link className="button button-outline" to="/support">Visit support</Link>
        </article>
      </section>
    </main>
  )
}

export default Prcing