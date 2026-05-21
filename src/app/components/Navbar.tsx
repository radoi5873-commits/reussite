'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import './Navbar.css'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)

  return (
    <header className="navbar">
      <div className="container nav-container">
        <div className="logo">
          <Link href="/">
            <div className="logo-content">
              <span className="logo-icon">📖</span>
              <div className="logo-text">
                <span className="logo-title">ÉCOLE</span>
                <span className="logo-subtitle">LA RÉUSSITE</span>
              </div>
            </div>
          </Link>
        </div>

        <button 
          className={`hamburger ${isOpen ? 'open' : ''}`} 
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`nav-links ${isOpen ? 'active' : ''}`}>
          <button className="close-menu" onClick={toggleMenu}>&times;</button>
          <ul>
            <li><Link href="/" className="active-link" onClick={toggleMenu}>Accueil</Link></li>
            <li><Link href="#about" onClick={toggleMenu}>À propos</Link></li>
            <li><Link href="#programs" onClick={toggleMenu}>Programmes</Link></li>
            <li><Link href="#team" onClick={toggleMenu}>Équipe</Link></li>
            <li><Link href="#events" onClick={toggleMenu}>Événements</Link></li>
            <li><Link href="#enrollment" onClick={toggleMenu}>Inscription</Link></li>
            <li><Link href="#gallery" onClick={toggleMenu}>Galerie</Link></li>
            <li><Link href="#contact" onClick={toggleMenu}>Contact</Link></li>
          </ul>
        </nav>
        {isOpen && <div className="overlay" onClick={toggleMenu}></div>}
      </div>
    </header>
  )
}
