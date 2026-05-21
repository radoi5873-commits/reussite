import React from 'react'
import Link from 'next/link'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container footer-container">
        <div className="footer-brand">
          <div className="logo-content mb-4">
            <span className="logo-icon">📖</span>
            <div className="logo-text">
              <span className="logo-title text-white">ÉCOLE</span>
              <span className="logo-subtitle text-white">LA RÉUSSITE</span>
            </div>
          </div>
          <p className="footer-desc">
            Une éducation d'excellence pour former les leaders de demain.
          </p>
        </div>

        <div className="footer-links">
          <h3>Liens rapides</h3>
          <ul>
            <li><Link href="/">Accueil</Link></li>
            <li><Link href="#about">À propos</Link></li>
            <li><Link href="#programs">Programmes</Link></li>
            <li><Link href="#enrollment">Inscription</Link></li>
            <li><Link href="#contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>
          <ul>
            <li>📍 Cotonou, Quartier Fidjrossè, Rue 12, Bénin</li>
            <li>📞 +229 01 23 45 67 89</li>
            <li>✉️ contact@ecolelareussite.com</li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container bottom-content">
          <p>&copy; {new Date().getFullYear()} École La Réussite. Tous droits réservés.</p>
          <div className="social-links">
            <a href="#" aria-label="Facebook">FB</a>
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="YouTube">YT</a>
            <a href="#" aria-label="TikTok">TK</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
