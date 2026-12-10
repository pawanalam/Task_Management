import { useNavigate } from 'react-router-dom';
import CardData from '../data/CardData'
import './Home.css'

export default function Home() {
  const name = localStorage.getItem("name") || "Guest";

  let naviagte = useNavigate()

  let selctedBtn = (index) => {
    if (index == "0"){
      naviagte("/text");
    }else if(index == "1"){
      naviagte("/daily");
    }else if(index == "2"){
      naviagte("/notes");
    }else{
      alert("page not found");
    }     
  }

  return (
    <main className="home-page">
      <section className="home-shell" aria-labelledby="welcome-title">
        <header className="home-header">
          <div className="home-brand">
            <span className="home-brand-mark" aria-hidden="true">P</span>
            <span>Pawan</span>
          </div>

          <div className="home-profile" aria-label={`Profile for ${name}`}>
            <span className="profile-avatar" aria-hidden="true">
              {name.charAt(0).toUpperCase()}
            </span>
            <span>{name}</span>
          </div>
        </header>

        <div className="home-heading">
          <span className="home-eyebrow">YOUR WORKSPACE</span>
          <h1 id="welcome-title">Welcome back, {name}</h1>
          <p>Choose a task and keep your progress moving.</p>
        </div>

        <div className="task-grid">
          {CardData.map((obj, index) => (
            <>
              <article className="task-card" key={obj.id}>
                <div className="task-card-top">
                  <span className="task-number">0{obj.id}</span>
                  <span className="task-status" aria-label="Task available" />
                </div>

                <div className="task-copy">
                  <h2>{obj.task}</h2>
                  <p>{obj.details}</p>
                </div>

                <button onClick={() => { selctedBtn(index) }} className="task-button" type="button">
                  Open page <span aria-hidden="true">→</span>
                </button>
              </article>
            </>

          ))}
        </div>
      </section>
    </main>
  )
}
