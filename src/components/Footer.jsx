export default function Footer({ setPage, setArticle }) {
  const navigate = (page) => {
    setPage(page)
    setArticle(null)
    window.scrollTo(0, 0)
  }

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-colophon">
          <p className="footer-name">Mwangi Githinji</p>
          <p className="footer-desc">
            Geomatics engineer and geospatial developer based in Nairobi, Kenya.
            Building tools that make spatial data meaningful.
          </p>
        </div>
        <div className="footer-links">
          <div className="footer-link-group">
            <h4>Navigate</h4>
            <a href="#" onClick={(e) => { e.preventDefault(); navigate('home') }}>Home</a>
            <a href="#" onClick={(e) => { e.preventDefault(); navigate('journal') }}>Journal</a>
            <a href="#" onClick={(e) => { e.preventDefault(); navigate('work') }}>Work</a>
            <a href="#" onClick={(e) => { e.preventDefault(); navigate('contact') }}>Contact</a>
          </div>
          <div className="footer-link-group">
            <h4>Elsewhere</h4>
            <a href="https://github.com/GDENISS" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/mwangi-githinji-89b621234" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://x.com/qaddeno" target="_blank" rel="noopener noreferrer">X</a>
          </div>
        </div>
        <p className="footer-copyright">
          &copy; {new Date().getFullYear()} Mwangi Githinji. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
