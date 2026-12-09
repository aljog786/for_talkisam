import { useNavigate } from 'react-router-dom'
import '../App.css'

function Navbar() {
  const navigate = useNavigate()
  const userData = localStorage.getItem('user')
  const user = userData ? JSON.parse(userData) : null

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1 className="navbar-logo">Welcome,Home</h1>
        <div className="navbar-user-section">
          {user && <span className="navbar-user-email">{user.email}</span>}
          <button onClick={handleLogout} className="navbar-logout-btn">
            Logout
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
