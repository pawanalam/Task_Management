import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Login.css'

export default function Login() {
  const [email, setEmail] = useState("");
  console.log(email);


  const [password, setPasssword] = useState("");
  console.log(password);

  let navigate = useNavigate();

  function handleSubmit(event) {
    // event.preventDefault()

    let LocalEmail = localStorage.getItem("email")
    let localPassword = localStorage.getItem("password")

    if (email === LocalEmail && password === localPassword) {
      alert("login succesfully");
      navigate("/home")
    } else {
      alert("wrong password or email feild")
    }

  }

  return (
    <main className="login-page">
      <section className="login-card" aria-label="Log in to your account">
        <div className="login-welcome">
          <div className="login-brand">
            <span className="login-brand-mark" aria-hidden="true">P</span>
            <span>Pawan</span>
          </div>
          <div className="login-welcome-copy">
            <span className="login-eyebrow">A little space for you</span>
            <h1>Good to see you again.</h1>
            <p>Pick up where you left off. Your next great idea is waiting.</p>
          </div>
          <div className="login-orbit login-orbit-one" aria-hidden="true" />
          <div className="login-orbit login-orbit-two" aria-hidden="true" />
          <span className="login-sparkle login-sparkle-one" aria-hidden="true">✳</span>
          <span className="login-sparkle login-sparkle-two" aria-hidden="true">✦</span>
          <span className="login-side-note">Make room for what matters.</span>
        </div>

        <div className="login-form-panel">
          <div className="login-mobile-brand">
            <span className="login-brand-mark" aria-hidden="true">s</span>
            <span>studio</span>
          </div>
          <div className="login-heading">
            <span className="login-eyebrow">WELCOME BACK</span>
            <h2>Log in to your account</h2>
            <p>Enter your details below to continue.</p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            <label htmlFor="login-email">Email address</label>
            <input
              id="login-email"
              name="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => { setEmail(e.target.value) }}
            />

            <div className="login-password-label">
              <label htmlFor="login-password">Password</label>
              <a href="#forgot-password">Forgot password?</a>
            </div>
            <input
              id="login-password"
              name="password"
              type="password"
              placeholder="Enter your password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => { setPasssword(e.target.value) }}
            />

            <label className="login-remember">
              <input type="checkbox" name="remember" />
              <span>Keep me logged in</span>
            </label>
            <button type="submit" className="login-submit">Log in  <span aria-hidden="true">→</span></button>
          </form>

          <p className="login-signup">
            New around here? <Link to="/">Create an account</Link>
          </p>
          <p className="login-terms">By continuing, you agree to our <a href="#terms">Terms</a> and <a href="#privacy">Privacy Policy</a>.</p>
        </div>
      </section>
    </main>
  )
}
