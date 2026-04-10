import { useState } from 'react'
import './index.css'

import Navigation from './components/Navigation'
import Masthead from './components/Masthead'
import AboutSection from './components/AboutSection'
import SkillsSection from './components/SkillsSection'
import ProjectsSection from './components/ProjectsSection'
import JournalPreview from './components/JournalPreview'
import JournalPage from './components/JournalPage'
import ArticleView from './components/ArticleView'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

function WorkPage() {
  return (
    <div style={{ marginTop: '5rem' }}>
      <ProjectsSection />
      <hr className="section-divider" />
      <SkillsSection />
    </div>
  )
}

function ContactPage() {
  return (
    <div style={{ marginTop: '5rem' }}>
      <ContactSection />
    </div>
  )
}

export default function App() {
  const [page, setPage] = useState('home')
  const [article, setArticle] = useState(null)

  return (
    <>
      <Navigation setPage={setPage} setArticle={setArticle} />

      {page === 'home' && (
        <>
          <Masthead />
          <AboutSection />
          <hr className="section-divider" />
          <SkillsSection />
          <hr className="section-divider" />
          <ProjectsSection />
          <hr className="section-divider" />
          <JournalPreview setPage={setPage} setArticle={setArticle} />
          <hr className="section-divider" />
          <ContactSection />
        </>
      )}

      {page === 'journal' && (
        <JournalPage setPage={setPage} setArticle={setArticle} />
      )}

      {page === 'article' && (
        <ArticleView article={article} setPage={setPage} setArticle={setArticle} />
      )}

      {page === 'work' && <WorkPage />}

      {page === 'contact' && <ContactPage />}

      <Footer setPage={setPage} setArticle={setArticle} />
    </>
  )
}
