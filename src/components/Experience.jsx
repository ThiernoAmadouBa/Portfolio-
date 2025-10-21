import React from 'react'

const Experience = () => {
  const experiences = [
    {
      title: "Développeur Fullstack",
      company: "GOMYCODE, Dakar",
      period: "Octobre 2024 – Avril 2025",
      description: [
        "Développement d'une application de gestion de tâches (MERN Stack) incluant authentification, création et gestion de tâches",
        "Conception d'interfaces utilisateur ergonomiques avec React et Tailwind CSS",
        "Création d'API REST sécurisées avec Node.js et Express ; gestion de la base de données MongoDB Atlas",
        "Déploiement du projet sur Render"
      ]
    }
  ]

  return (
    <section id="experience" className="section experience">
      <div className="container">
        <h2 className="section-title">Expériences Professionnelles</h2>
        <div className="experience-grid">
          {experiences.map((exp, index) => (
            <div key={index} className="experience-card">
              <div className="experience-header">
                <h3 className="experience-title">{exp.title}</h3>
                <span className="experience-date">{exp.period}</span>
              </div>
              <div className="experience-company">{exp.company}</div>
              <ul className="experience-description">
                {exp.description.map((item, idx) => (
                  <li key={idx} style={{ marginBottom: '0.5rem' }}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience