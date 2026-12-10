import { Link } from 'react-router-dom'
import './About.css'

export default function About() {
  let taskCount = 0

  try {
    taskCount = JSON.parse(localStorage.getItem('myTasks') || '[]').length
  } catch {
    taskCount = 0
  }

  const name = localStorage.getItem('name') || 'Guest'

  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-hero-copy">
          <span className="about-eyebrow">ABOUT MY TASK FLOW</span>
          <h1>Plan clearly.<br />Finish confidently.</h1>
          <p>
            A calm workspace for turning everyday plans into achievable steps.
            Capture tasks, stay focused, and keep every goal moving forward.
          </p>
          <div className="about-actions">
            <Link className="about-primary" to="/daily">
              Manage my tasks <span aria-hidden="true">→</span>
            </Link>
            <Link className="about-secondary" to="/home">
              View workspace
            </Link>
          </div>

          <div className="about-stats" aria-label="Task management summary">
            <div>
              <strong>{taskCount}</strong>
              <span>Saved tasks</span>
            </div>
            <div>
              <strong>1</strong>
              <span>Clear goal</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>Simple & private</span>
            </div>
          </div>
        </div>

        <div className="about-preview" aria-label="Example task board">
          <div className="preview-glow" />
          <div className="preview-window">
            <header className="preview-header">
              <div className="preview-title">
                <span className="preview-avatar">{name.charAt(0).toUpperCase()}</span>
                <div>
                  <small>My workspace</small>
                  <strong>Today&apos;s focus</strong>
                </div>
              </div>
              <span className="preview-date">Wednesday</span>
            </header>

            <div className="preview-progress">
              <div className="progress-copy">
                <span>Daily progress</span>
                <strong>70%</strong>
              </div>
              <div className="progress-track">
                <span />
              </div>
            </div>

            <div className="preview-list">
              <div className="preview-task complete">
                <span className="check" aria-hidden="true">✓</span>
                <div>
                  <strong>Plan the top priorities</strong>
                  <small>Completed</small>
                </div>
                <span className="task-dot mint" />
              </div>
              <div className="preview-task">
                <span className="check empty" aria-hidden="true" />
                <div>
                  <strong>Finish project work</strong>
                  <small>Due today</small>
                </div>
                <span className="task-dot peach" />
              </div>
              <div className="preview-task">
                <span className="check empty" aria-hidden="true" />
                <div>
                  <strong>Review and prepare</strong>
                  <small>Evening</small>
                </div>
                <span className="task-dot lilac" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-details" aria-labelledby="about-details-title">
        <div className="details-heading">
          <span className="about-eyebrow">WHY IT WORKS</span>
          <h2 id="about-details-title">Everything you need.<br />Nothing you don&apos;t.</h2>
        </div>

        <div className="feature-grid">
          <article className="feature-card">
            <span className="feature-number">01</span>
            <div className="feature-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M6 3h12a2 2 0 0 1 2 2v14H4V5a2 2 0 0 1 2-2Zm2 5h8M8 12h5M8 16h3" /></svg>
            </div>
            <h3>Capture quickly</h3>
            <p>Add multiple ideas at once and keep every task in one dependable list.</p>
          </article>

          <article className="feature-card featured">
            <span className="feature-number">02</span>
            <div className="feature-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="m5 12 4 4L19 6" /></svg>
            </div>
            <h3>Stay organized</h3>
            <p>Use a focused daily view to decide what matters now and what can wait.</p>
          </article>

          <article className="feature-card">
            <span className="feature-number">03</span>
            <div className="feature-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" /></svg>
            </div>
            <h3>Make progress</h3>
            <p>Remove completed work, reflect on your progress, and start fresh tomorrow.</p>
          </article>
        </div>
      </section>
    </main>
  )
}