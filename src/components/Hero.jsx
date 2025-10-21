import React from 'react'
import { Download, Github, Linkedin, Mail } from 'lucide-react'

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1>
              Bonjour, je suis <span className="gradient-text">Thierno Amadou BA</span>
            </h1>
            <h2>Développeur Fullstack Passionné</h2>
            <p>
              Développeur Fullstack motivé, doté de solides compétences en génie logiciel 
              et développement d'applications web. Passionné par l'innovation et la création 
              de solutions technologiques d'envergure.
            </p>
            <div className="cta-buttons">
              <a href="#contact" className="btn btn-primary">
                Me Contacter
              </a>
              <a href="/cv-thierno.pdf" download className="btn btn-secondary">
                <Download size={18} />
                Télécharger CV
              </a>
            </div>
            <div className="social-links" style={{ marginTop: '2rem', justifyContent: 'flex-start', display: 'flex', gap: '1rem' }}>
              <a href="https://github.com/ThiernoAmadouBa" className="social-link" target="_blank" rel="noopener noreferrer">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/in/thierno-amadou-ba-123a19246" className="social-link" target="_blank" rel="noopener noreferrer">
                <Linkedin size={20} />
              </a>
              <a href="mailto:bathierno1910@gmail.com" className="social-link">
                <Mail size={20} />
              </a>
            </div>
          </div>
          <div className="hero-image">
            <div className="profile-image-placeholder">
              <div className="profile-image" style={{ 
                background: 'linear-gradient(135deg, #2563eb, #8b5cf6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '4rem',
                fontWeight: 'bold'
              }}>
                TAB
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero