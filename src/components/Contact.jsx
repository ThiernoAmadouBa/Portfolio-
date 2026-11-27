import React, { useState } from 'react'
import { Mail, Phone, MapPin, Send, Globe, MessageCircle } from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(formData.subject)
    const body = encodeURIComponent(
      `${formData.message}\n\nCordialement,\n${formData.name}\n${formData.email}`
    )

    window.location.href = `mailto:bathierno1910@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <h2 className="section-title">Contactez-moi</h2>
        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-item">
              <div className="contact-icon">
                <Mail size={24} />
              </div>
              <div>
                <h3>Email</h3>
                <p><a href="mailto:bathierno1910@gmail.com">bathierno1910@gmail.com</a></p>
              </div>
            </div>
            
            <div className="contact-item">
              <div className="contact-icon">
                <Phone size={24} />
              </div>
              <div>
                <h3>Téléphone</h3>
                <p><a href="tel:+221772526851">+221 77 252 68 51</a></p>
              </div>
            </div>
            
            <div className="contact-item">
              <div className="contact-icon">
                <MapPin size={24} />
              </div>
              <div>
                <h3>Localisation</h3>
                <p>Thiès, Hersent, Sénégal</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <Globe size={24} />
              </div>
              <div>
                <h3>Langues</h3>
                <p>Français (courant), Anglais (professionnel), Wolof et Poular (parlés)</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <MessageCircle size={24} />
              </div>
              <div>
                <h3>Loisirs</h3>
                <p>Lecture, sport et documentaires</p>
              </div>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <p className="contact-form-note">
              Le formulaire préparera un courriel dans votre application de messagerie.
            </p>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Nom complet</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Votre nom complet"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="votre.email@example.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Sujet</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Objet de votre message"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Décrivez votre projet ou posez-moi vos questions..."
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary">
                <Send size={18} />
                Préparer mon courriel
              </button>
            </form>
          </div>
        </div>
        <div className="qr-access-card">
          <div className="qr-access-copy">
            <span className="qr-access-eyebrow">ACCÈS RAPIDE</span>
            <h3>Mon portfolio, en un scan</h3>
            <p>
              Scannez ce code avec votre téléphone pour retrouver mes projets,
              mon parcours et mes coordonnées.
            </p>
            <a
              href="/portfolio-qr.png"
              download="thierno-amadou-ba-portfolio-qr.png"
              className="qr-download-link"
            >
              Télécharger le QR code
            </a>
          </div>
          <a
            href="https://thiernoamadou-ba-portfolio.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ouvrir le portfolio public"
            className="qr-image-link"
          >
            <img
              src="/portfolio-qr.png"
              alt="Code QR permettant d’ouvrir le portfolio de Thierno Amadou BA"
              width="180"
              height="180"
              loading="lazy"
            />
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact