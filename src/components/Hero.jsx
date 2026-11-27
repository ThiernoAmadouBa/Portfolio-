import React from 'react'
import { ArrowRight, Code2, Database, Download, Github, Linkedin, Mail } from 'lucide-react'
import InstallAppButton from './InstallAppButton'

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-dot" />
              <span>En recherche active</span>
              <span className="hero-eyebrow-divider">/</span>
              <span>Thiès, Sénégal</span>
            </div>
            <h1>
              Bonjour, je suis <span className="gradient-text">Thierno Amadou BA</span>
            </h1>
            <h2>Développeur Fullstack · Étudiant en Master 2 SID</h2>
            <p>
              Je recherche une opportunité en développement Fullstack, data ou BI.
              Je combine React, Node.js, Python et Power BI pour créer des applications
              utiles et transformer les données en informations claires.
            </p>
            <div className="cta-buttons">
              <a href="#contact" className="btn btn-primary">
                Échanger sur une opportunité
                <ArrowRight size={18} />
              </a>
              <a
                href="/CV-Thierno-Amadou-BA.pdf"
                download="CV-Thierno-Amadou-BA.pdf"
                className="btn btn-secondary"
              >
                <Download size={18} />
                Télécharger mon CV
              </a>
              <InstallAppButton />
            </div>
            <div className="social-links hero-social-links">
              <a href="https://github.com/ThiernoAmadouBa" className="social-link" target="_blank" rel="noopener noreferrer" aria-label="GitHub de Thierno Amadou BA">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/in/thierno-amadou-ba-123a19246" className="social-link" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn de Thierno Amadou BA">
                <Linkedin size={20} />
              </a>
              <a href="mailto:bathierno1910@gmail.com" className="social-link" aria-label="Envoyer un e-mail à Thierno Amadou BA">
                <Mail size={20} />
              </a>
            </div>
          </div>
          <div className="hero-image hero-visual" aria-label="Profil de Thierno Amadou BA">
            <div className="hero-orbit hero-orbit-one" />
            <div className="hero-orbit hero-orbit-two" />
            <div className="profile-card">
              <div className="profile-image">TAB</div>
              <span className="profile-card-label">FULLSTACK &amp; DATA</span>
              <strong>Thierno Amadou BA</strong>
              <span className="profile-card-caption">Master 2 SID · UADB</span>
            </div>
            <div className="hero-float-card hero-float-card-top">
              <span className="hero-float-icon"><Code2 size={20} /></span>
              <span><strong>Développement</strong><small>React · Node.js</small></span>
            </div>
            <div className="hero-float-card hero-float-card-bottom">
              <span className="hero-float-icon"><Database size={20} /></span>
              <span><strong>Data &amp; BI</strong><small>Analyse · Visualisation</small></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero