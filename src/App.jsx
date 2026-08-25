import "./App.css";

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">Web3Quest</div>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#features">Features</a>
          <a href="#join">Join</a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <p className="tag">EXPLORE • LEARN • BUILD</p>

          <h1>
            Your Journey Into
            <span> Web3 </span>
            Starts Here.
          </h1>

          <p className="description">
            Discover blockchain, decentralisation and the future of the
            internet through simple and interactive experiences.
          </p>

          <a href="#join" className="button">
            Start Your Quest →
          </a>
        </div>
      </section>

      <section id="about" className="section">
        <p className="small-title">ABOUT WEB3</p>
        <h2>Understand the technology shaping tomorrow.</h2>

        <p className="section-text">
          Web3 is an evolving vision of the internet built around
          decentralisation, ownership and user participation. Web3Quest
          makes these concepts easier to understand for beginners.
        </p>
      </section>

      <section id="features" className="features">
        <div className="card">
          <div className="icon">⛓️</div>
          <h3>Blockchain</h3>
          <p>
            Understand how decentralised networks store and verify
            information.
          </p>
        </div>

        <div className="card">
          <div className="icon">💡</div>
          <h3>Learn</h3>
          <p>
            Explore Web3 concepts through simple explanations and
            interactive challenges.
          </p>
        </div>

        <div className="card">
          <div className="icon">🚀</div>
          <h3>Build</h3>
          <p>
            Turn your knowledge into projects and start experimenting with
            Web3 technology.
          </p>
        </div>
      </section>
<section id="about" className="section">
  <p className="small-title">ABOUT WEB3</p>

  <h2>Understand the technology shaping tomorrow.</h2>

  <p className="section-text">
    Web3 is an evolving vision of the internet built around
    decentralisation, ownership and user participation. Web3Quest
    makes these concepts easier to understand for beginners.
  </p>
</section>
      <section id="join" className="join">
        <p className="small-title">READY?</p>
        <h2>Begin your Web3 journey.</h2>
        <p>
          Learn the basics, explore new ideas and build something of your own.
        </p>

        <button onClick={() => alert("Welcome to Web3Quest!")}>
          Join the Quest
        </button>
      </section>

      <footer>
        <p>© 2026 Web3Quest • Built with React</p>
      </footer>
    </div>
  );
}

export default App;
