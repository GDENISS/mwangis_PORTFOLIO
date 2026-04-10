import FadeIn from "./FadeIn";

export default function AboutSection() {
  return (
    <section className="section" id="about">
      <div className="section-header">
        <h2 className="section-title">About</h2>
        <hr className="section-rule" />
      </div>
      <FadeIn>
        <div className="about-grid">
          <div>
            <p className="about-lead">
              A geomatics engineer with a deep interest in how spatial data can
              illuminate patterns that shape cities, landscapes, and
              communities.
            </p>
            <div className="about-text">
              <p>
                I am a Geomatics and Geospatial Engineer, GIS developer,
                Surveyor, Problem Solver, mentor, student forever, eternal
                optimist and most importantly a Christian.
              </p>
              <p>
                I love to both build and break things. I am motivated by
                challenging projects with self-guided research and dynamic
                problem solving. My true passion is crafting creative solutions
                for unique and underserved groups.
              </p>
              <p>
                This is my personal space, where I share my work and projects. I
                also write interactive blog posts about engineering and design.
              </p>

              <p>
                I believe technology should serve understanding. Whether I’m
                analyzing satellite imagery to monitor agricultural health,
                creating web platforms that show protest risk patterns, or
                designing geodatabases for urban studies, my goal is always the
                same: to help people see clearly what the data reveals.
              </p>

              <p>
                Beyond the technical work, I’m also deeply passionate about
                education and self-development. I love the idea of appreciating
                everything around us with curiosity, freedom, and an open mind.
              </p>
            </div>
          </div>
          <div className="about-sidebar">
            <h3 className="about-sidebar-title">At a Glance</h3>
            <div className="about-detail">
              <p className="about-detail-label">Based in</p>
              <p className="about-detail-value">Nairobi, Kenya</p>
            </div>
            <div className="about-detail">
              <p className="about-detail-label">Education</p>
              <p className="about-detail-value">
                B.Sc. Geomatics Engineering & GIS
                <br />
                Dedan Kimathi University of Technology
              </p>
            </div>
            <div className="about-detail">
              <p className="about-detail-label">Focus Areas</p>
              <p className="about-detail-value">
                Spatial Analysis, Remote Sensing,
                <br />
                Web GIS, Machine Learning
              </p>
            </div>
            <div className="about-detail">
              <p className="about-detail-label">Languages</p>
              <p className="about-detail-value">Python, JavaScript, R</p>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
