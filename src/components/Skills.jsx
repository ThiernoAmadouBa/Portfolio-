import React from 'react'
import { Code, Database, Cloud, GitBranch, Layout, Server, Palette, Zap } from 'lucide-react'

const Skills = () => {
  const skillsData = {
    languages: [
      { name: 'Java', level: 20 },
      { name: 'Python', level: 20 },
      { name: 'JavaScript', level: 60 },
      { name: 'HTML/CSS', level: 80 }
    ],
    frontend: [
      { name: 'React', level: 50 },
      { name: 'Bootstrap 5', level: 70 },
      { name: 'Tailwind CSS', level: 70 }
    ],
    backend: [
      { name: 'Node.js', level: 60 },
      { name: 'Express.js', level: 60 },
      { name: 'Laravel', level: 40 }
    ],
    databases: [
      { name: 'MongoDB', level: 50},
      { name: 'MySQL', level: 60 }
    ],
    tools: [
      { name: 'Git/GitHub', level: 75 },
      { name: 'VS Code', level: 85 },
      { name: 'Postman', level: 60 },
      { name: 'Render', level: 75 },
      { name: 'Netlify', level: 75 },
      { name: 'Figma', level: 50 },
      { name: 'Notion', level: 60 }
    ],
    methodologies: [
      { name: 'Agile/Scrum', level: 50 },
      { name: 'API REST', level: 60 },
      { name: 'Design Responsive', level: 60 }
    ]
  }

  const SkillBar = ({ name, level }) => (
    <div className="skill-item">
      <div className="skill-header">
        <span className="skill-name">{name}</span>
        <span className="skill-percentage">{level}%</span>
      </div>
      <div className="skill-bar">
        <div 
          className="skill-level" 
          style={{ width: `${level}%` }}
        ></div>
      </div>
    </div>
  )

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <h2 className="section-title">Compétences Techniques</h2>
        <div className="skills-grid">
          <div className="skill-category">
            <h3>
              <Code size={24} />
              Langages
            </h3>
            <div className="skills-list">
              {skillsData.languages.map((skill, index) => (
                <SkillBar key={index} {...skill} />
              ))}
            </div>
          </div>

          <div className="skill-category">
            <h3>
              <Layout size={24} />
              Frontend
            </h3>
            <div className="skills-list">
              {skillsData.frontend.map((skill, index) => (
                <SkillBar key={index} {...skill} />
              ))}
            </div>
          </div>

          <div className="skill-category">
            <h3>
              <Server size={24} />
              Backend
            </h3>
            <div className="skills-list">
              {skillsData.backend.map((skill, index) => (
                <SkillBar key={index} {...skill} />
              ))}
            </div>
          </div>

          <div className="skill-category">
            <h3>
              <Database size={24} />
              Bases de données
            </h3>
            <div className="skills-list">
              {skillsData.databases.map((skill, index) => (
                <SkillBar key={index} {...skill} />
              ))}
            </div>
          </div>

          <div className="skill-category">
            <h3>
              <Cloud size={24} />
              Outils & Déploiement
            </h3>
            <div className="skills-list">
              {skillsData.tools.map((skill, index) => (
                <SkillBar key={index} {...skill} />
              ))}
            </div>
          </div>

          <div className="skill-category">
            <h3>
              <GitBranch size={24} />
              Méthodologies
            </h3>
            <div className="skills-list">
              {skillsData.methodologies.map((skill, index) => (
                <SkillBar key={index} {...skill} />
              ))}
            </div>
          </div>
        </div>

        {/* Section pour les nouvelles compétences avec icônes spécifiques */}
        <div className="additional-skills">
          <h3 className="additional-title">Autres Compétences</h3>
          <div className="skills-tags">
            <div className="skill-tag">
              <Zap size={18} />
              Laravel
            </div>
            <div className="skill-tag">
              <Palette size={18} />
              Figma
            </div>
            <div className="skill-tag">
              <Layout size={18} />
              Notion
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills