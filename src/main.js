import './styles.css'

document.querySelector('#app').innerHTML = `
  <header class="site-header">
    <a class="brand" href="#top" aria-label="Pullstack home">
      <span class="brand-mark" aria-hidden="true">P</span>
      <span>Pullstack</span>
    </a>
    <nav aria-label="Main navigation">
      <a href="#services">Services</a>
      <a href="#approach">Approach</a>
      <a class="nav-cta" href="mailto:hello@pullstack.agency">Start a project</a>
    </nav>
  </header>

  <main id="top">
    <section class="hero" aria-labelledby="hero-title">
      <p class="eyebrow">Independent digital product studio</p>
      <h1 id="hero-title">We turn ambitious ideas into <em>useful software.</em></h1>
      <p class="hero-copy">
        Pullstack partners with focused teams to design and build digital products
        that are clear, dependable, and ready to grow.
      </p>
      <div class="hero-actions">
        <a class="button button-primary" href="mailto:hello@pullstack.agency">Tell us what you're building</a>
        <a class="button button-secondary" href="#services">Explore our work</a>
      </div>
      <div class="availability"><span aria-hidden="true"></span> Now booking select projects</div>
    </section>

    <section class="services" id="services" aria-labelledby="services-title">
      <div class="section-heading">
        <p class="eyebrow">What we do</p>
        <h2 id="services-title">Small team.<br />Full product thinking.</h2>
      </div>
      <div class="service-list">
        <article>
          <span>01</span>
          <div><h3>Product direction</h3><p>Shape the right problem, define a practical roadmap, and build confidence before investing in code.</p></div>
        </article>
        <article>
          <span>02</span>
          <div><h3>Experience design</h3><p>Turn complex workflows into considered interfaces that feel direct, intuitive, and distinctly yours.</p></div>
        </article>
        <article>
          <span>03</span>
          <div><h3>Software delivery</h3><p>Ship reliable web products with thoughtful architecture, rapid feedback loops, and no handoff gap.</p></div>
        </article>
      </div>
    </section>

    <section class="approach" id="approach" aria-labelledby="approach-title">
      <p class="eyebrow">How we work</p>
      <h2 id="approach-title">Close collaboration beats big presentations.</h2>
      <p>We work directly with the people making decisions. Short cycles, honest conversations, and working software keep every project moving in the right direction.</p>
      <a href="mailto:hello@pullstack.agency">Work with us <span aria-hidden="true">&rarr;</span></a>
    </section>
  </main>

  <footer>
    <div><span class="brand-mark" aria-hidden="true">P</span><strong>Pullstack</strong></div>
    <p>Digital products, built with purpose.</p>
    <a href="mailto:hello@pullstack.agency">hello@pullstack.agency</a>
  </footer>
`
