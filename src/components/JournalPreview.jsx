import FadeIn from './FadeIn'
import { BLOG_POSTS } from '../data'

export default function JournalPreview({ setPage, setArticle }) {
  const openArticle = (post) => {
    setArticle(post)
    setPage('article')
    window.scrollTo(0, 0)
  }

  return (
    <section className="section" id="journal">
      <div className="section-header">
        <h2 className="section-title">From the Journal</h2>
        <hr className="section-rule" />
      </div>
      <p className="journal-intro">
        Notes on geospatial work, field observations, and the things I'm learning
        along the way.
      </p>
      <FadeIn>
        <div className="journal-list">
          {BLOG_POSTS.slice(0, 3).map((post) => (
            <div
              key={post.id}
              className="journal-item"
              onClick={() => openArticle(post)}
            >
              <div className="journal-meta">
                <span className="journal-date">{post.date}</span>
                <span className="journal-category">{post.category}</span>
              </div>
              <div>
                <h3 className="journal-headline">{post.headline}</h3>
                <p className="journal-subtitle">{post.subtitle}</p>
                <span className="journal-read-time">{post.readTime} read</span>
              </div>
            </div>
          ))}
        </div>
      </FadeIn>
    </section>
  )
}
