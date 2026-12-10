import { Link, useNavigate } from 'react-router-dom'
import './Register.css'
import { useState } from 'react';

export default function Register() {
  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPasssword] = useState("");

  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    localStorage.setItem("name", name)
    localStorage.setItem("email", email)
    localStorage.setItem("password", password)
    navigate("/login")

  }
  return (
    <main className="register-page">
      <section className="register-card" aria-labelledby="register-title">
        <aside className="register-aside">
          <Link className="register-brand" to="/" aria-label="NOVA home">
            <span className="brand-mark" aria-hidden="true">P</span>
            <span>PAWAN</span>
          </Link>

          <div className="aside-copy">
            <span className="eyebrow">A brighter way to begin</span>
            <h2>Make room for what&apos;s next.</h2>
            <p>Create your account and bring all your plans into one place.</p>
          </div>

          <div className="aside-art" aria-hidden="true">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-sun" />
            <div className="art-card">
              <span className="art-card-dot" />
              <span className="art-card-line line-long" />
              <span className="art-card-line line-short" />
              <span className="art-card-check">✓</span>
            </div>
            <div className="art-sparkle sparkle-one">✦</div>
            <div className="art-sparkle sparkle-two">✦</div>
          </div>

          <p className="aside-footer">A little progress adds up to a lot.</p>
        </aside>

        <div className="register-content">
          <div className="mobile-brand">
            <span className="brand-mark" aria-hidden="true">N</span>
            <span>NOVA</span>
          </div>
          <div className="form-heading">
            <span className="eyebrow">GET STARTED — IT&apos;S FREE</span>
            <h1 id="register-title">Create your account</h1>
            <p>Join us today. It only takes a minute.</p>
          </div>

          <form onSubmit={handleRegister} className="register-form">
            <div className="name-fields">
              <div className="form-field">
                <label htmlFor="first-name">First & Last name</label>
                <input
                  id="first-name"
                  name="firstName"
                  type="text"
                  placeholder="Alex"
                  autoComplete="given-name"
                  required
                  value={name}
                  onChange={(e) => { setName(e.target.value) }}
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => { setEmail(e.target.value) }}
              />
            </div>

            <div className="form-field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="At least 8 characters"
                autoComplete="new-password"
                minLength="8"
                required
                value={password}
                onChange={(e) => { setPasssword(e.target.value) }}
              />
              <span className="field-hint">Use at least 8 characters.</span>
            </div>

            <label className="terms-field">
              <input type="checkbox" name="terms" required />
              <span>I agree to the Terms of Service and Privacy Policy.</span>
            </label>

            <button className="register-submit" type="submit">
              Create account <span aria-hidden="true">→</span>
            </button>
          </form>

          <p className="login-prompt">
            Already have an account? <Link to="/login">Log in</Link>
          </p>
        </div>
      </section>
    </main>
  )
}
