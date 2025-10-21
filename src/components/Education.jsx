import React from 'react'
import { GraduationCap } from 'lucide-react'

const Education = () => {
  const educationData = [
    {
      year: "2023-2024",
      title: "Licence 3 Informatique : Option Génie Logiciel",
      institution: "Université Iba Der Thiam de Thiès"
    },
    {
      year: "2022-2023",
      title: "Licence 3 Informatique (Option Génie Logiciel)",
      institution: "Université Iba Der Thiam de Thiès"
    },
    {
      year: "2021-2022",
      title: "Licence 2 Informatique (Tronc Commun)",
      institution: "Université Iba Der Thiam de Thiès"
    },
    {
      year: "2020-2021",
      title: "Licence 1 Informatique (Tronc Commun)",
      institution: "Université Iba Der Thiam de Thiès"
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