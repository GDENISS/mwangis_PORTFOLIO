export default function ArticleView({ article, setPage, setArticle }) {
  if (!article) return null

  return (
    <article className="article-view">
      <span
        className="article-back"
        onClick={() => {
          setPage('journal')
          setArticle(null)
          window.scrollTo(0, 0)
        }}
      >
        &larr; Back to Journal
      </span>
      <p className="article-category">{article.category}</p>
      <h1 className="article-title">{article.headline}</h1>
      <p className="article-subtitle">{article.subtitle}</p>
      <div className="article-info">
        <span>By Mwangi Githinji</span>
        <span>{article.date}</span>
        <span>{article.readTime} read</span>
      </div>
      <div className="article-body">
        {article.body.split('\n\n').map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <div className="article-end">&mdash; &middot; &mdash;</div>
    </article>
  )
}
