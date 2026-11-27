import React from 'react'
import { BarChart3, CheckSquare, ExternalLink, Github, Link2 } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'Application CRUD Complète',
      description: 'Une application React moderne avec fonctionnalités CRUD complètes (Create, Read, Update, Delete). Interface utilisateur intuitive avec gestion d\'état avancée et design responsive.',
      technologies: ['React', 'JavaScript', 'CSS3', 'HTML5', 'Netlify'],
      demo: 'https://crudthier-reactapp-565c29.netlify.app/',
      github: 'https://github.com/ThiernoAmadouBa',
      image: 'crud'
    },
    {
      id: 2,
      title: 'Application avec API REST',
      description: 'Application web interactive consommant une API REST externe. Gestion des données en temps réel avec interface utilisateur optimisée pour l\'expérience utilisateur.',
      technologies: ['React', 'API REST', 'JavaScript', 'CSS3', 'Netlify'],
      demo: 'https://myfirstappapi.netlify.app/',
      github: 'https://github.com/ThiernoAmadouBa',
      image: 'api'
    },
    {
      id: 3,
      title: 'Gestionnaire de Tâches',
      description: 'Application de gestion de tâches complète avec fonctionnalités d\'ajout, modification, suppression et marquage des tâches comme terminées. Design moderne et interface intuitive.',
      technologies: ['React', 'JavaScript', 'Local Storage', 'CSS3', 'Netlify'],
      demo: 'https://task-managing-application-loving.netlify.app/',
      github: 'https://github.com/ThiernoAmadouBa',
      image: 'taskmanager'
    }
  ]

  const projectVisuals = {
    crud: { icon: BarChart3, label: 'CRUD', title: 'Gestion des données' },
    api: { icon: Link2, label: 'API REST', title: 'Intégration de données' },
    taskmanager: { icon: CheckSquare, label: 'TASK MANAGER', title: 'Organisation des tâches' }
  }

  const getProjectImage = (imageType) => {
    const visual = projectVisuals[imageType] || projectVisuals.crud
    const Icon = visual.icon

    return (
      <div className={`project-art project-art-${imageType}`}>
        <Icon size={42} strokeWidth={1.6} />
        <span>{visual.label}</span>
        <small>{visual.title}</small>
      </div>
    )
  }

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Mes Projets Réalisés</h2>
        <p className="section-subtitle">
          Une sélection d’applications web autour des interfaces, des API REST et
          de la gestion des données.
        </p>
        <div className="projects-grid">
          {projects.map(project => (
            <div key={project.id} className="project-card">
              <div className="project-image">
                {getProjectImage(project.image)}
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a 
                    href={project.demo} 
                    className="project-link" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    aria-label={`Voir le projet ${project.title}`}
                  >
                    <ExternalLink size={18} />
                    Voir le Projet
                  </a>
                  <a 
                    href={project.github} 
                    className="project-link" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    aria-label={`Code source de ${project.title} sur GitHub`}
                  >
                    <Github size={18} />
                    Code Source
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Section GitHub Stats */}
        <div style={{ 
          marginTop: '4rem', 
          textAlign: 'center',
          padding: '2rem',
          background: 'var(--bg-light)',
          borderRadius: 'var(--border-radius)',
          border: '1px solid #e5e7eb'
        }}>
          <h3 style={{ 
            marginBottom: '1rem',
            color: 'var(--text-dark)',
            fontSize: 'var(--text-xl)'
          }}>
            Plus de Projets sur GitHub
          </h3>
          <p style={{ 
            color: 'var(--text-light)',
            marginBottom: '1.5rem',
            fontSize: 'var(--text-base)'
          }}>
            Explorez tous mes projets, contributions et code source sur mon profil GitHub
          </p>
          <a 
            href="https://github.com/ThiernoAmadouBa" 
            className="btn btn-primary"
            target="_blank" 
            rel="noopener noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <Github size={20} />
            Voir mon GitHub
          </a>
        </div>
      </div>
    </section>
  )
}

export default Projects