import React from 'react';
import './App.css';

function App() {
  return (
    <main className="App">
      <header className="site-header">
        <a className="brand" href="/" aria-label="TicketAPI home">
          <span className="brand-mark" aria-hidden="true">T</span>
          <span>TicketAPI</span>
        </a>
        <span className="header-label">Support operations</span>
      </header>
      <section className="hero" aria-labelledby="hero-title">
        <p className="eyebrow">Support, organized</p>
        <h1 id="hero-title">A clearer way to manage support work.</h1>
        <p className="hero-copy">
          TicketAPI brings ticket workflows, teams, and updates together behind
          one straightforward service.
        </p>
        <a
          className="primary-link"
          href="http://localhost:5000/swagger"
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore the API <span aria-hidden="true">&rarr;</span>
        </a>
      </section>
      <footer className="site-footer">
        <span>TicketAPI</span>
        <span>Support workflows, made simpler.</span>
      </footer>
    </main>
  );
}

export default App;
