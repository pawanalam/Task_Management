import { useState } from 'react'
import './ContactUs.css'

export default function ContactUs() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    event.currentTarget.reset()
    setSubmitted(true)
  }

  return (
    <main className="contact-page">
      <section className="contact-shell" aria-labelledby="contact-title">
        <div className="contact-intro">
          <span className="contact-eyebrow">GET IN TOUCH</span>
          <h1 id="contact-title">
            Let&apos;s start a <em>conversation.</em>
          </h1>
          <p className="contact-lead">
            Have a project in mind or just want to say hello? We&apos;d love to hear from you.
          </p>

          <div className="contact-details">
            <a className="contact-detail" href="mailto:hello@pawan.dev">
              <span className="detail-icon" aria-hidden="true">@</span>
              <span>
                <small>Email us</small>
                alampawan30@gmail.com
              </span>
            </a>

            <a className="contact-detail" href="tel:+919876543210">
              <span className="detail-icon" aria-hidden="true">#</span>
              <span>
                <small>Call us</small>
                +91 9321822319
              </span>
            </a>

            <div className="contact-detail">
              <span className="detail-icon" aria-hidden="true">⌖</span>
              <span>
                <small>Visit us</small>
                Mumbai, Maharashtra
              </span>
            </div>
          </div>
        </div>

        <div className="contact-form-card">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-heading">
              <span>Send a message</span>
              <span className="form-arrow" aria-hidden="true">↗</span>
            </div>

            <div className="field-row">
              <label>
                <span>Name</span>
                <input type="text" name="name" placeholder="Your name" required />
              </label>
              <label>
                <span>Email</span>
                <input type="email" name="email" placeholder="you@example.com" required />
              </label>
            </div>

            <label>
              <span>Subject</span>
              <input type="text" name="subject" placeholder="What can we help with?" required />
            </label>

            <label>
              <span>Message</span>
              <textarea name="message" placeholder="Tell us about your idea..." rows="5" required />
            </label>

            <button className="contact-submit" type="submit">
              Send message <span aria-hidden="true">→</span>
            </button>

            {submitted && (
              <p className="form-success" role="status">
                Thanks! Your message has been sent successfully.
              </p>
            )}
          </form>
        </div>
      </section>
    </main>
  )
}