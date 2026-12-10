import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-about">
          <a className="footer-brand" href="/home" aria-label="Pawan Alam home">
            <span className="footer-mark" aria-hidden="true">P</span>
            <span>Pawan Alam</span>
          </a>
          <p>Building thoughtful digital experiences with clean design and reliable code.</p>
        </div>

        <div className="footer-contact">
          <h2>Contact</h2>
          <a href="tel:+919321822319">
            <span aria-hidden="true">☎</span>
            <span>+91 93218 22319</span>
          </a>
          <a href="mailto:alapawan@gmail.com">
            <span aria-hidden="true">✉</span>
            <span>alapawan30@gmail.com</span>
          </a>
        </div>

        <div className="footer-links">
          <h2>Explore</h2>
          <a href="/home">Home</a>
          <a href="/about">About</a>
          <a href="/contactus">Contact Us</a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Pawan Alam</span>
        <span>Made with care</span>
      </div>
    </footer>
  )
}
