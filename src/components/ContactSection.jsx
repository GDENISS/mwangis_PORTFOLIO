import { useState } from 'react'
import FadeIn from './FadeIn'

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section className="section" id="contact">
      <div className="section-header">
        <h2 className="section-title">Say Hello</h2>
        <hr className="section-rule" />
      </div>
      <FadeIn>
        <div className="contact-grid">
          <div>
            <p className="contact-lead">
              I'm always interested in conversations about geospatial work,
              collaboration opportunities, or new ideas.
            </p>
            <p className="contact-text">
              Whether you're working on a mapping project, exploring spatial data
              for research, or just want to talk about GIS and remote sensing —
              I'd like to hear from you. The best ideas often start with a simple
              hello.
            </p>
            <div className="contact-channels">
              <div className="contact-channel">
                <span className="contact-channel-label">Email</span>
                <span className="contact-channel-value">
                  <a href="mailto:githinji.mwangi10@gmail.com">
                    githinji.mwangi10@gmail.com
                  </a>
                </span>
              </div>
              <div className="contact-channel">
                <span className="contact-channel-label">Phone</span>
                <span className="contact-channel-value">+254 740 175 498</span>
              </div>
              <div className="contact-channel">
                <span className="contact-channel-label">LinkedIn</span>
                <span className="contact-channel-value">
                  <a
                    href="https://www.linkedin.com/in/mwangi-githinji-89b621234"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Mwangi Githinji
                  </a>
                </span>
              </div>
              <div className="contact-channel">
                <span className="contact-channel-label">GitHub</span>
                <span className="contact-channel-value">
                  <a
                    href="https://github.com/GDENISS"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GDENISS
                  </a>
                </span>
              </div>
              <div className="contact-channel">
                <span className="contact-channel-label">X</span>
                <span className="contact-channel-value">
                  <a
                    href="https://x.com/qaddeno"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    @qaddeno
                  </a>
                </span>
              </div>
            </div>
          </div>
          <div className="contact-form-side">
            <h3 className="contact-form-title">Send a Message</h3>
            {submitted ? (
              <p className="form-success">
                Thank you for reaching out. I'll get back to you soon.
              </p>
            ) : (
              <div>
                <div className="form-group">
                  <label className="form-label">Name</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Your name"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-input"
                    placeholder="you@example.com"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea
                    className="form-textarea"
                    placeholder="What's on your mind?"
                  />
                </div>
                <button
                  className="form-submit"
                  onClick={() => setSubmitted(true)}
                >
                  Send Message
                </button>
              </div>
            )}
          </div>
        </div>
      </FadeIn>
    </section>
  )
}
