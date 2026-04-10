import { BLOG_POSTS } from '../data'

export default function JournalPage({ setPage, setArticle }) {
  const openArticle = (post) => {
    setArticle(post)
    setPage('article')
    window.scrollTo(0, 0)
  }

  return (
    <div style={{ marginTop: '5rem' }}>
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">Journal</h2>
          <hr className="section-rule" />
        </div>
        <p className="journal-intro">
          Writing about geospatial technology, fieldwork, and the questions that
          keep me curious. This is where I think out loud about the work I do and
          the things I notice.
        </p>
        <div className="journal-list">
          {BLOG_POSTS.map((post) => (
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
      </section>
    </div>
  )
}
