import { useState } from 'react'
import { FaBars, FaTimes, FaUserCog } from 'react-icons/fa'

const Navbar = ({ isAdmin, onAdminLogin, onAdminLogout, isScrolled }) => {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div className="nav-logo">
          <span className="gradient-text">Spark</span>
        </div>
        
        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <a href="/Hero" className="nav-link">Home</a>
          <a href="#features" className="nav-link">Events</a>
          <a href="#contact" className="nav-link">Contact</a>
          <a href="#about" className="nav-link">About</a>
         
          
          {isAdmin ? (
            <button className="admin-btn logout" onClick={onAdminLogout}>
              <FaUserCog /> Logout
            </button>
          ) : (
            <button className="admin-btn login" onClick={onAdminLogin}>
              <FaUserCog /> Admin
            </button>
          )}
        </div>
        
        <div className="nav-toggle" onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>
    </nav>
  )
}

export default Navbar