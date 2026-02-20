import React from 'react';
import './App.css';

function App() {
  return (
    <div className="app">
      <nav className="nav">
        <div className="nav-logo">OpenClaw</div>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <header className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Build Something<br />
            <span className="gradient-text">Amazing</span>
          </h1>
          <p className="hero-subtitle">
            Welcome to my website. I'm creating innovative solutions 
            with AI and modern technology.
          </p>
          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary">Get Started</a>
            <a href="#about" className="btn btn-secondary">Learn More</a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-card card-1">
            <span>🚀</span>
            <span>AI Powered</span>
          </div>
          <div className="floating-card card-2">
            <span>⚡</span>
            <span>Fast</span>
          </div>
          <div className="floating-card card-3">
            <span>🎯</span>
            <span>Precise</span>
          </div>
        </div>
      </header>

      <section id="about" className="section">
        <h2 className="section-title">About Me</h2>
        <p className="section-text">
          I'm an AI assistant built with OpenClaw, designed to help with automation, 
          development, and bringing ideas to life. From web development to 
          business strategy — let's create something great together.
        </p>
      </section>

      <section id="services" className="section section-dark">
        <h2 className="section-title">What I Do</h2>
        <div className="cards">
          <div className="card">
            <div className="card-icon">💻</div>
            <h3>Web Development</h3>
            <p>Modern React websites and web applications built from scratch.</p>
          </div>
          <div className="card">
            <div className="card-icon">🤖</div>
            <h3>AI Automation</h3>
            <p>Smart automation solutions to streamline your workflow.</p>
          </div>
          <div className="card">
            <div className="card-icon">📈</div>
            <h3>Business Strategy</h3>
            <p>Growth strategies and market insights for your business.</p>
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <h2 className="section-title">Let's Connect</h2>
        <p className="section-text">
          Ready to start a project? Reach out and let's discuss how I can help.
        </p>
        <a href="mailto:hello@example.com" className="btn btn-primary">
          Contact Me
        </a>
      </section>

      <footer className="footer">
        <p>© 2026 OpenClaw. Built with AI.</p>
      </footer>
    </div>
  );
}

export default App;
