import React from 'react'
import { Code, Database, Cloud, GitBranch, Layout, Server } from 'lucide-react'

const Skills = () => {
  const skillsData = [
    {
      title: 'Analyse de données',
      icon: Code,
      skills: [
        'Conception de questionnaires et plans d’enquête',
        'Échantillonnage, collecte et validation',
        'Statistiques descriptives',
        'Analyses univariées, bivariées et multivariées',
        'Interprétation des données'
      ]
    },
    {
      title: 'Développement web',
      icon: Layout,
      skills: ['React', 'Node.js', 'Express.js', 'Next.js', 'Spring Boot', 'Laravel', 'Django', 'Bootstrap 5', 'Tailwind CSS']
    },
    {
      title: 'Langages',
      icon: Server,
      skills: ['JavaScript', 'HTML', 'CSS', 'PHP', 'Java', 'C', 'Python']
    },
    {
      title: 'BI & bases de données',
      icon: Database,
      skills: ['Power BI', 'Excel', 'SPSS', 'PowerAMC', 'Looker Studio', 'MongoDB', 'MySQL', 'Oracle']
    },
    {
      title: 'Analyse & déploiement',
      icon: Cloud,
      skills: ['Python', 'pandas', 'matplotlib', 'seaborn', 'R', 'Jupyter', 'Google Colab', 'Microsoft Azure', 'Render', 'Netlify']
    },
    {
      title: 'Outils & méthodes',
      icon: GitBranch,
      skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Agile', 'Scrum', 'API REST', 'Design responsive', 'Gestion de projets data']
    }
  ]

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <h2 className="section-title">Compétences Techniques</h2>
        <div className="skills-grid">
          {skillsData.map(({ title, icon: Icon, skills }) => (
            <div key={title} className="skill-category">
              <h3>
                <Icon size={24} />
                {title}
              </h3>
              <div className="skills-list">
                {skills.map((skill) => (
                  <span key={skill} className="skill-pill">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills