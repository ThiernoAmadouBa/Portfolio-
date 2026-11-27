import React from 'react'
import { GraduationCap } from 'lucide-react'

const Education = () => {
  const educationData = [
    {
      year: "2026-2027",
      title: "Master 2 en Statistique et Informatique Décisionnelle (SID) — en cours",
      institution: "Université Alioune Diop de Bambey (UADB)"
    },
    {
      year: "2025-2026",
      title: "Master 1 en Statistique et Informatique Décisionnelle (SID)",
      institution: "Université Alioune Diop de Bambey (UADB)"
    },
    {
      year: "2024-2025",
      title: "Certificat Développeur Fullstack",
      institution: "GOMYCODE, Dakar"
    },
    {
      year: "2023-2024",
      title: "Licence en Informatique, option Génie Logiciel",
      institution: "Université Iba Der Thiam de Thiès (UIDT)"
    },
    {
      year: "2019-2020",
      title: "Baccalauréat Scientifique (Série S2)",
      institution: "Lycée Ahmadou Ndack Seck, Thiès"
    }
  ]

  return (
    <section id="education" className="section education">
      <div className="container">
        <h2 className="section-title">Formation Académique</h2>
        <div className="timeline">
          {educationData.map((item, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-date">{item.year}</div>
              <div className="timeline-content">
                <h3>{item.title}</h3>
                <p>{item.institution}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education