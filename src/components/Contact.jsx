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
    console.log('Formulaire envoyé:', formData)
    alert('Message envoyé avec succès! Je vous répondrai dans les plus brefs délais.')
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    })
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
                <p>bathierno1910@gmail.com</p>
              </div>
            </div>
            
            <div className="contact-item">
              <div className="contact-icon">
                <Phone size={24} />
              </div>
              <div>
                <h3>Téléphone</h3>
                <p>+221 77 252 68 51</p>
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
                <p>Français (Courant), Anglais (Professionnel)</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <MessageCircle size={24} />
              </div>
              <div>
                <h3>Centres d'intérêt</h3>
                <p>Développement Web, Hackathons, Veille technologique, Football, NBA</p>
              </div>
            </div>
          </div>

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
              Envoyer le message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact