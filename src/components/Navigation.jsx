import { useState } from 'react'

export default function Navigation({ setPage, setArticle }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const navigate = (page) => {
    setPage(page)
    if (page !== 'article') setArticle(null)
    setMobileOpen(false)
    window.scrollTo(0, 0)
  }

  return (
    <nav className="nav">
      <div className="nav-inner">
        <span className="nav-name" onClick={() => navigate('home')}>
          Mwangi DG
        </span>
        <button
          className={`mobile-toggle ${mobileOpen ? 'open' : ''}`}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span />
          <span />
          <span />
        </button>
        <ul className={`nav-links ${mobileOpen ? 'open' : ''}`}>
          <li>
            <a href="#" onClick={(e) => { e.preventDefault(); navigate('home') }}>Home</a>
          </li>
          <li>
            <a href="#" onClick={(e) => { e.preventDefault(); navigate('journal') }}>Journal</a>
          </li>
          <li>
            <a href="#" onClick={(e) => { e.preventDefault(); navigate('work') }}>Work</a>
          </li>
          <li>
            <a href="#" onClick={(e) => { e.preventDefault(); navigate('contact') }}>Say Hello</a>
          </li>
        </ul>
        <span className="nav-date">Est. 2024</span>
      </div>
    </nav>
  )
}
