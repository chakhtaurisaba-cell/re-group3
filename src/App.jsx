import houseImage from './assets/hero-house.png'

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.2 4.2" /></svg>
)

const UserIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.4" /><path d="M5.5 20c.3-3.6 2.9-5.8 6.5-5.8s6.2 2.2 6.5 5.8" /></svg>
)

function Header() {
  return (
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="Dwello home">Dwello<span>.</span></a>
      <nav className="main-nav" aria-label="Main navigation">
        <a href="#home">Home</a>
        <a href="#service">Service</a>
        <a href="#agents">Agents</a>
        <a href="#contact">Contact</a>
      </nav>
      <div className="header-actions">
        <a className="icon-link" href="#service" aria-label="Search homes"><SearchIcon /></a>
        <a className="icon-link profile-link" href="#contact" aria-label="Your profile"><UserIcon /></a>
        <a className="button button-small" href="#contact">Sign up</a>
      </div>
    </header>
  )
}

function App() {
  return (
    <main className="page-shell" id="home">
      <Header />
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">Find a place to call your own</p>
          <h1 id="hero-title">Find Your<br />Dream Home</h1>
          <p className="hero-description" id="service">
            Explore our curated selection of exquisite properties meticulously tailored to your unique dream home vision
          </p>
          <a className="button hero-button" id="contact" href="mailto:hello@dwello.com">Sign up</a>
        </div>
        <div className="hero-visual" id="agents">
          <img
            src={houseImage}
            alt="Modern white luxury home with broad glass windows and landscaped gardens"
          />
        </div>
      </section>
      <div className="bottom-note" aria-hidden="true"><span>Curated homes</span><span>01 — 04</span></div>
    </main>
  )
}

export default App

