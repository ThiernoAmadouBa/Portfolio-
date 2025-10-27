import React from 'react'
import { User, Briefcase, Award, MapPin, Calendar, Phone } from 'lucide-react'

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">À Propos de Moi</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              Développeur Fullstack passionné et motivé, doté de solides compétences en génie logiciel, 
              en développement d'applications web et en analyse de systèmes. Titulaire d'une licence en 
              Informatique (option Génie Logiciel) à l'Université Iba Der Thiam de Thiés après 4 ans d'études, 
              et titulaire d'un certificat de Développeur Fullstack obtenu à GOMYCODE.
            </p>
            
            <div className="personal-info" style={{ marginTop: '2rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <User size={20} color="#2563eb" />
                  <span>Thierno Amadou BA</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Calendar size={20} color="#2563eb" />
                  <span>19/10/2001</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <MapPin size={20} color="#2563eb" />
                  <span>Thiès, Hersent</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Phone size={20} color="#2563eb" />
                  <span>+221 77 252 68 51</span>
                </div>
              </div>
            </div>

            <div className="stats">
              <div className="stat-item">
                <Briefcase size={32} color="#2563eb" />
                <span className="stat-number">2+</span>
                <span className="stat-label">Projets Professionnels</span>
              </div>
              <div className="stat-item">
                <Award size={32} color="#2563eb" />
                <span className="stat-number">1</span>
                <span className="stat-label">Certification</span>
              </div>
              <div className="stat-item">
                <User size={32} color="#2563eb" />
                <span className="stat-number">4</span>
                <span className="stat-label">Années d'Études</span>
              </div>
            </div>
          </div>
          
          <div className="about-image">
            {/* Vous pouvez ajouter une image ici */}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About