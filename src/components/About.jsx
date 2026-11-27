import React from 'react'
import { User, Briefcase, Award, MapPin, Mail, Phone, Code2, BarChart3, Database } from 'lucide-react'

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">À Propos de Moi</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              Développeur Fullstack et étudiant en Master 2 Statistique et Informatique
              Décisionnelle à l’Université Alioune Diop de Bambey. Ma formation en génie
              logiciel et en développement web s’enrichit d’une expertise en analyse
              statistique, visualisation de données et machine learning.
            </p>
            
            <div className="personal-info">
              <div className="info-grid">
                <div className="info-item">
                  <User size={20} color="#2563eb" />
                  <span>Thierno Amadou BA</span>
                </div>
                <div className="info-item">
                  <Mail size={20} color="#2563eb" />
                  <a href="mailto:bathierno1910@gmail.com">bathierno1910@gmail.com</a>
                </div>
                <div className="info-item">
                  <MapPin size={20} color="#2563eb" />
                  <span>Thiès, Sénégal</span>
                </div>
                <div className="info-item">
                  <Phone size={20} color="#2563eb" />
                  <a href="tel:+221772526851">+221 77 252 68 51</a>
                </div>
              </div>
            </div>

            <div className="stats">
              <div className="stat-item">
                <Briefcase size={32} color="#2563eb" />
                <span className="stat-number">Web</span>
                <span className="stat-label">Développement Fullstack</span>
              </div>
              <div className="stat-item">
                <Award size={32} color="#2563eb" />
                <span className="stat-number">Data</span>
                <span className="stat-label">Statistique &amp; BI</span>
              </div>
              <div className="stat-item">
                <User size={32} color="#2563eb" />
                <span className="stat-number">M2</span>
                <span className="stat-label">Master SID en cours</span>
              </div>
            </div>
          </div>
          
          <div className="about-image">
            <div className="about-highlight-card">
              <span className="about-card-eyebrow">MON APPROCHE</span>
              <h3>À la rencontre du web et de la donnée</h3>
              <p>
                Un profil polyvalent pour concevoir des applications et mieux
                exploiter les données qu’elles produisent.
              </p>
              <div className="about-focus-list">
                <div className="about-focus-item">
                  <span className="about-focus-icon"><Code2 size={20} /></span>
                  <span><strong>Applications web</strong><small>Interfaces, API et développement Fullstack</small></span>
                </div>
                <div className="about-focus-item">
                  <span className="about-focus-icon"><BarChart3 size={20} /></span>
                  <span><strong>Analyse statistique</strong><small>Exploration, traitement et interprétation</small></span>
                </div>
                <div className="about-focus-item">
                  <span className="about-focus-icon"><Database size={20} /></span>
                  <span><strong>Informatique décisionnelle</strong><small>Reporting et visualisation de données</small></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About