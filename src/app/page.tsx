'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import styles from './page.module.css'

export default function Home() {
  return (
    <div className={styles.main}>
      
      {/* Hero Section */}
      <section className={styles.hero}>
        <img 
          src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=2000" 
          alt="Élèves souriants" 
          className={styles.heroBackground} 
        />
        <div className={`container ${styles.heroContent}`}>
          <h1 className={`${styles.heroTitle} fade-in`}>
            Une éducation <span className={styles.heroHighlight}>d'excellence</span> pour votre enfant
          </h1>
          <p className={`${styles.heroSubtitle} fade-in`} style={{ animationDelay: '0.2s' }}>
            Discipline, réussite et accompagnement personnalisé
          </p>
          <div className={`${styles.heroButtons} fade-in`} style={{ animationDelay: '0.4s' }}>
            <Link href="#enrollment" className="btn btn-orange">
              S'inscrire maintenant
            </Link>
            <a href="https://wa.me/2290123456789" className="btn btn-whatsapp">
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <div className="container">
        <div className={styles.quickActions}>
          <div className={styles.quickActionsGrid}>
            <a href="tel:+2290123456789" className={styles.actionItem}>
              <span className={styles.actionIcon}>📞</span>
              <span>Appeler</span>
            </a>
            <a href="https://wa.me/2290123456789" className={styles.actionItem}>
              <span className={styles.actionIcon}>💬</span>
              <span>WhatsApp</span>
            </a>
            <a href="#contact" className={styles.actionItem}>
              <span className={styles.actionIcon}>📍</span>
              <span>Localisation</span>
            </a>
          </div>
        </div>
      </div>

      {/* À propos */}
      <section id="about" className={styles.section} style={{ backgroundColor: 'var(--background-light)' }}>
        <div className="container">
          <div className="section-title">
            <h2>À propos de notre école</h2>
            <div className="underline"></div>
          </div>
          <div className={styles.aboutContent}>
            <div className={styles.aboutImage}>
              <img 
                src="https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&q=80&w=800" 
                alt="Bâtiment de l'école" 
              />
            </div>
            <div className={styles.aboutText}>
              <p>
                Notre établissement offre un enseignement de qualité basé sur la rigueur académique, 
                le développement personnel et les valeurs morales. Nous accompagnons chaque élève 
                vers la réussite scolaire et sociale.
              </p>
              <Link href="#programs" className="btn btn-orange">En savoir plus</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Programmes */}
      <section id="programs" className={styles.section}>
        <div className="container">
          <div className="section-title">
            <h2>Nos programmes</h2>
            <div className="underline"></div>
          </div>
          <div className={styles.programsGrid}>
            <div className={styles.programCard}>
              <div className={`${styles.programIcon} ${styles.iconYellow}`}>🧸</div>
              <div className={styles.programInfo}>
                <h3>Maternelle</h3>
                <p>Éveil et découverte dans un cadre sûr et stimulant.</p>
              </div>
            </div>
            <div className={styles.programCard}>
              <div className={`${styles.programIcon} ${styles.iconGreen}`}>📚</div>
              <div className={styles.programInfo}>
                <h3>Primaire</h3>
                <p>Apprentissage solide pour bâtir un avenir meilleur.</p>
              </div>
            </div>
            <div className={styles.programCard}>
              <div className={`${styles.programIcon} ${styles.iconBlue}`}>🎓</div>
              <div className={styles.programInfo}>
                <h3>Secondaire</h3>
                <p>Préparation efficace aux examens et à la vie future.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className={styles.statsBanner}>
        <div className="container">
          <div className={styles.statsGrid}>
            <div className={styles.statItem}>
              <h3>500+</h3>
              <p>Élèves</p>
            </div>
            <div className={styles.statItem}>
              <h3>95%</h3>
              <p>Réussite</p>
            </div>
            <div className={styles.statItem}>
              <h3>20+</h3>
              <p>Enseignants</p>
            </div>
            <div className={styles.statItem}>
              <h3>10+</h3>
              <p>Années d'expérience</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pourquoi nous choisir */}
      <section className={styles.section} style={{ backgroundColor: 'var(--background-light)' }}>
        <div className="container">
          <div className="section-title">
            <h2>Pourquoi nous choisir</h2>
            <div className="underline"></div>
          </div>
          <div className={styles.featuresGrid}>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>👨‍🏫</div>
              <div className={styles.featureInfo}>
                <h4>Enseignants qualifiés</h4>
                <p>Une équipe pédagogique expérimentée et passionnée.</p>
              </div>
            </div>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>🎯</div>
              <div className={styles.featureInfo}>
                <h4>Suivi personnalisé</h4>
                <p>Un accompagnement adapté à chaque élève.</p>
              </div>
            </div>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>📈</div>
              <div className={styles.featureInfo}>
                <h4>Résultats excellents</h4>
                <p>Des performances remarquables aux examens.</p>
              </div>
            </div>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>⚽</div>
              <div className={styles.featureInfo}>
                <h4>Activités variées</h4>
                <p>Sports, culture et loisirs pour un développement intégral.</p>
              </div>
            </div>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>🛡️</div>
              <div className={styles.featureInfo}>
                <h4>Sécurité garantie</h4>
                <p>Un environnement sécurisé pour vos enfants.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Galerie */}
      <section id="gallery" className={styles.section}>
        <div className="container">
          <div className="section-title">
            <h2>Galerie</h2>
            <div className="underline"></div>
          </div>
          <div className={styles.galleryGrid}>
            <div className={styles.galleryItem}>
              <img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=400" alt="Galerie 1" />
            </div>
            <div className={styles.galleryItem}>
              <img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=400" alt="Galerie 2" />
            </div>
            <div className={styles.galleryItem}>
              <img src="https://images.unsplash.com/photo-1427504494785-319ce8372ac0?auto=format&fit=crop&q=80&w=400" alt="Galerie 3" />
            </div>
            <div className={styles.galleryItem}>
              <img src="https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400" alt="Galerie 4" />
            </div>
          </div>
          <div className={styles.centerBtn}>
            <Link href="#gallery" className="btn btn-orange">Voir plus de photos</Link>
          </div>
        </div>
      </section>

      {/* Équipe et Témoignages */}
      <section id="team" className={styles.section} style={{ backgroundColor: 'var(--background-light)' }}>
        <div className="container">
          <div className="section-title">
            <h2>Notre équipe</h2>
            <div className="underline"></div>
          </div>
          <div className={styles.teamGrid} style={{ marginBottom: '50px' }}>
            <div className={styles.teamCard}>
              <div className={styles.teamImage}>
                <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150" alt="M. Adjakpa" />
              </div>
              <div className={styles.teamInfo}>
                <h4>M. Adjakpa</h4>
                <p>Directeur</p>
                <span>10 ans d'expérience</span>
              </div>
            </div>
            <div className={styles.teamCard}>
              <div className={styles.teamImage}>
                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150" alt="Mme Hounkpe" />
              </div>
              <div className={styles.teamInfo}>
                <h4>Mme Hounkpe</h4>
                <p>Professeure de Français</p>
                <span>8 ans d'expérience</span>
              </div>
            </div>
            <div className={styles.teamCard}>
              <div className={styles.teamImage}>
                <img src="https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&q=80&w=150" alt="M. Dossou" />
              </div>
              <div className={styles.teamInfo}>
                <h4>M. Dossou</h4>
                <p>Professeur de Maths</p>
                <span>7 ans d'expérience</span>
              </div>
            </div>
          </div>

          <div className="section-title">
            <h2>Témoignages</h2>
            <div className="underline"></div>
          </div>
          <div className={styles.testimonialsContainer}>
            <div className={styles.stars}>★★★★★</div>
            <p className={styles.quote}>
              "Mon enfant a beaucoup progressé grâce à cette école. L'encadrement est exceptionnel."
            </p>
            <p className={styles.author}>- Parent satisfait</p>
          </div>
        </div>
      </section>

      {/* Événements */}
      <section id="events" className={styles.section}>
        <div className="container">
          <div className="section-title">
            <h2>Nos événements</h2>
            <div className="underline"></div>
          </div>
          <div className={styles.eventsGrid} style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className={styles.eventCard}>
              <div className={styles.eventImage}>
                <img src="https://images.unsplash.com/photo-1511629091441-ee46146481b6?auto=format&fit=crop&q=80&w=200" alt="Événement" />
              </div>
              <div className={styles.eventInfo}>
                <h4>Journée culturelle</h4>
                <p>Mise en valeur de nos cultures et talents.</p>
                <div className={styles.eventDate}>📅 15 Mars 2024</div>
              </div>
            </div>
            <div className={styles.eventCard}>
              <div className={styles.eventImage}>
                <img src="https://images.unsplash.com/photo-1427504494785-319ce8372ac0?auto=format&fit=crop&q=80&w=200" alt="Événement" />
              </div>
              <div className={styles.eventInfo}>
                <h4>Rentrée scolaire 2024-2025</h4>
                <p>Une nouvelle année pleine de promesses.</p>
                <div className={styles.eventDate}>📅 02 Sept. 2024</div>
              </div>
            </div>
            <div className={styles.eventCard}>
              <div className={styles.eventImage}>
                <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=200" alt="Événement" />
              </div>
              <div className={styles.eventInfo}>
                <h4>Remise de prix</h4>
                <p>Félicitations à nos brillants élèves.</p>
                <div className={styles.eventDate}>📅 30 Juin 2024</div>
              </div>
            </div>
          </div>
          <div className={styles.centerBtn} style={{ marginTop: '30px' }}>
            <button className="btn btn-orange">Voir tous les événements</button>
          </div>
        </div>
      </section>

      {/* Inscription Form */}
      <section id="enrollment" className={`${styles.section} ${styles.enrollmentSection}`} style={{ backgroundColor: 'var(--background-light)' }}>
        <div className="container">
          <div className="section-title">
            <h2>Inscription en ligne</h2>
            <div className="underline"></div>
          </div>
          <div className={styles.formContainer}>
            <form onSubmit={(e) => e.preventDefault()}>
              <div className={styles.formGroup}>
                <input type="text" placeholder="Nom de l'enfant" required />
              </div>
              <div className={styles.formGroup}>
                <select required defaultValue="">
                  <option value="" disabled>Classe souhaitée</option>
                  <option value="mat1">Maternelle - Petite section</option>
                  <option value="mat2">Maternelle - Moyenne section</option>
                  <option value="mat3">Maternelle - Grande section</option>
                  <option value="cp">CP</option>
                  <option value="ce1">CE1</option>
                  <option value="ce2">CE2</option>
                  <option value="cm1">CM1</option>
                  <option value="cm2">CM2</option>
                  <option value="6eme">6ème</option>
                  <option value="5eme">5ème</option>
                  <option value="4eme">4ème</option>
                  <option value="3eme">3ème</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <input type="text" placeholder="Nom du parent" required />
              </div>
              <div className={styles.formGroup}>
                <input type="tel" placeholder="Téléphone" required />
              </div>
              <button type="submit" className={`btn btn-orange ${styles.formBtn}`}>
                Envoyer la demande
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Call to Action Bottom */}
      <section className={styles.ctaBanner}>
        <div className="container">
          <h2>Inscrivez votre enfant dès aujourd'hui !</h2>
          <p>Offrez-lui une éducation de qualité pour un avenir meilleur.</p>
          <div className={styles.ctaButtons}>
            <Link href="#enrollment" className={`btn ${styles.btnWhite}`}>
              S'inscrire maintenant
            </Link>
            <a href="https://wa.me/2290123456789" className="btn btn-whatsapp">
              WhatsApp
            </a>
          </div>
        </div>
      </section>

    </div>
  )
}
