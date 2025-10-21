import React from 'react'
import { Code2, Github, Linkedin, Mail, Heart } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-about">
            <a href="#home" className="footer-logo">
              <Code2 size={24} />
              Thierno Amadou BA
            </a>
            <p>
              Développeur Fullstack passionné créant des solutions web innovantes 
              avec les technologies modernes. Toujours à la recherche de nouveaux défis.
            </p>
          </div>
          
          <div className="footer-links">
            <h3>Navigation</h3>
            <ul>
              <li><a href="#home">Accueil</a></li>
              <li><a href="#about">À propos</a></li>
              <li><a href="#education">Formation</a></li>
              <li><a href="#skills">Compétences</a></li>
              <li><a href="#experience">Expérience</a></li>
              <li><a href="#projects">Projets</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          
          <div className="footer-social">
            <h3>Réseaux sociaux</h3>
            <div className="social-links">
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
        </div>
        
        <div className="footer-bottom">
          <p>
            &copy; {currentYear} Thierno Amadou BA. Tous droits réservés. 
            <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
              Fait avec <Heart size={16} color="#ef4444" /> en React
            </span>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer