export default function Masthead() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <header className="masthead">
      <hr className="masthead-rule" />
      <p className="masthead-edition">Geomatics &middot; GIS &middot; Developer</p>
      <h1 className="masthead-title">Mwangi Githinji</h1>
      <p className="masthead-tagline">
        Geomatics engineer and geospatial developer making the invisible visible
        through maps, data, and code.
      </p>
      <div className="masthead-bottom">
        <span>{today}</span>
        <span>Nairobi, Kenya</span>
        <span>Geospatial Engineer</span>
      </div>
    </header>
  )
}
