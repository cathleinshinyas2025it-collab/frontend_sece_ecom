
function About() {
  return (
    <main className="page-shell">
      <section className="page-intro">
        <p className="eyebrow">A little about us</p>
        <h1>Shopping should feel simple.</h1>
        <p>Everly is a friendly place to discover useful, everyday products without the noise.</p>
      </section>
      <section className="section-wrap content-grid">
        <article className="content-card">
          <h2>Thoughtful finds, all in one place</h2>
          <p>We believe the things you use every day deserve a little extra thought. Our collection brings together fashion, home, and lifestyle picks so it’s easy to browse, compare, and find something that feels right for you.</p>
        </article>
        <article className="content-card">
          <h2>What matters to us</h2>
          <ul>
            <li>A clear, easy-to-use shopping experience.</li>
            <li>A mix of practical favorites and fresh discoveries.</li>
            <li>Helpful support whenever you need a hand.</li>
          </ul>
        </article>
      </section>
    </main>
  )
}

export default About