import { NavLink, useNavigate } from 'react-router-dom'
import './Header.css'

export default function Header() {
  const navigate = useNavigate()

  const handleLogout = () => {

  let result = window.confirm("Are you sure you want to logout?");

  if (result) {
    navigate("/login");
  } else {
    return;
  }

};

  return (
    <nav className="navbar" aria-label="Main navigation">
      <NavLink className="navbar-brand" to="/home" aria-label="Go to home">
        <span className="navbar-logo" aria-hidden="true">P</span>
        <span>Pawan</span>
      </NavLink>

      <div className="navbar-links">
        <NavLink
          className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
          to="/home"
        >
          Home
        </NavLink>
        <NavLink
          className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
          to="/about"
        >
          About
        </NavLink>
        <NavLink
          className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
          to="/contactus"
        >
          Contact Us
        </NavLink>
        <button className="logout-button" type="button" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  )
}
